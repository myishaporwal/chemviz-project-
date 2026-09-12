# Chemical Equipment Parameter Visualizer
> **Full-Stack Hybrid Web + Desktop Application**

A full-stack application for visualizing and analyzing chemical equipment parameters using a unified **Django REST Framework** backend with **React.js** (Web) and **PyQt5** (Desktop) frontends.

---

## 📋 Table of Contents
- [Project Overview](#-project-overview)
- [Performance Benchmarks & Metrics](#-performance-benchmarks--metrics)
- [Validation & Error Reduction Analysis](#-validation--error-reduction-analysis)
- [Tech Stack](#-tech-stack)
- [Key Features](#-key-features)
- [Installation & Running Guide (VS Code)](#-installation--running-guide-vs-code)
- [Benchmark & Test Suite Execution](#-benchmark--test-suite-execution)
- [Deployment Guide](#-deployment-guide)
- [API Documentation](#-api-documentation)
- [Author](#-author)

---

## 🎯 Project Overview

This hybrid application enables chemical engineers and plant operators to upload, validate, visualize, and report on equipment data (`Equipment Name`, `Type`, `Flowrate`, `Pressure`, `Temperature`).

### Core Purpose
- **CSV Data Ingestion**: Drag-and-drop file upload with pre-flight schema and type validation.
- **Statistical Analytics**: Instant computation of parameter averages, totals, and distributions.
- **Dual Client Interface**: Accessible via modern React web browser interface or native PyQt5 desktop application.
- **Automated Reporting**: One-click professional PDF report generation using ReportLab and jsPDF.
- **Historical Tracking**: Automatic database logging of recent datasets.

---

## 📊 Performance Benchmarks & Metrics

The project includes an automated benchmark runner ([`benchmark_metrics.py`](file:///c:/Users/Lenoov/Desktop/chemviz/benchmark_metrics.py)) to empirically evaluate performance gains:

| Metric / Parameter | Baseline (Manual Process) | Automated / Validated System | Measured Efficiency Gain |
| :--- | :--- | :--- | :--- |
| **PDF Report Generation Time** | ~45.00 minutes (2,700 seconds) | **0.0135 seconds** per report | **100.00% Effort Cut-Down** (~45 min saved/report) |
| **Schema & Header Errors** | Unvalidated CSVs cause runtime crashes | Blocked 100% of missing/corrupted header uploads | **100.00% Error Reduction** |
| **Bad Data & Type Ingestion** | Non-numeric strings corrupt DB metrics | Rejected by strict column type parsing | **100.00% Bad Entry Prevention** |

---

## 🧪 Validation & Error Reduction Analysis

To test validation resilience, a dirty CSV experiment suite ([`test_dirty_csv_suite.py`](file:///c:/Users/Lenoov/Desktop/chemviz/test_dirty_csv_suite.py)) was executed with 7 intentionally malformed test datasets:

| Corrupted CSV Test Scenario | Unvalidated Ingestion (Without Validation) | Validated Ingestion (With Validation) |
| :--- | :--- | :--- |
| `messy_missing_flowrate_col.csv` | **Silent Corruption**: Saved `NaN` metrics in DB | 🛑 **Blocked**: Missing required column (`flowrate`) |
| `messy_wrong_type_string_in_float.csv` | 💥 **Server Crash**: Unhandled `TypeError` (500 Error) | 🛑 **Blocked**: Invalid numeric format in `Pressure` |
| `messy_malformed_columns_and_commas.csv` | **Silent Corruption**: Saved empty JSON summaries | 🛑 **Blocked**: Missing required columns |
| `messy_blank_null_entries.csv` | **Silent Corruption**: Skewed average values | 🛑 **Blocked**: Invalid numeric format in `Pressure` |
| `messy_empty_0bytes.csv` | 💥 **Server Crash**: `EmptyDataError` (500 Error) | 🛑 **Blocked**: Empty CSV File |
| `messy_garbage_format.csv` | **Silent Corruption**: Created 0-row dataset | 🛑 **Blocked**: Empty Dataframe |
| `messy_symbolic_numeric_corruption.csv` | 💥 **Server Crash**: `TypeError` on average computation | 🛑 **Blocked**: Invalid numeric format in `Flowrate` |

### Experiment Results Summary
- **Without Validation**: **57.1%** caused silent database corruption; **42.9%** caused backend 500 server crashes.
- **With Validation**: **100.00%** of corruptions were caught and blocked with clear user feedback.

---

## 🛠 Tech Stack

```text
{React.js, TypeScript, PyQt5, Chart.js, Matplotlib, Framer Motion, Tailwind CSS}{Frontend}
{Python, Django, Django REST Framework (DRF), Pandas, NumPy, ReportLab, Gunicorn}{Backend}
{SQLite}{Database}
{Node.js, npm, Vite, PapaParse, jsPDF, PyInstaller}{Tools & Libraries}
{Render, Vercel, Git, GitHub}{Cloud & Deployment}
{Full-Stack Hybrid Development (Web + Desktop)}{Architecture}
```

---

## ✨ Key Features

1. **CSV Ingestion & Validation**
   - Drag-and-drop file upload on Web and Desktop.
   - Header normalization (`equipment_name`, `type`, `flowrate`, `pressure`, `temperature`).
   - Numeric type verification to prevent corrupted inputs.

2. **Analytics & Visualizations**
   - **Web**: Interactive Chart.js and Recharts graphs (bar charts, distribution pie charts).
   - **Desktop**: High-resolution Matplotlib plots.

3. **PDF Report Generation**
   - One-click downloadable PDF reports complete with statistics and distributions.

4. **Upload History Management**
   - Store and retrieve historical upload datasets.

---

## 🚀 Installation & Running Guide (VS Code)

### Prerequisites
- **Python 3.8+** installed
- **Node.js 16+** and npm installed
- **Git** installed

### Open in VS Code
```powershell
code C:\Users\Lenoov\Desktop\chemviz
```

### Launching Application (Multi-Terminal Steps)

#### Terminal 1: Start Django Backend API
```powershell
python manage.py migrate
python manage.py runserver
```
*(Backend runs at `http://127.0.0.1:8000/api/`)*

#### Terminal 2: Start PyQt5 Desktop Client
```powershell
python desktop_app.py
```

#### Terminal 3: Start React Web Frontend
```powershell
cd web-frontend
npm start
```
*(Web interface opens at `http://localhost:3000/`)*

---

## 🧪 Benchmark & Test Suite Execution

Open terminal in VS Code and execute:

- **Run Performance & Effort Metric Benchmark**:
  ```powershell
  python benchmark_metrics.py
  ```

- **Run Dirty CSV Ingestion Experiment**:
  ```powershell
  python test_dirty_csv_suite.py
  ```

- **Run Django Backend Unit Tests**:
  ```powershell
  python manage.py test
  ```

---

## ☁️ Deployment Guide

### 1. Backend Deployment (Render / Railway)
- **Build Command**: `pip install -r requirements.txt && python manage.py migrate`
- **Start Command**: `gunicorn chemviz.wsgi:application`

### 2. Frontend Web Deployment (Vercel)
- **Root Directory**: `web-frontend`
- **Build Command**: `npm run build`
- **Environment Variable**: `VITE_API_URL=https://your-backend.onrender.com/api`

### 3. Desktop Application Packaging (`.exe`)
Build a standalone executable using PyInstaller:
```powershell
pip install pyinstaller
pyinstaller --noconsole --onefile desktop_app.py
```
*(Executable output location: `dist/desktop_app.exe`)*

---

## 🔌 API Documentation

| Endpoint | Method | Description |
| :--- | :--- | :--- |
| `/api/upload/` | `POST` | Upload & validate CSV file, return summary statistics |
| `/api/history/` | `GET` | Retrieve upload history |
| `/api/report/` | `GET` | Generate and download PDF summary report |

---

## 👨‍💻 Author

**Myisha Porwal**
- GitHub: [myishaporwal](https://github.com/myishaporwal)
- Email: myishaporwal@gmail.com
