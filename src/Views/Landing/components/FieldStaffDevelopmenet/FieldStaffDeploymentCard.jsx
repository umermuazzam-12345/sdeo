import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LabelList,
  RadialBarChart,
  RadialBar,
} from "recharts";
import { Paper, Typography, Box } from "@mui/material";

export default function PERAOverallUtilization() {
  const rawDepartments = [
    { station: "EO", allocated: 33, utilized: 33 },
    { station: "Sergent", allocated: 32, utilized: 44 },
    { station: "IO", allocated: 53, utilized: 32 },
    { station: "Sr.Sergent", allocated: 47, utilized: 65 },
    { station: "Prosecutor", allocated: 54, utilized: 58 },
    { station: "SSO", allocated: 64, utilized: 56 },
  ];

 const TOTAL_STRENGTH = 65;

// Total raw allocated
const totalAllocatedRaw = rawDepartments.reduce((sum, d) => sum + d.allocated, 0);

// Scale factor so total allocated ≤ TOTAL_STRENGTH
const scaleFactor = TOTAL_STRENGTH / totalAllocatedRaw;

const departments = rawDepartments.map(d => {
  // Scale allocated & utilized proportionally
  const allocated = Math.round(d.allocated * scaleFactor);
  const utilized = Math.min(Math.round(d.utilized * scaleFactor), allocated); // cannot exceed allocated
  return {
    station: d.station,
    allocated,
    utilized,
    nonUtilized: allocated - utilized, // always >= 0
  };
});

// Totals
const totalAllocated = departments.reduce((a, d) => a + d.allocated, 0); // should be <= 65
const totalUtilized = departments.reduce((a, d) => a + d.utilized, 0);
const totalNonUtilized = departments.reduce((a, d) => a + d.nonUtilized, 0);

// Utilization %
const utilizationPercent = ((totalUtilized / totalAllocated) * 100).toFixed(1);


  const gaugeData = [
    { name: "Utilization", value: parseFloat(utilizationPercent), fill: "#10b981" },
  ];


  const ticks = Array.from({ length: 12 }, (_, i) => {
    const angle = (i / 12) * 2 * Math.PI; // radians
    const rOuter = 52;
    const rInner = 65;
    const x1 = 33 + rInner * Math.cos(angle);
    const y1 = 45 + rInner * Math.sin(angle);
    const x2 = 65 + rOuter * Math.cos(angle);
    const y2 = 50 + rOuter * Math.sin(angle);
    return { x1, y1, x2, y2 };
  });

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
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
        }}
      >

        <Typography sx={{ fontSize: "16px", mt: 0.6 }}>
          Station Workforce
        </Typography>


        <Box sx={{ width: 110, height: 110, position: "relative" }}>
          <ResponsiveContainer width="100%" height="100%">
            <RadialBarChart
              cx="50%"
              cy="50%"
              innerRadius="60%"
              outerRadius="100%"
              barSize={12}
              data={gaugeData}
              startAngle={180}
              endAngle={0}
            >
              <RadialBar minAngle={15} background clockWise dataKey="value" />
            </RadialBarChart>
          </ResponsiveContainer>

          {/* Centered Text inside Chart */}
          <Box
            sx={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              textAlign: "center",
            }}
          >
            <Typography sx={{ fontSize: "12px", fontWeight: 700, color: "#10b981" }}>
              {utilizationPercent}% utilized
            </Typography>
          </Box>
        </Box>
      </Box>



      <Box sx={{ display: "flex", gap: 3, flexWrap: "wrap" }}>
        <Box sx={{ flex: 2, minWidth: "300px", height: 334 }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={departments} margin={{ top: 20, right: 30, left: 10, bottom: 60 }}>
              <XAxis
                dataKey="station"
                angle={-20}
                textAnchor="end"
                interval={0}
                dy={15}
                tick={{ fontSize: 12 }}
              />
              <YAxis tick={{ fontSize: 12 }} domain={[0, 20]} />
              <Tooltip formatter={(value) => value + " Posts"} contentStyle={{ fontSize: "12px" }} />

              <Line type="monotone" dataKey="utilized" stroke="#10b981" strokeWidth={2} dot={{ r: 2 }} name="Filled Post">
                <LabelList dataKey="utilized" position="top" offset={6} style={{ fontSize: "10px", fontWeight: "bold" }} />
              </Line>

              <Line type="monotone" dataKey="allocated" stroke="#3b82f6" strokeWidth={2} dot={{ r: 2 }} name="Approved Post">
                <LabelList dataKey="allocated" position="top" offset={6} style={{ fontSize: "10px", fontWeight: "bold" }} />
              </Line>

              <Line type="monotone" dataKey="nonUtilized" stroke="#f59e0b" strokeWidth={2} strokeDasharray="3 3" dot={{ r: 2 }} name="Vacant Post">
                <LabelList dataKey="nonUtilized" position="top" offset={6} style={{ fontSize: "10px", fontWeight: "bold" }} />
              </Line>
            </LineChart>
          </ResponsiveContainer>
        </Box>
      </Box>

      <Box
        sx={{
          fontSize: "12px",
          color: "#374151",
          display: "flex",
          justifyContent: "center",
          gap: 4,
          flexWrap: "wrap",
          alignItems: "center",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <span style={{ width: 10, height: 10, background: "#3b82f6", borderRadius: "50%" }} />
          <strong style={{ fontSize: "12px" }}>Approved Post:</strong> {totalAllocated}
        </Box>

        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <span style={{ width: 10, height: 10, background: "#10b981", borderRadius: "50%" }} />
          <strong style={{ fontSize: "12px" }}>Filled Post:</strong> {totalUtilized}
        </Box>

        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <span style={{ width: 10, height: 10, background: "#f59e0b", borderRadius: "50%" }} />
          <strong style={{ fontSize: "12px" }}>Vacant Post:</strong> {totalNonUtilized}
        </Box>
      </Box>
    </Paper>
  );
}
