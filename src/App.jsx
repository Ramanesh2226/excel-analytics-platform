import React, { useState } from "react";
import * as XLSX from "xlsx";
import ChartsView from "./components/ChartsView";

export default function App() {
  const dummyData = [
    { File: "sales.xlsx", Date: "2025-08-20", Charts: 3 },
    { File: "inventory.xlsx", Date: "2025-08-21", Charts: 2 },
    { File: "report.xlsx", Date: "2025-08-22", Charts: 5 },
    { File: "orders.xlsx", Date: "2025-08-23", Charts: 4 },
    { File: "finance.xlsx", Date: "2025-08-24", Charts: 1 },
    { File: "expenses.xlsx", Date: "2025-08-25", Charts: 6 },
    { File: "marketing.xlsx", Date: "2025-08-26", Charts: 2 },
    { File: "clients.xlsx", Date: "2025-08-27", Charts: 3 },
    { File: "team.xlsx", Date: "2025-08-28", Charts: 4 },
    { File: "projects.xlsx", Date: "2025-08-29", Charts: 5 },
  ];

  const [uploadedData, setUploadedData] = useState(dummyData);

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (evt) => {
      const data = new Uint8Array(evt.target.result);
      const workbook = XLSX.read(data, { type: "array" });
      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];
      const jsonData = XLSX.utils.sheet_to_json(worksheet);
      setUploadedData(jsonData);
    };
    reader.readAsArrayBuffer(file);
  };

  const containerStyle = {
    minHeight: "100vh",
    padding: "2rem",
    background: "linear-gradient(to right, #8e2de2, #4a00e0, #ff416c)",
    color: "#fff",
    fontFamily: "Arial, sans-serif",
  };

  const buttonStyle = {
    backgroundColor: "#fff",
    color: "#8e2de2",
    fontWeight: "bold",
    padding: "10px 20px",
    borderRadius: "10px",
    cursor: "pointer",
    border: "none",
    transition: "0.3s",
  };

  const buttonHoverStyle = {
    backgroundColor: "#8e2de2",
    color: "#fff",
  };

  const [hover, setHover] = useState(false);

  return (
    <div style={containerStyle}>
      <h1 style={{ textAlign: "center", fontSize: "2.5rem", marginBottom: "2rem" }}>
        Excel Analytics Dashboard
      </h1>

      <div style={{ textAlign: "center", marginBottom: "2rem" }}>
        <label
          style={hover ? { ...buttonStyle, ...buttonHoverStyle } : buttonStyle}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
        >
          Upload Excel
          <input
            type="file"
            accept=".xlsx, .xls"
            onChange={handleFileUpload}
            style={{ display: "none" }}
          />
        </label>
      </div>

      {/* Data Table */}
      <div
        style={{
          backgroundColor: "#fff",
          color: "#000",
          padding: "1rem",
          borderRadius: "10px",
          overflowX: "auto",
          marginBottom: "2rem",
        }}
      >
        <h2 style={{ fontSize: "1.5rem", marginBottom: "1rem" }}>Data Preview</h2>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead style={{ backgroundColor: "#eee" }}>
            <tr>
              {uploadedData.length > 0 &&
                Object.keys(uploadedData[0]).map((key) => (
                  <th key={key} style={{ border: "1px solid #ccc", padding: "8px", textAlign: "left" }}>
                    {key}
                  </th>
                ))}
            </tr>
          </thead>
          <tbody>
            {uploadedData.map((row, index) => (
              <tr key={index} style={{ borderBottom: "1px solid #ccc" }}>
                {Object.values(row).map((value, idx) => (
                  <td key={idx} style={{ padding: "8px", border: "1px solid #ccc" }}>
                    {value}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ChartsView data={uploadedData} />
    </div>
  );
}
