// import React from "react";
// import {
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   Tooltip,
//   ResponsiveContainer,
//   PieChart,
//   Pie,
//   Cell,
//   Legend,
// } from "recharts";
// import { Box, Typography, Paper } from "@mui/material";

// const COLORS = ["#3b82f6", "#ef4444"]; // Blue = Moveable, Red = Non-Moveable

// const encroachmentData = [
//   { category: "Moveable", cases: 120 },
//   { category: "Non-Moveable", cases: 80 },
// ];

// export default function AntiEncroachmentDashboard() {
//   const totalCases = encroachmentData.reduce((sum, d) => sum + d.cases, 0);

//   return (
//     <Paper
//       elevation={3}
//       sx={{
//         p: 3,
//         borderRadius: 3,
//         backgroundColor: "#fff",
//         border: "1px solid rgba(0,0,0,0.05)",
//       }}
//     >
//       <Box sx={{display:"flex", justifyContent:'space-around'}}>
//         <Typography sx={{mb:1}}>
//         Anti Hoarting
//       </Typography>
//      <Typography sx={{mb:1}}>
//         Anti-Encroachment
//       </Typography>
//       </Box>

//       {/* Flex container for two small charts */}
//       <Box
//         sx={{
//           display: "flex",
//           justifyContent: "space-between",
//           gap: 3,             // space between charts
//           flexWrap: "wrap",   // stack on small screens
//         }}
//       >
//         {/* LEFT — Small Bar Chart */}
//         <Box sx={{ flex: 1, minWidth: "250px", height: 300 }}>
//           <ResponsiveContainer width="100%" height="100%">
//             <BarChart data={encroachmentData}>
//               <XAxis dataKey="category" tick={{ fontSize: 11 }} />
//               <YAxis tick={{ fontSize: 11 }} />
//               <Tooltip formatter={(value) => `${value} cases`} />
//               <Bar dataKey="cases">
//                 {encroachmentData.map((entry, index) => (
//                   <Cell key={index} fill={COLORS[index % COLORS.length]} />
//                 ))}
//               </Bar>
//             </BarChart>
//           </ResponsiveContainer>
//         </Box>

//         {/* RIGHT — Small Pie Chart */}
//         <Box sx={{ flex: 1, minWidth: "250px", height: 200, position: "relative" }}>
//           <ResponsiveContainer width="100%" height="100%">
//             <PieChart>
//               <Pie
//                 data={encroachmentData}
//                 cx="50%"
//                 cy="50%"
//                 innerRadius={40}
//                 outerRadius={70}
//                 dataKey="cases"
//                 labelLine={false}
//                 label={({ percent }) => `${(percent * 100).toFixed(0)}%`}
//               >
//                 {encroachmentData.map((entry, index) => (
//                   <Cell key={index} fill={COLORS[index % COLORS.length]} />
//                 ))}
//               </Pie>
        
//             </PieChart>
//           </ResponsiveContainer>

//           {/* Center label */}
//           <Box
//             sx={{
//               position: "absolute",
//               top: "50%",
//               left: "50%",
//               transform: "translate(-50%, -50%)",
//               textAlign: "center",
//             }}
//           >
//             <Typography sx={{ fontSize: "14px", fontWeight: 700, color: "#374151" }}>
//               {totalCases}
//             </Typography>
//             <Typography sx={{ fontSize: "11px", color: "#6b7280" }}>
//               Total Cases
//             </Typography>
//           </Box>
//         </Box>
//       </Box>
//     </Paper>
//   );
// }


import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import { Box, Typography, Paper } from "@mui/material";

// Colors for commodities
const COMMODITY_COLORS = {
  Wheat: "#f59e0b",   // Amber
  Sugar: "#3b82f6",   // Blue
  Rice: "#10b981",    // Green
  Cement: "#6366f1",  // Indigo
};


