import React from "react";
import { Typography, Box, Paper } from "@mui/material";
import Rating from "@mui/material/Rating";

// ✅ Full dataset with scores

export default function TopStationsTable({ data = topStations }) {
  const rows = Array.isArray(data) && data.length ? data : topStations;

  const maxScore = Math.max(...rows.map((r) => r.score || 0), 100);

  // Convert score (0..maxScore) to a 0..5 integer rating
  const scoreToRating = (score) => {
    if (!score) return 0;
    const raw = (score / maxScore) * 5;
    return Math.max(0, Math.min(5, Math.round(raw)));
  };

  // Color for stars based on score thresholds
  const getRatingColor = (score) => {
    
  //  if (score >= 70) return "#f59e0b"; // amber
    return "#f59e0b"; // red
  };

  return (
    <div className="w-full p-4 bg-white rounded-xl shadow-md">
      <Typography sx={{ mb: 1 }}>
        Top Performing Officers
      </Typography>

      <table className="w-full text-sm border-collapse">
        <thead>
          <tr className="text-xs text-gray-500 border-b border-gray-200">
            <th className="text-left">Rank</th>
            <th className="text-left">Name</th>
            <th className="text-left">Designation</th>
            <th className="text-left">Performance</th>
          </tr>
        </thead>

        <tbody>
          {rows.map((row, i) => {
            const score = row.score ?? 0;
            const rating = scoreToRating(score);
            const ratingColor = getRatingColor(score);

            return (
              <tr
                key={row.id ?? i}
                className="border-b border-gray-100 last:border-none hover:bg-gray-50 transition"
              >
                <td className="py-3 font-bold text-gray-700">{i + 1}</td>

                <td className="py-3 font-medium" style={{ minWidth: 140, color: "#111827" }}>
                  {row.name}
                </td>
                <td className="py-3 font-medium" style={{ minWidth: 140, color: "#111827" }}>
                  {row.designation}
                </td>

                {/* Rating: Stars */}
                <td className="py-3" style={{ minWidth: 140 }}>
                  <Box
                    sx={{
                      "& .MuiRating-iconFilled": { color: ratingColor },
                      "& .MuiRating-iconEmpty": { color: "#d1d5db" },
                    }}
                  >
                    <Rating value={rating} max={5} readOnly />
                  </Box>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
