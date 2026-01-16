import React, { useMemo } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
} from "recharts";
import { Typography, Box, CardContent, Paper } from "@mui/material";

const COLORS = ["#3b82f6", "#10b981", "#F59E0B"]; // Total, On Duty, Absent
const TOTAL_STRENGTH = 65;

const generateHRMetrics = (month) => {
  const onDuty = Math.floor(TOTAL_STRENGTH * (0.4 + Math.random() * 0.3));
  const absent = TOTAL_STRENGTH - onDuty;

  return { month, totalStrength: TOTAL_STRENGTH, onDuty, absent };
};

export default function HRMISAnalytics() {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug"];

  const stationData = useMemo(() => months.map(generateHRMetrics), [months]);

  const totalStrength = TOTAL_STRENGTH;
  const currentOnDuty = 45;
  const currentAbsent = totalStrength - currentOnDuty;

  const averageDeployment =
    stationData.reduce((sum, item) => sum + item.onDuty, 0) /
    stationData.length;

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
      <CardContent>
        <Typography>HRMS Roster Analytics</Typography>

        <Box className="flex justify-between my-2">
          <Box>
            <Typography variant="caption" color="textSecondary">
              Total
            </Typography>
            <Typography variant="h6" fontWeight={700}>
              {totalStrength}
            </Typography>
          </Box>

          <Box>
            <Typography variant="caption" color="textSecondary">
              On Duty
            </Typography>
            <Typography variant="h6" fontWeight={700}>
              {currentOnDuty}
            </Typography>
          </Box>

          <Box>
            <Typography variant="caption" color="textSecondary">
              Absent
            </Typography>
            <Typography variant="h6" fontWeight={700}>
              {currentAbsent}
            </Typography>
          </Box>
        </Box>

        <Box className="h-50">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={stationData} margin={{ top: 10, right: 20 }}>
              <CartesianGrid stroke="#e5e7eb" strokeDasharray="3 3" />
              <XAxis
                dataKey="month"
                angle={-25}
                textAnchor="end"
                interval={0}
                height={30}
                fontSize={12}
              />
              <YAxis fontSize={12} />
              <Tooltip />
            

              <Line
                type="monotone"
                dataKey="totalStrength"
                stroke={COLORS[0]}
                strokeWidth={2}
                name="Total"
              />
              <Line
                type="monotone"
                dataKey="onDuty"
                stroke={COLORS[1]}
                strokeWidth={2}
                name="On Duty"
              />
              <Line
                type="monotone"
                dataKey="absent"
                stroke={COLORS[2]}
                strokeWidth={2}
                name="Absent"
              />
            </LineChart>
          </ResponsiveContainer>
        </Box>

        <Box
          sx={{
            fontSize: "12px",
            color: "#374151",
            display: "flex",
            justifyContent: "center",
            gap: 10,
            flexWrap: "wrap",
            alignItems: "center",
            mt: 1,
          }}
        >
          {[
            { name: "Total", color: COLORS[0] },
            { name: "On Duty", color: COLORS[1] },
            { name: "Absent", color: COLORS[2] },
          ].map((dept, i) => (
            <Box key={i} sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <span
                style={{
                  width: 10,
                  height: 10,
                  background: dept.color,
                  borderRadius: "50%",
                }}
              />
              <strong style={{ fontSize: "12px" }}>{dept.name}</strong>
            </Box>
          ))}
        </Box>
      </CardContent>
    </Paper>
  );
}

