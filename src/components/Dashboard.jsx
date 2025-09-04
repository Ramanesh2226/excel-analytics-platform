import React, { useState } from "react";
import HistoryTable from "./HistoryTable";
import ChartsView from "./ChartsView";
import ExcelUploader from "./ExcelUploader";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  const [excelData, setExcelData] = useState([
    // Default dummy data
    { File: "sales.xlsx", Date: "2025-08-20", Charts: 3 },
    { File: "inventory.xlsx", Date: "2025-08-21", Charts: 2 },
    { File: "report.xlsx", Date: "2025-08-22", Charts: 5 },
    { File: "orders.xlsx", Date: "2025-08-23", Charts: 4 },
    { File: "finance.xlsx", Date: "2025-08-24", Charts: 1 },
    { File: "expenses.xlsx", Date: "2025-08-25", Charts: 6 },
    { File: "marketing.xlsx", Date: "2025-08-26", Charts: 2 },
    { File: "clients.xlsx", Date: "2025-08-27", Charts: 3 },
    { File: "team.xlsx", Date: "2025-08-28", Charts: 4 },
    { File: "projects.xlsx", Date: "2025-08-29", Charts: 5 }
  ]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 p-6">
      {/* Header with Logout */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Excel Analytics Dashboard</h1>
        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
        >
          Logout
        </button>
      </div>

      {/* Upload Excel */}
      <ExcelUploader onDataLoaded={setExcelData} />

      {/* Upload History Table */}
      <div className="bg-white shadow-lg rounded-2xl p-4 mb-6">
        <HistoryTable data={excelData} />
      </div>

      {/* Charts */}
      <div className="bg-white shadow-lg rounded-2xl p-4">
        <h2 className="text-lg font-semibold mb-2 text-gray-700">Charts Overview</h2>
        <ChartsView data={excelData} />
      </div>
    </div>
  );
}
