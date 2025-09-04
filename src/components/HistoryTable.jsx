import React from "react";

export default function HistoryTable({ data }) {
  return (
    <>
      <h2 className="text-lg font-semibold mb-2 text-gray-700">Dummy Upload History</h2>
      <table className="table-auto border-collapse border border-gray-300 w-full">
        <thead>
          <tr className="bg-gray-100 text-gray-700">
            <th className="border px-4 py-2">File</th>
            <th className="border px-4 py-2">Date</th>
            <th className="border px-4 py-2">Charts</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr key={i} className="hover:bg-gray-50">
              <td className="border px-4 py-2">{row.File}</td>
              <td className="border px-4 py-2">{row.Date}</td>
              <td className="border px-4 py-2">{row.Charts}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
