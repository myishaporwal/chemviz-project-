import React, { useState } from "react";
import axios from "axios";

function UploadCSV({ setSummary }) {
  const [file, setFile] = useState(null);

  const handleUpload = async () => {
    if (!file) {
      alert("Please select a CSV file!");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await axios.post("http://127.0.0.1:8000/api/upload/", formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });

      setSummary(res.data.summary);
      alert("File uploaded successfully!");
    } catch (error) {
      alert("Upload failed");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Upload CSV File</h2>
      <input
        type="file"
        accept=".csv"
        onChange={(e) => setFile(e.target.files[0])}
      />
      <br /><br />
      <button onClick={handleUpload} style={{ padding: "10px 20px" }}>
        Upload
      </button>
    </div>
  );
}

export default UploadCSV;
