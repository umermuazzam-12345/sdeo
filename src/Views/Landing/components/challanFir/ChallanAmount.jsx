import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  LabelList,
} from "recharts";
import { Paper, Typography, Box, Stack } from "@mui/material";
import CheckBoxIcon from "@mui/icons-material/CheckBox";

// Full dataset with EO officers only
const designationData = [
  { name: "Irfan Ali", paid: 120, unpaid: 30 },
  { name: "Faheem Ahmad", paid: 90, unpaid: 20 },
  { name: "Ahsan Muhmood", paid: 80, unpaid: 25 },
  { name: "Usam Arshid", paid: 110, unpaid: 40 },
  { name: "Ali Ahmad", paid: 95, unpaid: 15 },
  { name: "Yasir Hameed", paid: 105, unpaid: 20 },
  { name: "Bilal Khan", paid: 130, unpaid: 35 },

  { name: "Zeeshan Malik", paid: 115, unpaid: 22 },
];


const ChallanAmount = () => {
  // ✅ Totals from all EO officers
  const totalPaid = designationData.reduce((sum, d) => sum + d.paid, 0);
  const totalUnpaid = designationData.reduce((sum, d) => sum + d.unpaid, 0);
  const totalChallan = totalPaid + totalUnpaid;

  return (
    <Paper
      elevation={4}
      sx={{
        p: 3,
        backgroundColor: "#ffffff",
        borderRadius: 2,
        boxShadow: "0 6px 18px rgba(15,23,42,0.06)",
        height: "100%",
      }}
    >
      <Typography sx={{ mb: 1 }}>
      Station by Amount Fined
      </Typography>

      <Stack direction="row" spacing={2} sx={{ mb: 1, flexWrap: "wrap" }}>
        <SummaryBox label="Total Challan" value={totalChallan} color="#0ea5e9" />
        <SummaryBox label="Paid" value={totalPaid} color="#10b981" />
        <SummaryBox label="Unpaid" value={totalUnpaid} color="#ef4444" />
      </Stack>

      <Box sx={{ width: "100%", height: 300 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={designationData} // ✅ EO officers only
            layout="vertical"
            margin={{ top: 2, right: 40, bottom: 20, left: 0 }}
          >
            <CartesianGrid stroke="#e5e7eb" strokeDasharray="3 3" horizontal={false} />

            <XAxis
              type="number"
              tick={{ fontSize: 12, fill: "#374151" }}
              tickFormatter={(value) => `${value}k`}
            />

            <YAxis
              type="category"
              dataKey="name"
              tick={{ fontSize: 12, fill: "#374151", textAnchor: "end" }}
              width={100}
            />

            <Tooltip formatter={(value) => `${value}k`} />

            <Bar dataKey="paid" stackId="a" name="Paid Fine" fill="#78350f" radius={[0, 2, 2, 0]}>
              <LabelList dataKey="paid" position="insideRight" formatter={(value) => `${value}k`} fill="#000" />
            </Bar>

            <Bar dataKey="unpaid" stackId="a" name="Unpaid Fine" fill="#fed7aa" radius={[0, 2, 2, 0]}>
              <LabelList dataKey="unpaid" position="right" formatter={(value) => `${value}k`} fill="#000" />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </Box>
    </Paper>
  );
};

// Summary Box Component
const SummaryBox = ({ label, value, color }) => (
  <Box sx={{ textAlign: "left", p: 1, minWidth: 100 }}>
    <Typography sx={{ fontSize: "18px", fontWeight: 700, color }}>
      {value}k
    </Typography>
    <Box sx={{ display: "flex", alignItems: "center", gap: 0.2 }}>
      <CheckBoxIcon sx={{ color, fontSize: 16 }} />
      <Typography sx={{ fontSize: "12px", fontWeight: 500, color }}>
        {label}
      </Typography>
    </Box>
  </Box>
);

export default ChallanAmount;

