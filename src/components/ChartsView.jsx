import React, { useState, useRef } from "react";
import {
  BarChart, Bar,
  LineChart, Line,
  PieChart, Pie, Cell,
  XAxis, YAxis, Tooltip, ResponsiveContainer, Legend
} from "recharts";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

export default function ChartsView({ data }) {
  const [chartType, setChartType] = useState("bar");
  const chartRef = useRef(null);

  // Bright, contrasting colors
  const COLORS = [
    "#FF6384", "#36A2EB", "#FFCE56", "#FF8042", "#4BC0C0",
    "#9966FF", "#FF9F40", "#C9CBCF", "#8E44AD", "#27AE60"
  ];

  if (!data || data.length === 0) {
    return <p style={{ color: "#555", marginTop: "1rem" }}>No data available</p>;
  }

  const handleDownloadJPG = async () => {
    const element = chartRef.current;
    if (!element) return;
    const canvas = await html2canvas(element);
    const dataURL = canvas.toDataURL("image/jpeg", 1.0);

    const link = document.createElement("a");
    link.href = dataURL;
    link.download = "chart.jpg";
    link.click();
  };

  const handleDownloadPDF = async () => {
    const element = chartRef.current;
    if (!element) return;
    const canvas = await html2canvas(element);
    const dataURL = canvas.toDataURL("image/jpeg", 1.0);

    const pdf = new jsPDF("landscape");
    pdf.addImage(dataURL, "JPEG", 10, 10, 270, 150);
    pdf.save("chart.pdf");
  };

  return (
    <div style={{ backgroundColor: "#fff", padding: "1rem", borderRadius: "10px", boxShadow: "0 4px 10px rgba(0,0,0,0.1)" }}>
      <select
        value={chartType}
        onChange={(e) => setChartType(e.target.value)}
        style={{ marginBottom: "1rem", padding: "0.5rem 1rem", borderRadius: "6px", border: "1px solid #ccc", cursor: "pointer" }}
      >
        <option value="bar">Bar Chart</option>
        <option value="line">Line Chart</option>
        <option value="pie">Pie Chart</option>
      </select>

      <div ref={chartRef} style={{ width: "100%", height: 350 }}>
        <ResponsiveContainer>
          {chartType === "bar" ? (
            <BarChart data={data}>
              <XAxis dataKey="File" interval={0} angle={-45} textAnchor="end" height={80} />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="Charts">
                {data.map((entry, index) => (
                  <Cell key={`cell-bar-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          ) : chartType === "line" ? (
            <LineChart data={data}>
              <XAxis dataKey="File" interval={0} angle={-45} textAnchor="end" height={80} />
              <YAxis />
              <Tooltip />
              <Legend />
              {data.map((entry, index) => (
                <Line
                  key={`line-${index}`}
                  type="monotone"
                  dataKey="Charts"
                  stroke={COLORS[index % COLORS.length]}
                  strokeWidth={2}
                  dot={{ r: 4 }}
                />
              ))}
            </LineChart>
          ) : (
            <PieChart>
              <Tooltip />
              <Legend />
              <Pie
                data={data}
                dataKey="Charts"
                nameKey="File"
                cx="50%"
                cy="50%"
                outerRadius={120}
                label
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-pie-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
            </PieChart>
          )}
        </ResponsiveContainer>
      </div>

      <div style={{ marginTop: "1rem", display: "flex", gap: "1rem" }}>
        <button onClick={handleDownloadJPG} style={{ backgroundColor: "#3498db", color: "#fff", padding: "0.5rem 1rem", borderRadius: "6px", cursor: "pointer" }}>
          Download JPG
        </button>
        <button onClick={handleDownloadPDF} style={{ backgroundColor: "#2ecc71", color: "#fff", padding: "0.5rem 1rem", borderRadius: "6px", cursor: "pointer" }}>
          Download PDF
        </button>
      </div>
    </div>
  );
}
