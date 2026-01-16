import React from "react";
import { CardContent, Typography, Box,Paper, Chip } from "@mui/material";

const alerts = [
  { id: 1, label: "Excessive Budget  Utilizations", count: 8, severity: "warning" },
  { id: 2, label: "Encroachment Activity Delayed", count: 5, severity: "error" },
  { id: 3, label: "Shortage of Pepper balls", count: 12, severity: "error" },
  { id: 4, label: "Too Many Inspections By Muhammad Adeel", count: 7, severity: "warning" },
  { id: 5, label: "Kamraan Ashrif, Habitual Violator", count: 3, severity: "error" },
  { id: 6, label: "Suspicious Activity Locations By Ahmad Ali", count: 9, severity: "warning" },
  { id: 7, label: "FIR 5/25 Case Files are in Complete", count: 4, severity: "error" },
];


export default function AlertsList() {
  return (
    <Box
   
    >
     
        <Typography>
          Real-Time Alerts
        </Typography>
        <Box className="flex flex-col gap-3 mt-2">
          {alerts.map((a) => (
            <Box
              key={a.id}
              className="flex items-center justify-between p-1 border-b border-gray-100"
            >
              <Box className="flex items-center gap-2">
                <div
                  className={`w-2 h-2 rounded-full ${
                    a.severity === "error" ? "bg-red-500" : "bg-yellow-400"
                  }`}
                />
                <Typography sx={{ fontSize: "12px" }}>{a.label}</Typography>
              </Box>
              <Chip
                label={a.count}
                size="small"
                sx={{ fontSize: "11px", height: 18 }}
              />
            </Box>
          ))}
        </Box>
    
    </Box>
  );
}
