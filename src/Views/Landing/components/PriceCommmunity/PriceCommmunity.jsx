import React from "react";
import {
  Treemap,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Paper, Typography, Box } from "@mui/material";

const data = [
  { name: "Wheat", size: 400, fill: "#3b82f6" },
  { name: "Barley", size: 300, fill: "#10b981" },
  { name: "Rice", size: 200, fill: "#f59e0b" },
  { name: "Sugar", size: 180, fill: "#8b5cf6" },

  { name: "Crush Bajri", size: 220, fill: "#ef4444" },
  { name: "Seeds of all sorts", size: 190, fill: "#22c55e" },
  { name: "Bricks", size: 250, fill: "#a16207" },
  { name: "Chicken", size: 300, fill: "#e11d48" },
  { name: "Cotton (Lint)", size: 210, fill: "#6d28d9" },
  { name: "Face Mask all sort", size: 160, fill: "#0ea5e9" },
  { name: "Milk", size: 280, fill: "#f97316" },
  { name: "Fish all sort", size: 260, fill: "#0369a1" },
  { name: "Eggs", size: 230, fill: "#fde047" },
  { name: "White Sugar", size: 200, fill: "#94a3b8" },
  { name: "Cement", size: 240, fill: "#64748b" },
  { name: "Mutton", size: 270, fill: "#b91c1c" },
  { name: "Salt", size: 150, fill: "#d1d5db" },
  { name: "Atta or Maida and its product", size: 310, fill: "#facc15" },
  { name: "Gur", size: 180, fill: "#92400e" },
  { name: "Curd or Yogurt", size: 200, fill: "#a3e635" },
  { name: "Coal", size: 220, fill: "#111827" },
  { name: "Fruits and vegetable all sort", size: 350, fill: "#16a34a" },
];



const CustomizedContent = (props) => {
  const { x, y, width, height, name, size, fill } = props;

  // Function: break text into 2 lines
  const breakText = (text, limit) => {
    if (text.length <= limit) return [text];
    const words = text.split(" ");
    let line1 = "";
    let line2 = "";

    words.forEach((word) => {
      if ((line1 + " " + word).length <= limit) line1 += " " + word;
      else line2 += " " + word;
    });

    return [line1.trim(), line2.trim()];
  };

  const [line1, line2] = breakText(name, Math.floor(width / 6)); // dynamic width logic

  return (
    <g>
      {/* box */}
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        style={{
          fill: fill || "#ccc",
          stroke: "#fff",
          strokeWidth: 2,
        }}
      />

      {/* NAME LINE 1 */}
      {height > 25 && (
        <text
          x={x + 5}
          y={y + 18}
          fill="#fff"
          fontSize={12}
        
        >
          {line1}
        </text>
      )}

      {/* NAME LINE 2 */}
      {line2 && height > 40 && (
        <text
          x={x + 5}
          y={y + 33}
          fill="#fff"
          fontSize={11}
        >
          {line2}
        </text>
      )}

      {/* SIZE */}
      {height > 55 && (
        <text
          x={x + 5}
          y={y + 50}
          fill="#f0f0f0"
          fontSize={10}
        >
          {size}
        </text>
      )}
    </g>
  );
};


export const PriceCommmunity = () => {
  return (
    <Paper
      elevation={3}
      sx={{
        p: 1,
        borderRadius: 3,
        backgroundColor: "#fff",
        border: "1px solid rgba(0,0,0,0.05)",
      }}
    >
      <Typography sx={{ mb: 1 }}>
        Price Commodity & Violations
      </Typography>

      <Box sx={{ width: "100%", height: 330 }}>
        <ResponsiveContainer width="100%" height="100%">
          <Treemap
            data={data}
            dataKey="size"
            aspectRatio={4 / 3}
            stroke="#fff"
            content={<CustomizedContent />}
          >
            <Tooltip

              contentStyle={{ fontSize: "11px" }}
            />
          </Treemap>
        </ResponsiveContainer>
      </Box>
    </Paper>
  );
};
