
import React, { useMemo } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
  Legend,
} from "recharts";
import { Typography, Box, Paper } from "@mui/material";

// Sample data with procurement requests included
const fundsData = [
  { month: "Jan", released: 50, utilized: 40, procurement: 12 },
  { month: "Feb", released: 60, utilized: 45, procurement: 18 },
  { month: "Mar", released: 55, utilized: 50, procurement: 15 },
  { month: "Apr", released: 70, utilized: 62, procurement: 22 },
  { month: "May", released: 80, utilized: 75, procurement: 20 },
];

// Category-wise spending (overall) with Procurement sub-categories
const categorySpending = [

  { name: "HR & Training", value: 20 },
  { name: "Rent", value: 8 },
  { name: "Bills", value: 5 },
  { name: "Stationery", value: 4 },
  { name: "Miscellaneous", value: 3 },
];

const PIE_COLORS = ["#6366F1", "#3B82F6", "#10B981", "#F59E0B", "#EF4444", "#8B5CF6", "#0EA5E9"];
const LINE_COLORS = {
  released: "#6366F1",
  utilized: "#10B981",
  procurement: "#F59E0B",
  unutilized: "#EF4444",
};

export default function FinanceChart() {
  // KPI calculations
  const totalReleased = fundsData.reduce((acc, d) => acc + d.released, 0);
  const totalUtilized = fundsData.reduce((acc, d) => acc + d.utilized, 0);
  const utilizationRate = ((totalUtilized / totalReleased) * 100).toFixed(1);
  const totalProcurement = fundsData.reduce((acc, d) => acc + d.procurement, 0);

  // Prepare chart data with unutilized
  const chartData = fundsData.map((d) => ({
    ...d,
    unutilized: Math.max(0, d.released - d.utilized),
  }));

  return (
    <Paper
      elevation={3}
      sx={{
        p: 2,
        borderRadius: 3,
        backgroundColor: "#fff",
        border: "1px solid rgba(0,0,0,0.05)",
      }}
    >
      <Typography sx={{ mb: 1 }}>Finance & Procurements</Typography>

      {/* KPI Cards */}
      <Box className="flex flex-wrap gap-4 mt-4">
        <Box className="bg-gray-100 p-2 rounded w-1/4 text-center">
          <Typography sx={{ fontSize: "12px" }}>Total Funds Released</Typography>
          <Typography sx={{ fontSize: "12px", fontWeight: 700 }}>{totalReleased}M</Typography>
        </Box>
        <Box className="bg-gray-100 p-2 rounded w-1/4 text-center">
          <Typography sx={{ fontSize: "12px" }}>Total Funds Utilized</Typography>
          <Typography sx={{ fontSize: "12px", fontWeight: 700 }}>{totalUtilized}M</Typography>
        </Box>
        <Box className="bg-gray-100 p-2 rounded w-1/4 text-center">
          <Typography sx={{ fontSize: "12px" }}>Utilization Rate</Typography>
          <Typography sx={{ fontSize: "12px", fontWeight: 700 }}>{utilizationRate}%</Typography>
        </Box>
        {/* <Box className="bg-gray-100 p-2 rounded w-1/4 text-center">
          <Typography sx={{ fontSize: "12px" }}>Procurement Requests</Typography>
          <Typography sx={{ fontSize: "12px", fontWeight: 700 }}>{totalProcurement}</Typography>
        </Box> */}
      </Box>

      {/* Charts Section */}
      <Box className="flex flex-col lg:flex-row mt-6">
        {/* Line Chart - Released, Utilized, Procurement, Unutilized */}
        {/* <Box className="flex-1 h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 10, right: 20, bottom: 30 }}>
              <XAxis dataKey="month" tick={{ fontSize: 9, fill: "#374151" }} />
              <YAxis tick={{ fontSize: 11, fill: "#374151" }} />
              <Tooltip
                contentStyle={{ fontSize: "11px", backgroundColor: "#F3F4F6", borderRadius: 8 }}
                formatter={(value, name) =>
                  name === "Procurement Requests" ? `${value} Requests` : `${value}M`
                }
              />
              <Line type="monotone" dataKey="released" stroke={LINE_COLORS.released} strokeWidth={2} name="Funds Released" dot={{ r: 3 }} />
              <Line type="monotone" dataKey="utilized" stroke={LINE_COLORS.utilized} strokeWidth={2} name="Funds Utilized" dot={{ r: 3 }} />
              <Line type="monotone" dataKey="procurement" stroke={LINE_COLORS.procurement} strokeWidth={2} name="Procurement Requests" dot={{ r: 3 }} />
            
            </LineChart>
          </ResponsiveContainer>
        </Box> */}

        {/* Bar Chart - Category-wise Spending with Procurement sub-categories */}
        <Box className="flex-1 h-64 flex flex-col">
          <ResponsiveContainer width="90%" height="100%">
            <BarChart data={categorySpending} layout="vertical">
              <XAxis type="number" tick={{ fontSize: 11, fill: "#374151" }} />
              <YAxis
                dataKey="name"
                type="category"
                width={120}
                tick={{ fontSize: 11, fill: "#374151" }}
              />
              <Tooltip
                contentStyle={{ fontSize: "11px", backgroundColor: "#F3F4F6", borderRadius: 8 }}
                formatter={(value) => `${value}%`}
              />
              <Bar dataKey="value" name="Category %">
                {categorySpending.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </Box>
      </Box>

      {/* Custom Legend with color dots */}
      <Box className="flex flex-wrap justify-center gap-4 ">
        {categorySpending.map((entry, index) => (
          <Box key={index} className="flex items-center gap-1">
            <Box
              sx={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                backgroundColor: PIE_COLORS[index % PIE_COLORS.length],
              }}
            />
            <Typography sx={{ fontSize: "11px" }}>{entry.name}</Typography>
          </Box>
        ))}
      </Box>
    </Paper>
  );
}