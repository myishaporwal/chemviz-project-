Chemical Equipment Parameter Visualizer
=======================================

### Hybrid Web + Desktop Application

> **Internship Screening Task Submission**\
> A full-stack hybrid application for visualizing and analyzing chemical equipment parameters through unified Django backend with React web and PyQt5 desktop frontends.

* * * * *

📋 Table of Contents
--------------------

-   [Project Overview](#-project-overview)
-   [Tech Stack](#-tech-stack)
-   [Key Features](#-key-features)
-   [Demo Video](#-demo-video)
-   [Installation Guide](#-installation-guide)
-   [Usage Instructions](#-usage-instructions)
-   [API Documentation](#-api-documentation)
-   [Testing](#-testing)
-   [Troubleshooting](#-troubleshooting)
-   [Author](#-author)

* * * * *

🎯 Project Overview
-------------------

This hybrid application enables users to upload CSV files containing chemical equipment data with the following columns:

-   **Equipment Name** - Identifier for the equipment
-   **Type** - Category (Pump, Reactor, Heat Exchanger, etc.)
-   **Flowrate** - Flow measurement value
-   **Pressure** - Pressure measurement value
-   **Temperature** - Temperature measurement value

The **Django REST Framework backend** parses the CSV data, performs statistical analysis, and provides comprehensive APIs. Both **React (Web)** and **PyQt5 (Desktop)** frontends consume these APIs to display interactive data tables, visualizations, and summary statistics.

### Purpose

Provide chemical engineers and operators with a unified platform to:

-   Upload and analyze equipment parameter data
-   Visualize trends and distributions
-   Generate comprehensive PDF reports
-   Access data through both web browsers and desktop applications
-   Maintain historical records of the last 5 uploads

* * * * *

🛠 Tech Stack
-------------

| **Layer** | **Technology** | **Purpose** |
| --- | --- | --- |
| **Frontend (Web)** | React.js + Chart.js | Interactive web interface with data tables and charts |
| **Frontend (Desktop)** | PyQt5 + Matplotlib | Native desktop application with same visualizations |
| **Backend** | Django + Django REST Framework | Common API backend for both frontends |
| **Data Handling** | Pandas | CSV parsing and statistical analytics |
| **Database** | SQLite | Store last 5 uploaded datasets with metadata |
| **Version Control** | Git & GitHub | Collaboration and code management |
| **Sample Data** | sample_equipment_data.csv | Testing and demonstration dataset |

* * * * *

✨ Key Features
--------------

### Core Functionality

✅ **1\. CSV Upload**

-   Upload CSV files through web interface or desktop application
-   Validate data format and columns
-   Store files with metadata in backend

✅ **2\. Data Summary API**

-   Total equipment count
-   Average values for Flowrate, Pressure, and Temperature
-   Equipment type distribution and statistics
-   RESTful API endpoints for all operations

✅ **3\. Data Visualization**

-   **Web**: Interactive Chart.js visualizations (bar charts, line charts, pie charts)
-   **Desktop**: High-quality Matplotlib plots with export capabilities
-   Real-time data updates and filtering

✅ **4\. History Management**

-   Automatic storage of last 5 uploaded datasets
-   Quick access to previous analyses
-   Timestamp and file metadata tracking
-   Delete old datasets automatically

✅ **5\. PDF Report Generation**

-   Comprehensive downloadable reports
-   Include data tables, charts, and statistics
-   Professional formatting with ReportLab
-   One-click download from web interface

✅ **6\. Basic Authentication**

-   User login/logout functionality
-   Secure API endpoints
-   Session management
-   Protected routes for authenticated users only

### Additional Features

-   Responsive web design for all screen sizes
-   Error handling and validation
-   Loading states and user feedback
-   Clean, intuitive UI/UX
-   Cross-platform desktop support (Windows, Mac, Linux)

* * * * *

🎥 Demo Video
-------------

📹 **Watch the complete demo (2-3 minutes):**

**[Add Your Demo Video Link Here]**

*(Upload your video to YouTube/Loom and paste the link above)*

* * * * *

🚀 Installation Guide
---------------------

### Prerequisites

-   **Python 3.8+** installed
-   **Node.js 14+** and npm installed
-   **Git** installed
-   Basic knowledge of command line

* * * * *

### 1️⃣ Clone the Repository

```
git clone https://github.com/myishaporwal/chemviz-project-.git
cd chemviz-project-

```

* * * * *

### 2️⃣ Backend Setup (Django)

```
# Navigate to backend directory
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Apply database migrations
python manage.py makemigrations
python manage.py migrate

# Create superuser for admin access
python manage.py createsuperuser
# Follow prompts to set username, email, and password

# Run development server
python manage.py runserver

```

✅ Backend should now be running at: **http://localhost:8000**

**Test the API:**

-   Admin panel: http://localhost:8000/admin
-   API root: http://localhost:8000/api/

* * * * *

### 3️⃣ Frontend Web Setup (React)

Open a **new terminal window** (keep backend running):

```
# Navigate to frontend-web directory
cd frontend-web

# Install dependencies
npm install

# Create environment file
echo "REACT_APP_API_URL=http://localhost:8000/api" > .env

# Start development server
npm start

```

✅ Web app should automatically open at: **http://localhost:3000**

If it doesn't open automatically, visit http://localhost:3000 in your browser.

* * * * *

### 4️⃣ Frontend Desktop Setup (PyQt5)

Open **another new terminal window**:

```
# Navigate to frontend-desktop directory
cd frontend-desktop

# Install dependencies
pip install -r requirements.txt

# Run desktop application
python main.py

```

✅ Desktop application window should open.

* * * * *

📖 Usage Instructions
---------------------

### Web Application Workflow

1.  **Login**

    -   Open http://localhost:3000
    -   Enter credentials (created during superuser setup)
    -   Click "Login"
2.  **Upload CSV File**

    -   Click "Upload CSV" button
    -   Select `sample_equipment_data.csv` from `sample_data/` folder
    -   Click "Submit"
    -   Wait for processing confirmation
3.  **View Data**

    -   Data table displays all equipment with parameters
    -   Sort and filter columns as needed
4.  **Analyze Visualizations**

    -   **Bar Chart**: Equipment type distribution
    -   **Line Chart**: Parameter trends
    -   **Pie Chart**: Type percentages
    -   Hover over charts for detailed values
5.  **View Summary Statistics**

    -   Total equipment count
    -   Average Flowrate
    -   Average Pressure
    -   Average Temperature
    -   Type distribution breakdown
6.  **Download PDF Report**

    -   Click "Download PDF Report" button
    -   Wait for generation (loading indicator)
    -   PDF automatically downloads
    -   Contains tables, charts, and statistics
7.  **Access History**

    -   Click "History" in navigation
    -   View last 5 uploads with timestamps
    -   Click any entry to reload that dataset

* * * * *

### Desktop Application Workflow

1.  **Launch Application**

    -   Run `python main.py`
    -   Main window opens
2.  **Login**

    -   Enter backend URL: `http://localhost:8000/api`
    -   Enter username and password
    -   Click "Connect"
3.  **Upload CSV**

    -   File → Open CSV
    -   Select file from file browser
    -   Confirm upload
4.  **View Visualizations**

    -   Matplotlib charts display automatically
    -   Use toolbar to zoom, pan, and save charts
    -   Charts include:
        -   Flowrate distribution
        -   Pressure vs Temperature
        -   Equipment type breakdown
5.  **Export Data**

    -   File → Export as PDF
    -   File → Export as Excel
    -   File → Export Charts as Images

* * * * *

### Sample CSV Format

Your CSV should follow this structure:

```
Equipment Name,Type,Flowrate,Pressure,Temperature
Pump-A,Pump,150.5,25.3,85.2
Reactor-B,Reactor,200.0,30.5,120.5
Heat-Exchanger-C,Heat Exchanger,180.2,22.1,95.0
Compressor-D,Compressor,175.8,28.7,78.5
Valve-E,Valve,160.3,24.9,88.1

```

**Required Columns:**

-   Equipment Name (string)
-   Type (string)
-   Flowrate (float)
-   Pressure (float)
-   Temperature (float)

* * * * *

🔌 API Documentation
--------------------

### Base URL

```
http://localhost:8000/api/

```

### Authentication

All endpoints except `/auth/login/` require authentication token in header:

```
Authorization: Token <your-token-here>

```

* * * * *

### Endpoints

#### 1\. User Authentication

**Login**

```
POST /api/auth/login/
Content-Type: application/json

{
  "username": "your_username",
  "password": "your_password"
}

Response 200:
{
  "token": "abc123...",
  "user_id": 1,
  "username": "your_username"
}

```

**Logout**

```
POST /api/auth/logout/
Authorization: Token abc123...

Response 200:
{
  "message": "Successfully logged out"
}

```

* * * * *

#### 2\. CSV Upload

```
POST /api/equipment/upload/
Authorization: Token abc123...
Content-Type: multipart/form-data

Form Data:
  file: <CSV file>

Response 201:
{
  "id": 5,
  "message": "CSV uploaded and processed successfully",
  "equipment_count": 25,
  "upload_date": "2024-11-23T10:30:00Z"
}

```

* * * * *

#### 3\. Get Equipment List

```
GET /api/equipment/list/
Authorization: Token abc123...

Response 200:
{
  "count": 25,
  "results": [
    {
      "id": 1,
      "equipment_name": "Pump-A",
      "type": "Pump",
      "flowrate": 150.5,
      "pressure": 25.3,
      "temperature": 85.2
    },
    ...
  ]
}

```

* * * * *

#### 4\. Get Summary Statistics

```
GET /api/equipment/summary/
Authorization: Token abc123...

Response 200:
{
  "total_count": 25,
  "averages": {
    "flowrate": 175.5,
    "pressure": 28.3,
    "temperature": 98.7
  },
  "type_distribution": {
    "Pump": 8,
    "Reactor": 7,
    "Heat Exchanger": 6,
    "Compressor": 4
  },
  "min_values": {
    "flowrate": 120.0,
    "pressure": 18.5,
    "temperature": 65.0
  },
  "max_values": {
    "flowrate": 250.0,
    "pressure": 45.0,
    "temperature": 150.0
  }
}

```

* * * * *

#### 5\. Get Upload History

```
GET /api/equipment/history/
Authorization: Token abc123...

Response 200:
{
  "count": 5,
  "results": [
    {
      "id": 5,
      "file_name": "equipment_data_nov23.csv",
      "upload_date": "2024-11-23T10:30:00Z",
      "equipment_count": 25
    },
    ...
  ]
}

```

* * * * *

#### 6\. Download PDF Report

```
GET /api/equipment/download-pdf/
Authorization: Token abc123...

Response 200:
Content-Type: application/pdf
Content-Disposition: attachment; filename="equipment_report_2024-11-23.pdf"

<PDF Binary Data>

```

* * * * *

#### 7\. Delete Upload

```
DELETE /api/equipment/upload/{id}/
Authorization: Token abc123...

Response 204:
No Content

```

* * * * *

🧪 Testing
----------

### Run Backend Tests

```
cd backend
python manage.py test

```

### Run Frontend Tests

```
cd frontend-web
npm test

```

* * * * *

🐛 Troubleshooting
------------------

### Backend Issues

**Issue:** `ModuleNotFoundError: No module named 'rest_framework'`

```
pip install djangorestframework

```

**Issue:** Database errors

```
python manage.py migrate --run-syncdb

```

**Issue:** CORS errors in browser

```
# Install django-cors-headers
pip install django-cors-headers

# Add to settings.py INSTALLED_APPS:
'corsheaders',

# Add to MIDDLEWARE:
'corsheaders.middleware.CorsMiddleware',

# Add:
CORS_ALLOW_ALL_ORIGINS = True  # Development only!

```

* * * * *

### Frontend Issues

**Issue:** `npm install` fails

```
# Clear cache
npm cache clean --force
npm install

```

**Issue:** React app won't start

```
# Check if port 3000 is in use
# Windows:
netstat -ano | findstr :3000
# Mac/Linux:
lsof -i :3000

# Kill process or use different port:
PORT=3001 npm start

```

**Issue:** API calls failing

-   Check `.env` file has correct API URL
-   Verify backend is running on port 8000
-   Check browser console for errors

* * * * *

### Desktop App Issues

**Issue:** PyQt5 installation fails

```
# Try:
pip install PyQt5 --no-cache-dir

# Or on Linux:
sudo apt-get install python3-pyqt5

```

**Issue:** Matplotlib not displaying charts

```
pip install matplotlib --upgrade

```

* * * * *
👨‍💻 Author
------------

**Myisha Porwal**

-   🌐 GitHub: [myishaporwal](https://github.com/myishaporwal)
-   📧 Email: myishaporwal@gmail.com
* * * * *
