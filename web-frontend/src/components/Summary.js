import React from "react";
import { Bar } from "react-chartjs-2";
import { Chart as ChartJS } from "chart.js/auto";

function Summary({ summary }) {
  if (!summary) return <h3>No summary yet. Upload a CSV.</h3>;

  const barData = {
    labels: Object.keys(summary.type_distribution),
    datasets: [
      {
        label: "Equipment Count",
        data: Object.values(summary.type_distribution),
        backgroundColor: "rgba(75,192,192,0.6)",
      },
    ],
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Summary</h2>

      <p>Total Equipment: <b>{summary.total_equipment}</b></p>
      <p>Average Flowrate: <b>{summary.average_flowrate}</b></p>
      <p>Average Pressure: <b>{summary.average_pressure}</b></p>
      <p>Average Temperature: <b>{summary.average_temperature}</b></p>

      <h3>Equipment Type Distribution</h3>
      <Bar data={barData} />
    </div>
  );
}

export default Summary;
