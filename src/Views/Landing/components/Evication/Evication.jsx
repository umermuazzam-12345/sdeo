import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
} from "recharts";
import { Paper, Typography, Box } from "@mui/material";

// ✅ Distinct colors
// Fresh distinct colors
const COLORS = {
  privateCompleted: "#0ea5e9",   // Sky Blue
  privateInProgress: "#22c55e",  // Bright Green
  govtCompleted: "#f97316",      // Orange
  govtInProgress: "#9333ea",     // Purple
};


// ✅ Sub-category Data
const evictionCategoryData = [
  { category: "Agriculture", privateCompleted: 120, privateInProgress: 40, govtCompleted: 150, govtInProgress: 50 },
  { category: "Residence", privateCompleted: 90, privateInProgress: 30, govtCompleted: 110, govtInProgress: 35 },
  { category: "Commercial", privateCompleted: 70, privateInProgress: 25, govtCompleted: 85, govtInProgress: 28 },
  { category: "Shimlat", privateCompleted: 50, privateInProgress: 20, govtCompleted: 60, govtInProgress: 22 },
  { category: "Forest", privateCompleted: 40, privateInProgress: 15, govtCompleted: 55, govtInProgress: 18 },
  { category: "Waterway", privateCompleted: 30, privateInProgress: 12, govtCompleted: 45, govtInProgress: 15 },
];

export default function LandEvictionStackedBar() {
  return (
    <Paper
      elevation={4}
      sx={{
        p: 2,
        backgroundColor: "#ffffff",
        borderRadius: 2,
        boxShadow: "0 6px 18px rgba(15,23,42,0.06)",
      }}
    >
      <Typography sx={{ mb: 1, ml:2 }}>
        Land Eviction Operations
      </Typography>

      <Box sx={{ width: "100%", height: 338 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={evictionCategoryData} margin={{ top: 20, right: 30, left: 10, bottom: 40 }}>
            <CartesianGrid stroke="#e5e7eb" strokeDasharray="3 3" vertical={false} />
            <XAxis
              dataKey="category"
              tick={{ fontSize: 12, fill: "#374151" }}
              interval={0}
              angle={-15}
              textAnchor="end"
              height={60}
            />
            <YAxis tick={{ fontSize: 11, fill: "#374151" }} />
            <Tooltip contentStyle={{ fontSize: "12px" }} />
            <Legend wrapperStyle={{ fontSize: 10 }} />

            {/* Private Bars */}
            <Bar dataKey="privateCompleted" stackId="a" name="Private" fill={COLORS.privateCompleted} radius={[6,6,0,0]} />

            {/* Government Bars */}
            <Bar dataKey="govtCompleted" stackId="b" name="Government" fill={COLORS.govtCompleted} radius={[6,6,0,0]} />
          </BarChart>
        </ResponsiveContainer>
      </Box>
    </Paper>
  );
}
