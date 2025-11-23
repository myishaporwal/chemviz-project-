import React, { useState } from "react";
import UploadCSV from "./components/UploadCSV";
import Summary from "./components/Summary";
import History from "./components/History";
import "./App.css";

function App() {
  const [summary, setSummary] = useState(null);

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Chemical Equipment Visualizer</h1>
        <p className="subtitle">Upload • Analyze • Visualize</p>
      </header>

      <div className="content-container">
        <div className="card">
          <h2>Upload CSV</h2>
          <UploadCSV setSummary={setSummary} />
        </div>

        <div className="card">
          <h2>Summary</h2>
          <Summary summary={summary} />
        </div>

        <div className="card">
          <h2>History</h2>
          <History />
        </div>

        <button
          onClick={() =>
            window.open("http://127.0.0.1:8000/api/report/", "_blank")
          }
          className="pdf-btn"
        >
          Download PDF Report
        </button>
      </div>
    </div>
  );
}

export default App;
