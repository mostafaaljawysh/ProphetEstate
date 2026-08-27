# ProphetEstate

End-to-end machine learning application for predicting residential property prices in Indian metropolitan markets.

[![Python](https://img.shields.io/badge/Python-3.11+-3776AB.svg?style=flat&logo=python&logoColor=white)](https://www.python.org/)
[![Scikit-Learn](https://img.shields.io/badge/Scikit--Learn-1.9.0-F7931E.svg?style=flat&logo=scikit-learn&logoColor=white)](https://scikit-learn.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.141.1-009688.svg?style=flat&logo=FastAPI&logoColor=white)](https://fastapi.tiangolo.com)
[![React](https://img.shields.io/badge/React-19.2-61DAFB.svg?style=flat&logo=React&logoColor=black)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-3178C6.svg?style=flat&logo=TypeScript&logoColor=white)](https://www.typescriptlang.org/)

---

##  Screenshots

### landing-hero

![landing-hero](screenshots/landing-hero.png)

###  methodology

![methodology](screenshots/methodology.png)

### coverage

![coverage](screenshots/coverage.png)

###  signin

![signin](screenshots/signin.png)

###  valuation-form

![valuation-form](screenshots/valuation-form.png)

###  valuation-result

![valuation-result](screenshots/valuation-result.png)

---

## At a Glance

| | |
| :--- | :--- |
| **Problem** | Indian residential property price prediction |
| **Dataset** | ~187,000 raw listings |
| **Selected model** | Random Forest Regressor |
| **Holdout R²** | 0.9372 |
| **MAE** | ₹1,020,570.90 (~₹10.21 Lakhs) |
| **Backend** | FastAPI |
| **Frontend** | React + TypeScript |
| **Authentication** | JWT |
| **Automated tests** | 14 |

---

## Overview

Valuing residential real estate in India involves non-linear pricing dynamics, area units that vary by listing (sqft, sqm, sqyrd), currency written as Lakhs and Crores, and wide price variance across metropolitan micro-markets.

ProphetEstate addresses this end to end: a Scikit-Learn regression pipeline is trained on real property listings, exported as a single artifact, and served through a FastAPI backend. A React and TypeScript frontend lets a signed-in user enter property specifications (location, carpet area, floor, furnishing, and similar attributes) and receive a predicted market price along with a price-per-square-foot figure. The trained model is not just a notebook result — it is integrated into a working authenticated web application.

---

## Key Features

- **Data cleaning and normalization** — numeric INR values are extracted from text amounts (`"42 Lac"`, `"1.60 Cr"`), and area units (`sqm`, `sqyrd`) are converted to standard square feet.
- **Leakage-free preprocessing** — location aggregation (top-50 cities) and outlier thresholds (1st–99th percentile) are computed strictly from the training split.
- **Single-artifact inference** — the fitted `ColumnTransformer` and `RandomForestRegressor` are serialized together (`house_price.pkl`), so training and inference use identical transformations.
- **FastAPI REST API** — Pydantic v2 schemas, startup model caching, JWT bearer authentication.
- **React + TypeScript frontend** — dynamic city dropdowns, client-side validation, Indian currency formatting.
- **Automated test suite** — 14 integration tests covering authentication and prediction paths.

---

## Machine Learning Pipeline

```text
Raw Dataset (187,000+ Listings)
         ↓
Data Cleaning (Price & Area Normalization)
         ↓
Feature Engineering
         ↓
Outlier Filtering (1st–99th Percentile, Train Data Only)
         ↓
Train / Test Split (80% / 20%)
         ↓
Leakage-Free Preprocessing (ColumnTransformer)
         ↓
Model Benchmarking (Linear Regression, Gradient Boosting, Random Forest)
         ↓
Random Forest Selection + 5-Fold Cross-Validation
         ↓
Serialized Pipeline Export (house_price.pkl + locations.json)
         ↓
FastAPI Inference
```

**Preprocessing:** a single `ColumnTransformer` applies median imputation and standard scaling to numeric features, and most-frequent imputation with one-hot encoding to categorical features. Because it is fit only on the training split, the same fitted transformations apply identically at inference time — no separate logic to keep in sync, and no leakage from test data into training statistics.

---

## Model Performance

All models were evaluated on an isolated 20% holdout test set:

| Model | MAE (INR) | RMSE (INR) | R² Score |
| :--- | :---: | :---: | :---: |
| **Random Forest Regressor (selected)** | **₹10.21 Lakhs** | **₹30.72 Lakhs** | **0.9372** |
| Gradient Boosting Regressor | ₹14.84 Lakhs | ₹32.12 Lakhs | 0.9314 |
| Linear Regression | ₹41.27 Lakhs | ₹69.11 Lakhs | 0.6822 |

**5-Fold Cross-Validation R² (Random Forest):** `0.9051 ± 0.0079`

Random Forest was selected because it produced the lowest MAE and RMSE and the highest R² of the three candidates. R² of 0.9372 means the model explains about 93.7% of the variance in price on the holdout set — it is not the same as "93.72% accurate," and MAE/RMSE are the more direct measures of typical prediction error (roughly ₹10–31 Lakhs, depending on the metric). The close agreement between the holdout R² and the 5-fold cross-validation R² suggests the result is reasonably stable rather than an artifact of one particular train/test split. These figures reflect the provided historical dataset and holdout set only, not a guarantee of accuracy on current market conditions.

---

## System Architecture

```text
User
 ↓
React + TypeScript Frontend (Vite)
 ↓
FastAPI
 ├── Authentication (JWT)
 ├── Request Validation (Pydantic v2)
 └── Prediction
       ↓
Inference Service
       ↓
Scikit-Learn Pipeline (house_price.pkl)
       ↓
Random Forest Regressor
       ↓
Predicted Price (INR ₹)

SQLite (app.db) stores user accounts for authentication.
```

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Machine learning** | Python 3.11, Scikit-Learn 1.9.0, Pandas, NumPy, Matplotlib, Seaborn, Joblib, Jupyter |
| **Backend** | FastAPI 0.141.1, Uvicorn, Pydantic v2 |
| **Frontend** | React 19.2, TypeScript 5.0+, Vite 8.2, Tailwind CSS v4, Lucide React, React Router DOM 7 |
| **Database & authentication** | SQLAlchemy 2.0, SQLite, Passlib (bcrypt), Python-Jose (JWT) |
| **Testing** | Pytest 9.1, HTTPX |

---

## Project Structure

```text
house-price-project/
├── backend/
│   ├── app/
│   │   ├── api/routes/        # Auth and prediction endpoints
│   │   ├── core/               # Config, database setup, JWT security
│   │   ├── models/              # SQLAlchemy user models
│   │   ├── schemas/             # Pydantic request/response schemas
│   │   └── services/            # Preprocessing & inference service
│   ├── models/                  # Exported house_price.pkl
│   ├── tests/                   # Pytest test suite
│   ├── locations.json           # Active city list
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── api/                 # HTTP clients for backend endpoints
│   │   ├── components/          # Reusable UI & form components
│   │   ├── context/              # Auth state provider
│   │   ├── pages/                # Landing, Valuation, Result, Auth pages
│   │   └── types/                # TypeScript interfaces
│   └── package.json
├── notebooks/
│   ├── data/                    # Dataset directory (CSV gitignored)
│   └── house_price_model.ipynb  # Reproducible ML pipeline notebook
└── README.md
```

---

## Dataset & Reproduction

The model is trained on a real Indian property listings dataset (~187,000 raw rows) by **Juhi Bhojani** on Kaggle. The CSV file is intentionally not committed to Git.

1. Download `house_prices.csv` from [Kaggle: House Price Dataset (Juhi Bhojani)](https://www.kaggle.com/datasets/juhibhojani/house-price).
2. Place it at `notebooks/data/house_prices.csv`.
3. Run the notebook end to end:
   ```bash
   cd notebooks
   jupyter notebook house_price_model.ipynb
   ```
4. Running all cells trains the candidate models, evaluates metrics, and exports `backend/models/house_price.pkl` and `backend/locations.json`.

Reproducing the exact reported metrics depends on using the same source CSV and running the notebook without modification.

---

## Getting Started

### Prerequisites

- Python 3.11+
- Node.js 18.0+ and npm

### Backend (Windows)

```bat
cd backend

python -m venv .venv
.venv\Scripts\activate

pip install -r requirements.txt
copy .env.example .env

uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

<details>
<summary>macOS / Linux</summary>

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

</details>

- API: `http://localhost:8000`
- Swagger docs: `http://localhost:8000/docs`
- ReDoc docs: `http://localhost:8000/redoc`

### Frontend

```bash
cd frontend
npm install
npm run dev
```

- Application: `http://localhost:5173`

---

## API Reference

```http
GET  /health
POST /auth/signup
POST /auth/login
GET  /auth/me
POST /predict
```

**Example — `POST /predict`:**

```http
POST /predict
Authorization: Bearer <access_token>
Content-Type: application/json

{
  "location": "bangalore",
  "carpet_area_sqft": 1400.0,
  "floor_num": 5,
  "bathroom": 3,
  "balcony": 2,
  "furnishing": "Semi-Furnished",
  "transaction": "Resale",
  "ownership": "Freehold",
  "facing": "North-East"
}
```

```json
{
  "predicted_price": 9850000.0,
  "formatted_price_inr": "₹98.50 Lakhs",
  "price_per_sqft": 7035.71
}
```

---

## Environment Variables

Real secrets are never committed. Set them in a local `.env` file only — `.env` is gitignored.

### Backend (`backend/.env`)

| Variable | Default | Required | Description |
| :--- | :--- | :---: | :--- |
| `PROJECT_NAME` | `House Price Prediction API` | No | Application title for OpenAPI docs |
| `VERSION` | `1.0.0` | No | API version string |
| `MODEL_PATH` | `models/house_price.pkl` | No | Path to exported model pipeline |
| `LOCATIONS_PATH` | `locations.json` | No | Path to supported locations JSON |
| `DATABASE_URL` | `sqlite:///./app.db` | No | SQLAlchemy database connection string |
| `JWT_SECRET_KEY` | `<your-secret-key>` | **Yes (secret)** | Signing key for JWTs — generate your own value, never commit it |
| `JWT_ALGORITHM` | `HS256` | No | JWT signature algorithm |
| `ACCESS_TOKEN_EXPIRE_MINUTES` | `10080` | No | Access token lifespan in minutes (7 days) |

### Frontend (`frontend/.env`)

| Variable | Default | Required | Description |
| :--- | :--- | :---: | :--- |
| `VITE_API_BASE_URL` | `http://localhost:8000` | No | Base URL of the backend API |

---

## Testing

```bash
cd backend
python -m pytest tests/ -v
```

14 automated tests cover:

- **Authentication** (`test_auth.py`, 8 tests) — registration, duplicate emails, login, invalid credentials, `/auth/me`, unauthorized requests.
- **Prediction** (`test_prediction.py`, 6 tests) — health check, authenticated prediction, unauthorized rejection, unknown-location fallback, invalid input handling.

---

## Engineering Notes

- **Serialized preprocessing + model as one pipeline:** bundling the `ColumnTransformer` and `RandomForestRegressor` into a single object means the exact transformations fit during training are the ones applied at inference — there's no separate preprocessing code path that could drift out of sync.
- **Why Random Forest:** it outperformed Linear Regression and Gradient Boosting on this dataset across every metric evaluated, and its ensemble of trees handles the non-linear relationships between carpet area, floor, and location tier better than a linear model.
- **Why SQLite:** the application only needs to persist user accounts for authentication; a file-based database keeps local setup and testing simple without requiring a separate database server.

---

## Limitations & Future Improvements

**Current limitations:**

- **Historical training data** — predictions reflect patterns present in the training dataset and may not capture recent market shifts.
- **Top-50 location aggregation** — locations outside the top 50 metropolitan centers fall back to a general `'other'` category, reducing precision for smaller towns.
- **No explainability layer in the UI** — per-prediction feature attributions are not currently surfaced to the user.

---

## Author

**Mostafa Mohamed Abdelhady Elsayed**

Artificial Intelligence Engineering Student  
New Ismailia National University

- GitHub: [mostafaaljawysh](https://github.com/mostafaaljawysh)
- LinkedIn: [Mostafa Mohamed Aljawysh](https://www.linkedin.com/in/mostafa-mohamed-aljawysh/)
- Email: aljawysh33@gmail.com

---