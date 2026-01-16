import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Cell,
  LabelList,
} from "recharts";
import { Paper, Typography, Box } from "@mui/material";

const EnforcementInspection = () => {
  const stationName = "Model Town";

  // 🔹 Breakdown data for Model Town
  const inspectionData = {
    Sealed: 123,
    "No Offenses": 231,
    Warnings: 210,
    FIRs: 120,
    Challans: 131,
  };

  const total = Object.values(inspectionData).reduce((sum, val) => sum + val, 0);

  // 🔹 Chart data: each category becomes its own bar
  const chartData = Object.entries(inspectionData).map(([key, value]) => ({
    category: key,
    value,
    station: stationName,
  }));

  function CustomTooltip({ active, payload }) {
    if (!active || !payload || !payload.length) return null;
    const data = payload[0].payload;
    return (
      <Paper elevation={3} sx={{ p: 1.2 }}>
        <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
          {data.station}
        </Typography>
        <Typography variant="body2">
          {data.category}: <strong>{data.value}</strong>
        </Typography>
      </Paper>
    );
  }

  const COLORS = ["#1E88E5", "#43A047", "#FB8C00", "#E53935", "#6D4C41"];

  return (
    <Paper
      elevation={4}
      sx={{
        p: 3,
        backgroundColor: "#ffffff",
        borderRadius: 2,
        boxShadow: "0 6px 18px rgba(15,23,42,0.06)",
        display: "flex",
        flexDirection: "column",
        gap: 2,
      }}
    >
      {/* Title */}
      <Typography sx={{ mb: 1 }}>
        🛡️ ENFORCEMENT APP INSPECTIONS – {stationName}
      </Typography>

      {/* Chart */}
      <Box sx={{ width: "100%", height: 300 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData}>
            <CartesianGrid stroke="#e5e7eb" strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="category" />
            <YAxis />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="value" barSize={40} radius={[4, 4, 0, 0]}>
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
              {/* 👇 Display values inside each bar */}
              <LabelList
                dataKey="value"
                position="insideTop"
                style={{ fill: "#fff", fontSize: 12, fontWeight: 600 }}
              />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </Box>

      {/* Table */}
      <Box sx={{ overflowX: "auto" }}>
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            fontSize: 13,
            textAlign: "center",
          }}
        >
          <thead>
            <tr style={{ backgroundColor: "#f3d2b8", fontWeight: "bold" }}>
              <th style={{ padding: "8px", border: "1px solid #ddd" }}>Location</th>
              {Object.keys(inspectionData).map((key) => (
                <th key={key} style={{ padding: "8px", border: "1px solid #ddd" }}>
                  {key}
                </th>
              ))}
              <th style={{ padding: "8px", border: "1px solid #ddd" }}>Total</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{ padding: "8px", border: "1px solid #ddd" }}>{stationName}</td>
              {Object.values(inspectionData).map((val, i) => (
                <td key={i} style={{ padding: "8px", border: "1px solid #ddd" }}>{val}</td>
              ))}
              <td style={{ padding: "8px", border: "1px solid #ddd", fontWeight: "bold" }}>
                {total}
              </td>
            </tr>
          </tbody>
        </table>
      </Box>
    </Paper>
  );
};

export default EnforcementInspection;
