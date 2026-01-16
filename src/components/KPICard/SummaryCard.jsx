// Compact SummaryCard that accepts sx and a compact flag
import React from "react";
import { Paper, Typography } from "@mui/material";

function SummaryCard({ title, value, color = "#111827", compact = false, sx = {} }) {
  const width = compact ? 120 : 160;
  const height = compact ? 64 : 96;
  const titleSize = compact ? 11 : 12;
  const valueSize = compact ? 16 : 18;

  return (
    <Paper
      elevation={1}
      sx={{
        width,
        height,
        p: compact ? 0.5 : 1.25,
        borderRadius: 1.5,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        boxShadow: "none",
        ...sx,
      }}
      role="region"
      aria-label={`${title} summary`}
    >
      <Typography sx={{ fontSize: titleSize, color: "#6b7280", lineHeight: 1 }}>{title}</Typography>
      <Typography sx={{ fontSize: valueSize, fontWeight: 700, color, lineHeight: 1 }}>{value}</Typography>
    </Paper>
  );
}

export default SummaryCard;
