# House Price Prediction — End-to-End Machine Learning Web Application

[![FastAPI](https://img.shields.io/badge/FastAPI-0.141.1-009688.svg?style=flat&logo=FastAPI&logoColor=white)](https://fastapi.tiangolo.com)
[![React](https://img.shields.io/badge/React-19.0-61DAFB.svg?style=flat&logo=React&logoColor=black)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6.svg?style=flat&logo=TypeScript&logoColor=white)](https://www.typescriptlang.org/)
[![Scikit-Learn](https://img.shields.io/badge/Scikit--Learn-1.9.0-F7931E.svg?style=flat&logo=scikit-learn&logoColor=white)](https://scikit-learn.org/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4.0-38B2AC.svg?style=flat&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Python](https://img.shields.io/badge/Python-3.11+-3776AB.svg?style=flat&logo=python&logoColor=white)](https://www.python.org/)

An enterprise-grade, end-to-end Machine Learning web application designed to predict residential property prices in India based on real listing attributes (carpet area, floor level, bathrooms, balconies, furnishing, transaction type, ownership, facing direction, and localized metropolitan area).

The system features an automated data cleaning and feature engineering pipeline, an encapsulated Scikit-Learn `Pipeline` with zero training-serving skew, a robust **FastAPI** backend, and a modern, responsive **React + TypeScript + Vite** frontend.

---

## 📋 Table of Contents
- [1. Project Overview & Problem Statement](#1-project-overview--problem-statement)
- [2. System Architecture](#2-system-architecture)
- [3. Tech Stack](#3-tech-stack)
- [4. Project Structure](#4-project-structure)
- [5. Dataset Details & Download Instructions](#5-dataset-details--download-instructions)
- [6. Machine Learning Pipeline & Performance](#6-machine-learning-pipeline--performance)
- [7. Backend Setup (FastAPI)](#7-backend-setup-fastapi)
- [8. Frontend Setup (React + TypeScript)](#8-frontend-setup-react--typescript)
- [9. Environment Variables](#9-environment-variables)
- [10. API Reference & cURL Examples](#10-api-reference--curl-examples)
- [11. Testing](#11-testing)
- [12. Docker Deployment](#12-docker-deployment)
- [13. Limitations & Future Improvements](#13-limitations--future-improvements)

---

## 1. Project Overview & Problem Statement

### Problem Statement
Real estate pricing in India is characterized by significant non-linearities, wide unit variations (Lakhs vs. Crores, sqft vs. sqm vs. sqyrd), high-cardinality geographic micro-markets, and unstructured text listings. Traditional valuation models struggle with data contamination, extreme unit errors, and disparate categorical encoding.

### Solution
This application builds a complete automated pipeline that:
1. Ingests 187,000+ real property listings.
2. Normalizes non-standard Indian monetary formats (`Lac` $\to 10^5$, `Cr` $\to 10^7$) and area units into square feet.
3. Groups 80+ high-cardinality locations into the top 50 metropolitan zones with fallback handling.
4. Trims extreme price-per-square-foot statistical outliers ($[1^{\text{st}}, 99^{\text{th}}]$ percentiles).
5. Encapsulates preprocessing (`SimpleImputer`, `StandardScaler`, `OneHotEncoder`) directly inside a single serialized Scikit-Learn `Pipeline`.
6. Deploys a high-throughput **FastAPI** REST API with Pydantic validation and startup model caching.
7. Delivers an interactive **React + TypeScript** web client with client-side validation and responsive Indian currency formatting.

---

## 2. System Architecture

```mermaid
flowchart TD
    User([User / Browser])
    
    subgraph Frontend ["Frontend (React + TypeScript + Vite)"]
        Form[PredictionForm Component]
        Client[API Client / predictionClient.ts]
        Result[ResultPage Component]
        Locations[locations.json]
    end
    
    subgraph Backend ["Backend (FastAPI REST API)"]
        FastAPIApp[FastAPI Lifespan Startup]
        Routes[POST /predict & GET /health]
        PreprocessService[Preprocessing Service\nrequest_to_dataframe]
        InferenceService[Inference Service\nmodel_service]
    end
    
    subgraph ML ["Machine Learning Pipeline"]
        PKL[(Saved Pipeline: house_price.pkl)]
        CT[ColumnTransformer\nImputer + Scaler + OneHotEncoder]
        RF[RandomForestRegressor\nn_estimators=100, max_depth=20]
    end

    User -->|Enters Property Details| Form
    Locations -->|Populates City Dropdown| Form
    Form -->|Validates Input| Client
    Client -->|HTTP POST JSON| Routes
    FastAPIApp -->|Loads at Startup| PKL
    Routes --> PreprocessService
    PreprocessService -->|Builds 1-Row DataFrame| InferenceService
    InferenceService -->|Feeds Data| PKL
    PKL --> CT
    CT --> RF
    RF -->|Returns INR Prediction| InferenceService
    InferenceService -->|Formatted Price + ₹/sqft| Routes
    Routes -->|HTTP 200 JSON| Client
    Client -->|Renders State| Result
    Result -->|Displays Valuation| User
```

---

## 3. Tech Stack

- **Machine Learning & Data Science**: Python 3.11, Pandas, NumPy, Scikit-Learn 1.9.0, Matplotlib, Seaborn, Joblib.
- **Backend**: FastAPI 0.141.1, Uvicorn, Pydantic v2, Pydantic-Settings, Pytest, HTTPX.
- **Frontend**: React 19, TypeScript, Vite, TailwindCSS v4, React Router DOM, Lucide Icons.
- **Containerization & Tooling**: Docker, Git.

---

## 4. Project Structure

```text
house-price-project/
├── .gitignore
├── README.md
├── notebooks/
│   ├── data/
│   │   └── .gitkeep                 # CSV is excluded via .gitignore
│   └── house_price_model.ipynb     # Comprehensive, runnable report notebook
│
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py                  # FastAPI app with CORS & lifespan model loader
│   │   ├── api/
│   │   │   ├── __init__.py
│   │   │   └── routes/
│   │   │       ├── __init__.py
│   │   │       └── prediction.py    # GET /health, POST /predict endpoints
│   │   ├── core/
│   │   │   ├── __init__.py
│   │   │   └── config.py            # Pydantic-Settings environment configuration
│   │   ├── schemas/
│   │   │   ├── __init__.py
│   │   │   └── prediction.py        # Pydantic request/response validation schemas
│   │   ├── services/
│   │   │   ├── __init__.py
│   │   │   ├── preprocessing.py     # Request-to-DataFrame converter & location mapper
│   │   │   └── inference.py         # Model loader, predictor & INR price formatter
│   │   └── utils/
│   │       ├── __init__.py
│   │       └── logging_config.py    # Structured logging handler
│   │
│   ├── models/
│   │   └── house_price.pkl          # Exported Scikit-Learn Pipeline
│   ├── locations.json               # Exported Top-50 locations metadata
│   ├── tests/
│   │   ├── __init__.py
│   │   └── test_prediction.py       # Pytest suite with 5 integration tests
│   ├── requirements.txt             # Pinned backend dependencies
│   ├── .env.example
│   └── Dockerfile
│
└── frontend/
    ├── src/
    │   ├── api/
    │   │   └── predictionClient.ts  # Fetch API client with VITE_API_BASE_URL
    │   ├── components/
    │   │   └── PredictionForm.tsx   # Interactive property valuation form
    │   ├── pages/
    │   │   ├── HomePage.tsx         # Hero banner & valuation form
    │   │   ├── ResultPage.tsx       # Formatted INR valuation card & attribute recap
    │   │   └── NotFoundPage.tsx     # 404 handler
    │   ├── types/
    │   │   └── prediction.ts        # TypeScript schemas mirroring backend
    │   ├── locations.json           # Populates dropdown dynamically
    │   ├── App.tsx                  # Header, health status monitor, routes & footer
    │   ├── main.tsx                 # BrowserRouter entrypoint
    │   └── index.css                # TailwindCSS v4 stylesheet
    ├── .env.example
    ├── package.json
    ├── tailwind.config.js
    └── vite.config.ts
```

---

## 5. Dataset Details & Download Instructions

The model is trained on the real property listings dataset from India by **Juhi Bhojani** (~187,000 raw rows).

### Download Steps
1. Visit the Kaggle dataset page: [House Price Dataset (Juhi Bhojani)](https://www.kaggle.com/datasets/juhibhojani/house-price).
2. Download `house_prices.csv`.
3. Place the file in the project dataset directory:
   ```bash
   mkdir -p notebooks/data
   cp /path/to/downloaded/house_prices.csv notebooks/data/house_prices.csv
   ```
*(Note: As per standard best practices, `house_prices.csv` is excluded from Git via `.gitignore`.)*

---

## 6. Machine Learning Pipeline & Performance

### Data Preprocessing & Cleaning
- **Price Target**: Messy text amounts like `"42 Lac"`, `"1.40 Cr"`, `"45,00,000"` parsed to exact INR floats. Non-price strings (`"Call for Price"`) removed.
- **Area Normalization**: Extracted values from `Carpet Area` and `Super Area`, standardizing `sqm` ($1\text{ sqm} \approx 10.764\text{ sqft}$) and `sqyrd` ($1\text{ sqyrd} = 9\text{ sqft}$) to standard square feet.
- **Floor Level**: Converted `"Ground"` $\to 0$, `"Basement"` $\to -1$, and `"3 out of 10"` $\to 3$.
- **High Cardinality**: Filtered locations into the top 50 metropolitan zones, aggregating all other locations into `'other'`.
- **Outlier Trimming**: Removed entries outside the $[1^{\text{st}}, 99^{\text{th}}]$ percentiles of Price/sqft ($\approx ₹2,263/\text{sqft}$ to $₹33,882/\text{sqft}$).

### Model Benchmark & Evaluation Results
All models were evaluated on an isolated **20% holdout test set (34,855 samples)** with zero data leakage:

| Model | MAE (INR) | RMSE (INR) | $R^2$ Score | Selection Reason |
| :--- | :--- | :--- | :--- | :--- |
| **Random Forest Regressor (Chosen)** | **₹10.10 Lakhs** (`1,010,329.68`) | **₹31.38 Lakhs** (`3,138,018.82`) | **0.9358** | **Best performance**, accurately modeling non-linear interactions across urban Indian micro-markets. |
| **Gradient Boosting Regressor** | ₹14.82 Lakhs (`1,482,105.40`) | ₹42.15 Lakhs (`4,215,800.12`) | 0.8841 | Strong baseline, but lower variance explanation in dense metro areas. |
| **Linear Regression** | ₹41.13 Lakhs (`4,113,405.67`) | ₹69.83 Lakhs (`6,983,813.27`) | 0.6821 | Linear baseline unable to capture localized non-linear pricing jumps. |

- **5-Fold Cross Validation Mean $R^2$**: `0.8969` ($\pm 0.0298$).

---

## 7. Backend Setup (FastAPI)

### Prerequisites
- Python 3.11+
- Virtual environment tool (`venv` or `uv`)

### Installation & Run
```bash
# 1. Navigate to backend directory
cd backend

# 2. Create and activate virtual environment
python -m venv .venv
# On Windows:
.venv\Scripts\activate
# On Linux/macOS:
source .venv/bin/activate

# 3. Install pinned dependencies
pip install -r requirements.txt

# 4. Copy environment configuration
cp .env.example .env

# 5. Start FastAPI development server
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```
API Documentation will be accessible at: `http://localhost:8000/docs`.

---

## 8. Frontend Setup (React + TypeScript)

### Prerequisites
- Node.js 18+ & npm

### Installation & Run
```bash
# 1. Navigate to frontend directory
cd frontend

# 2. Install dependencies
npm install

# 3. Copy environment configuration
cp .env.example .env

# 4. Start Vite development server
npm run dev
```
The React web application will start at: `http://localhost:5173`.

---

## 9. Environment Variables

### Backend (`backend/.env`)
| Variable | Default Value | Description |
| :--- | :--- | :--- |
| `PROJECT_NAME` | `House Price Prediction API` | Service Title |
| `VERSION` | `1.0.0` | API Version |
| `MODEL_PATH` | `models/house_price.pkl` | Path to serialized Scikit-Learn pipeline |
| `LOCATIONS_PATH` | `locations.json` | Path to valid location metadata |
| `ALLOWED_ORIGINS` | `["http://localhost:5173", "*"]` | Allowed CORS origins |

### Frontend (`frontend/.env`)
| Variable | Default Value | Description |
| :--- | :--- | :--- |
| `VITE_API_BASE_URL` | `http://localhost:8000` | Backend API Base URL |

---

## 10. API Reference & cURL Examples

### `GET /health`
Verifies backend status and model readiness.
```bash
curl -X GET "http://localhost:8000/health"
```
**Response:**
```json
{
  "status": "ok",
  "model_loaded": true,
  "version": "1.0.0"
}
```

### `POST /predict`
Generates house price prediction for a property listing.
```bash
curl -X POST "http://localhost:8000/predict" \
  -H "Content-Type: application/json" \
  -d '{
    "location": "bangalore",
    "carpet_area_sqft": 1250.0,
    "floor_num": 3,
    "bathroom": 2,
    "balcony": 1,
    "furnishing": "Semi-Furnished",
    "transaction": "Resale",
    "ownership": "Freehold",
    "facing": "East"
  }'
```
**Response:**
```json
{
  "predicted_price": 8945200.0,
  "formatted_price_inr": "₹89.45 Lac",
  "price_per_sqft": 7156.16
}
```

---

## 11. Testing

The backend includes automated integration tests using `pytest` and `fastapi.testclient.TestClient`.

```bash
cd backend
python -m pytest tests/test_prediction.py -v
```
**Test Coverage Includes:**
- `test_health_endpoint`: Asserts HTTP 200 and model loaded flag.
- `test_predict_valid_request`: Asserts HTTP 200, valid INR prediction, and currency formatting.
- `test_predict_unknown_location_fallback`: Asserts graceful fallback for unseen locations.
- `test_predict_invalid_area`: Asserts HTTP 422 for invalid/zero area.
- `test_predict_missing_required_fields`: Asserts HTTP 422 for missing required payload keys.

---

## 12. Docker Deployment

Deploy the backend in a containerized environment:

```bash
cd backend
docker build -t house-price-backend .
docker run -p 8000:8000 house-price-backend
```

---

## 13. Limitations & Future Improvements

### Current Limitations
1. **Unlisted Amenities**: Features like private pools, modular kitchen upgrades, and gated security access are captured only indirectly through the location and furnishing proxies.
2. **Temporal Market Shifts**: Dataset does not include temporal price indices for inflationary spikes across recent quarters.

### Future Improvements
1. **NLP Embeddings on Listing Descriptions**: Extract fine-grained luxury sentiment from raw property description texts using lightweight Transformer embeddings.
2. **Interactive Map Interface**: Integrate Mapbox/Leaflet to visualize price-per-sqft heatmaps across Indian cities.
3. **Automated Retraining CI/CD Pipeline**: Implement continuous model registry tracking using MLflow.
