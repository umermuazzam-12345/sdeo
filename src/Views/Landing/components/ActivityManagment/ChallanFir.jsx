import React, { useMemo } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { Box, Typography, Paper, Grid } from "@mui/material";

const COLORS = {
  Challan: "#1f8f6e",       // Teal
  FIR: "#f97316",           // Orange
  Cease: "#9333ea",         // Purple
  Amount: "#3b82f6",        // Blue
  Pending: "#dc2626",       // Red
};

function SummaryCard({ title, value, color }) {
  return (
    <Paper
      elevation={1}
      sx={{
        p: 1,
        borderRadius: 2,
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        minWidth: 120,
        height: 70,
      }}
      role="region"
      aria-label={`${title} summary`}
    >
      <Typography sx={{ fontSize: 12, color: "#6b7280" }}>{title}</Typography>
      <Typography sx={{ fontSize: 18, fontWeight: 700, color }}>{value}</Typography>
    </Paper>
  );
}

export default function ChallanFirMonthly() {
  const countList = [
  { name: "Challan", requisition: 34 },
  { name: "FIR", requisition: 67 },
  { name: "Cease", requisition: 34 },
];

  const monthlyData = useMemo(() => [
    { month: "Jan", Challan: 120, FIR: 40, Cease: 15, Amount: 200000 },
    { month: "Feb", Challan: 90, FIR: 35, Cease: 12, Amount: 180000 },
    { month: "Mar", Challan: 150, FIR: 50, Cease: 20, Amount: 250000 },
    { month: "Apr", Challan: 110, FIR: 45, Cease: 18, Amount: 220000 },
    { month: "May", Challan: 130, FIR: 55, Cease: 22, Amount: 300000 },
    { month: "Jun", Challan: 140, FIR: 60, Cease: 25, Amount: 350000 },
  ], []);

  // ✅ Totals
  const totals = useMemo(() => {
    const totalChallan = monthlyData.reduce((sum, d) => sum + d.Challan, 0);
    const totalFIR = monthlyData.reduce((sum, d) => sum + d.FIR, 0);
    const totalCease = monthlyData.reduce((sum, d) => sum + d.Cease, 0);
    const totalAmount = monthlyData.reduce((sum, d) => sum + d.Amount, 0);
    return { totalChallan, totalFIR, totalCease, totalAmount };
  }, [monthlyData]);

  return (
    <Box sx={{ background: "#fff", p: 2, borderRadius: 2, boxShadow: 1 }}>
      <Typography sx={{ mb: 2}}>
        Challan, FIR & Cease 
      </Typography>

      {/* Summary cards */}
      <Grid container spacing={2} justifyContent="center" alignItems="center" sx={{ mb: 2 }} gap={4}>
        <Grid item xs="auto">
          <SummaryCard title="Total Challan Amount" value="RS 3.01 M" color={COLORS.Challan} />
        </Grid>
        <Grid item xs="auto">
          <SummaryCard title="Received Challan Amount" value="RS 1.13 M" color={COLORS.FIR} />
        </Grid>
        <Grid item xs="auto">
          <SummaryCard title="Pending Challan Amount" value="RS 2.0 M" color={COLORS.Pending} />
        </Grid>
      </Grid>

      {/* Line Chart */}
      <Box sx={{ width: "100%", height: 320 }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={monthlyData} margin={{ top: 12, right: 24, left: 8 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e6e6e6" />
            <XAxis
              dataKey="month"
              tick={{ fontSize: 12 }}
              interval={0}
              angle={-25}
              textAnchor="end"
              height={60}
            />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip wrapperStyle={{ fontSize: "13px" }} />
<Tooltip wrapperStyle={{ fontSize: "13px" }} />

<Line
  type="monotone"
  dataKey="Challan"
  stroke={COLORS.Challan}
  strokeWidth={2}
  dot={{ r: 3 }}
  activeDot={{ r: 5 }}
  name="Challan"
/>
<Line
  type="monotone"
  dataKey="FIR"
  stroke={COLORS.FIR}
  strokeWidth={2}
  dot={{ r: 3 }}
  activeDot={{ r: 5 }}
  name="FIR"
/>
<Line
  type="monotone"
  dataKey="Cease"
  stroke={COLORS.Cease}
  strokeWidth={2}
  dot={{ r: 3 }}
  activeDot={{ r: 5 }}
  name="Cease"
/>

           </LineChart>
        </ResponsiveContainer>
      </Box>

           <Box
                sx={{
                  fontSize: "12px",
                  color: "#374151",
                  display: "flex",
                  justifyContent:"center",
                  gap: 10,
                  flexWrap: "wrap",
                  alignItems: "center",
                 
                }}
              >
                {countList.map((dept, i) => {
                  const colors = ["#1f8f6e","#f97316","#9333ea"];
                  return (
                    <Box key={i} sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      <span
                        style={{
                          width: 10,
                          height: 10,
                          background: colors[i % colors.length],
                          borderRadius: "50%",
                        }}
                      />
                      <strong style={{ fontSize: "12px" }}>{dept.name}</strong>
                    </Box>
                  );
                })}
              </Box>
    </Box>
  );
}
