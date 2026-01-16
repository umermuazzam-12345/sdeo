

import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { Paper, Typography, Box, Chip } from "@mui/material";

const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444"];

const departmentData = [
  { name: "Public Nuisance", completed: 60, pending: 10, inProgress: 20, Withdrawn: 5 },
  { name: "Anti-Hoarding", completed: 50, pending: 8, inProgress: 15, Withdrawn: 3 },
  { name: "Anti-Encroachment", completed: 120, pending: 30, inProgress: 50, Withdrawn: 20 },
  { name: "Price Control", completed: 90, pending: 20, inProgress: 30, Withdrawn: 10 },
  { name: "Eviction", completed: 70, pending: 15, inProgress: 25, Withdrawn: 8 },
];

const totals = {
  completed: departmentData.reduce((sum, d) => sum + d.completed, 0),
  pending: departmentData.reduce((sum, d) => sum + d.pending, 0),
  inProgress: departmentData.reduce((sum, d) => sum + d.inProgress, 0),
  Withdrawn: departmentData.reduce((sum, d) => sum + d.Withdrawn, 0),
};

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload) return null;
  return (
    <Paper elevation={3} sx={{ p: 1.2 }}>
      <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>{label}</Typography>
      {payload.map((p, i) => (
        <Box key={i} sx={{ display: "flex", justifyContent: "space-between", mt: 0.5 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <span style={{ width: 10, height: 10, background: p.fill, borderRadius: "50%" }} />
            <Typography variant="body2">{p.name}</Typography>
          </Box>
          <Typography variant="body2" sx={{ fontWeight: 700 }}>{p.value}</Typography>
        </Box>
      ))}
    </Paper>
  );
}
export
  default function ActivityManagementDashboardStacked() {
  return (
 <Paper
  elevation={4}
  sx={{
    p: 2.5,
    backgroundColor: "#ffffff",
    borderRadius: 2,
    boxShadow: "0 6px 18px rgba(15,23,42,0.06)",
    height: "100%",   // 👈 ensures equal height
    display: "flex",
    flexDirection: "column",
  }}
>


      <Typography sx={{ mb: 1 }}>
        Operational Activity Trends
      </Typography>

      <Box sx={{ display: "flex", justifyContent: "center", gap: 1.5, mb: 2, flexWrap: "wrap" }}>
        <Chip label={`Completed: ${totals.completed}`} sx={{ background: COLORS[0], color: "#fff" }} />
        <Chip label={`Pending: ${totals.pending}`} sx={{ background: COLORS[1], color: "#fff" }} />
        <Chip label={`In Progress: ${totals.inProgress}`} sx={{ background: COLORS[2], color: "#fff" }} />

      </Box>

      {/* Chart */}
      <Box sx={{ width: "100%", height: 346 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={departmentData} margin={{ top: 20, right: 30, left: 10, bottom: 60 }}>
            <CartesianGrid stroke="#e5e7eb" strokeDasharray="3 3" vertical={false} />
            <XAxis
              dataKey="name"
              tick={{ fontSize: 12, fill: "#374151" }}
              interval={0}
              angle={-15}
              textAnchor="end"
            //   height={100}
            />
            <YAxis tick={{ fontSize: 12, fill: "#374151" }} />
            <Tooltip content={<CustomTooltip />} />


            <Bar dataKey="completed" stackId="a" name="Completed" fill={COLORS[0]} radius={[6, 6, 0, 0]} />
            <Bar dataKey="pending" stackId="a" name="Pending" fill={COLORS[1]} radius={[6, 6, 0, 0]} />
            <Bar dataKey="inProgress" stackId="a" name="In Progress" fill={COLORS[2]} radius={[6, 6, 0, 0]} />

          </BarChart>
        </ResponsiveContainer>
      </Box>
    </Paper>
  );
}

