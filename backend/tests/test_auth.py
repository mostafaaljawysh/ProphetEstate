import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

from app.main import app
from app.core.database import Base, get_db

# ── In-memory SQLite for tests ──────────────────────────────────────────────
SQLALCHEMY_TEST_URL = "sqlite:///./test_auth.db"

engine_test = create_engine(
    SQLALCHEMY_TEST_URL, connect_args={"check_same_thread": False}
)
TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine_test)


def override_get_db():
    db = TestingSessionLocal()
    try:
        yield db
    finally:
        db.close()


@pytest.fixture(autouse=True, scope="module")
def setup_test_db():
    Base.metadata.create_all(bind=engine_test)
    app.dependency_overrides[get_db] = override_get_db
    yield
    Base.metadata.drop_all(bind=engine_test)
    app.dependency_overrides.clear()


client = TestClient(app)

# ── Helpers ──────────────────────────────────────────────────────────────────

def _signup(email: str, password: str):
    return client.post("/auth/signup", json={"email": email, "password": password})


def _login(email: str, password: str):
    return client.post("/auth/login", json={"email": email, "password": password})


# ── Signup tests ─────────────────────────────────────────────────────────────

def test_signup_happy_path():
    """New user can sign up and gets user data back (no password)."""
    res = _signup("newuser@example.com", "securepassword123")
    assert res.status_code == 201
    data = res.json()
    assert data["email"] == "newuser@example.com"
    assert "id" in data
    assert "created_at" in data
    assert "hashed_password" not in data


def test_signup_duplicate_email():
    """Signing up with an already-registered email returns 400."""
    _signup("duplicate@example.com", "password1")
    res = _signup("duplicate@example.com", "password2")
    assert res.status_code == 400
    assert "already exists" in res.json()["detail"]


# ── Login tests ──────────────────────────────────────────────────────────────

def test_login_happy_path():
    """Valid credentials return a JWT access token."""
    _signup("loginuser@example.com", "mypassword")
    res = _login("loginuser@example.com", "mypassword")
    assert res.status_code == 200
    data = res.json()
    assert "access_token" in data
    assert data["token_type"] == "bearer"
    assert len(data["access_token"]) > 10


def test_login_wrong_password():
    """Wrong password returns 401."""
    _signup("wrongpass@example.com", "correctpassword")
    res = _login("wrongpass@example.com", "wrongpassword")
    assert res.status_code == 401
    assert "Invalid" in res.json()["detail"]


def test_login_nonexistent_user():
    """Login with email that doesn't exist returns 401."""
    res = _login("ghost@example.com", "anything")
    assert res.status_code == 401


# ── /auth/me tests ───────────────────────────────────────────────────────────

def test_me_returns_current_user():
    """GET /auth/me with valid token returns the authenticated user."""
    _signup("me@example.com", "password123")
    token = _login("me@example.com", "password123").json()["access_token"]
    res = client.get("/auth/me", headers={"Authorization": f"Bearer {token}"})
    assert res.status_code == 200
    assert res.json()["email"] == "me@example.com"


def test_me_without_token():
    """GET /auth/me without token returns 403 (no credentials)."""
    res = client.get("/auth/me")
    assert res.status_code in (401, 403)


def test_me_invalid_token():
    """GET /auth/me with a bad token returns 403."""
    res = client.get("/auth/me", headers={"Authorization": "Bearer not-a-real-token"})
    assert res.status_code in (401, 403)