// LEFT chart — Commodity-wise Anti-Hoarding data
const hoardingData = [
  { month: "Jan", Wheat: 120, Sugar: 95, Rice: 80, Cement: 60 },
  { month: "Feb", Wheat: 110, Sugar: 90, Rice: 75, Cement: 55 },
  { month: "Mar", Wheat: 100, Sugar: 85, Rice: 70, Cement: 50 },
];

const departments = [
  { name: "Wheat", requisition: 34 },
  { name: "Sugar", requisition: 67 },
  { name: "Rice", requisition: 34 },
  { name: "Cement", requisition: 70 },
 
];
// RIGHT chart — Anti-Encroachment (Moveable vs Non-Moveable)
const encroachmentData = [
  { category: "Moveable", cases: 120 },
  { category: "Non-Moveable", cases: 80 },
];

const PIE_COLORS = ["#3b82f6", "#ef4444"]; // Blue = Moveable, Red = Non-Moveable

export default function AntiEncroachmentDashboard() {
  const totalCases = encroachmentData.reduce((sum, d) => sum + d.cases, 0);

  return (
    <Paper
      elevation={3}
      sx={{
        p: 3,
        borderRadius: 3,
        backgroundColor: "#fff",
        border: "1px solid rgba(0,0,0,0.05)",
      }}
    >
      {/* Titles */}
      <Box sx={{ display: "flex", justifyContent: "space-around" }}>
        <Typography sx={{ mb: 1 }}>Anti-Hoarding</Typography>
        <Typography sx={{ mb: 1 }}>Anti-Encroachment</Typography>
      </Box>

      {/* Flex container for two charts */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          gap: 1,
          flexWrap: "wrap",
        }}
      >
        {/* LEFT — Bar Chart (Anti-Hoarding offences per month) */}
        <Box sx={{ flex: 1, minWidth: "200px", height: 282 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={hoardingData}>
              {/* Bottom axis shows months */}
              <XAxis dataKey="month" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />


            <Bar
  dataKey="Wheat"
  fill={COMMODITY_COLORS.Wheat}
  name="Wheat"
/>
<Bar
  dataKey="Sugar"
  fill={COMMODITY_COLORS.Sugar}
  name="Sugar"
/>
<Bar
  dataKey="Rice"
  fill={COMMODITY_COLORS.Rice}
  name="Rice"
/>
<Bar
  dataKey="Cement"
  fill={COMMODITY_COLORS.Cement}
  name="Cement"
/>

            </BarChart>
          </ResponsiveContainer>
        </Box>

        {/* RIGHT — Pie Chart (Moveable vs Non-Moveable) */}
        <Box sx={{ flex: 1, minWidth: "250px", height: 270, position: "relative" }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={encroachmentData}
                cx="50%"
                cy="50%"
                innerRadius={40}
                outerRadius={70}
                dataKey="cases"
                labelLine={false}
                fontSize={11}
                label={({ percent, category }) =>
                  `${category}: ${(percent * 100).toFixed(0)}%`
                }
              >
                {encroachmentData.map((entry, index) => (
                  <Cell key={index} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                ))}
              </Pie>

            </PieChart>
          </ResponsiveContainer>

          {/* Center label */}
          <Box
            sx={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              textAlign: "center",
            }}
          >
            <Typography sx={{ fontSize: "10px", fontWeight: 700, color: "#374151" }}>
              {totalCases}
            </Typography>
            <Typography sx={{ fontSize: "10px", color: "#6b7280" }}>
              Total
            </Typography>
          </Box>
        </Box>
      </Box>

          <Box
                sx={{
                  fontSize: "12px",
                  color: "#374151",
                  display: "flex",
                  gap: 2,
                  ml:2,
                  flexWrap: "wrap",
                  alignItems: "end",
                  
                }}
              >
                {departments.map((dept, i) => {
                  const colors = [ "#f59e0b", "#3b82f6", "#10b981", "#6366f1"];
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
    </Paper>
  );
}

