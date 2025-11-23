import React, { useEffect, useState } from "react";
import axios from "axios";

function History() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/api/history/")
      .then((res) => setHistory(res.data))
      .catch(() => alert("Could not fetch history"));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Upload History (Last 5)</h2>

      {history.length === 0 ? (
        <p>No history yet.</p>
      ) : (
        history.map((item, index) => (
          <div key={index} style={{ marginBottom: "20px", padding: "10px", border: "1px solid #ccc" }}>
            <p><b>File:</b> {item.file_name}</p>
            <p><b>Uploaded:</b> {new Date(item.uploaded_at).toLocaleString()}</p>
            <p><b>Total Equipment:</b> {item.summary.total_equipment}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default History;
