// import React from "react";
// import { Typography, Box, Paper, CardContent } from "@mui/material";
// import {
//   AreaChart,
//   Area,
//   XAxis,
//   YAxis,
//   Tooltip,
//   ResponsiveContainer,
//   Legend,
//   CartesianGrid,
// } from "recharts";

// const departments = [
//   { name: "PERA", requisition: 34 },
//   { name: "Punjab Food Authority", requisition: 67 },
//   { name: "LDA", requisition: 34 },
//   { name: "PHA", requisition: 70 },
//   { name: "Transport Authority", requisition: 65 },
// ];

// const areaData = departments.map((dept) => {
//   let previous = Math.max(0, dept.requisition - 5);
//   let target = dept.requisition + 15;

//   if (dept.name === "PHA") {
//     previous = dept.requisition + 20;
//     target = dept.requisition - 10;
//   }

//   return {
//     name: dept.name,
//     requisition: dept.requisition,
//     previousRequisition: previous,
//     targetRequisition: target,
//     pera: dept.name === "PERA" ? dept.requisition : null,
//     pfa: dept.name === "Punjab Food Authority" ? dept.requisition : null,
//     lda: dept.name === "LDA" ? dept.requisition : null,
//     pha: dept.name === "PHA" ? dept.requisition : null,
//     ta: dept.name === "Transport Authority" ? dept.requisition : null,
//   };
// });



// export default function DepartmentPerformance() {
//   const totalRequisition = departments.reduce((sum, d) => sum + d.requisition, 0);
//   const avgRequisition = Math.round(totalRequisition / departments.length);

//   return (
//     <Paper
//       elevation={3}
//       sx={{
//         p: 1,
//         borderRadius: 3,
//         backgroundColor: "#fff",
//         border: "1px solid rgba(0,0,0,0.05)",
//       }}
//     >
//       <CardContent>
//         <Box sx={{ display: "flex", justifyContent: "space-between" }}>
//           <Typography sx={{mb:1}}>Requisition Submit</Typography>


//         </Box>

//         {/* Area Chart */}
//         <Box sx={{ width: "100%", height: 270 }}>
//           <ResponsiveContainer width="100%" height="100%">
//             <AreaChart data={areaData} margin={{ top: 10, right: 30, left: 0 }}>
//               <defs>
//                 <linearGradient id="colorReq" x1="0" y1="0" x2="0" y2="1">
//                   <stop offset="5%" stopColor="#6366F1" stopOpacity={0.8} />
//                   <stop offset="95%" stopColor="#6366F1" stopOpacity={0.08} />
//                 </linearGradient>
//                 <linearGradient id="colorPrev" x1="0" y1="0" x2="0" y2="1">
//                   <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.6} />
//                   <stop offset="95%" stopColor="#3B82F6" stopOpacity={0.06} />
//                 </linearGradient>
//                 <linearGradient id="colorTarget" x1="0" y1="0" x2="0" y2="1">
//                   <stop offset="5%" stopColor="#10B981" stopOpacity={0.4} />
//                   <stop offset="95%" stopColor="#10B981" stopOpacity={0.02} />
//                 </linearGradient>

//                    <linearGradient id="colorTarget" x1="0" y1="0" x2="0" y2="1">
//                   <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.4} />
//                   <stop offset="95%" stopColor="#F59E0B" stopOpacity={0.02} />
//                 </linearGradient>
//      <linearGradient id="colorTarget" x1="0" y1="0" x2="0" y2="1">
//                   <stop offset="5%" stopColor="#EF4444" stopOpacity={0.4} />
//                   <stop offset="95%" stopColor="#EF4444" stopOpacity={0.02} />
//                 </linearGradient>

//               </defs>

//               <CartesianGrid stroke="#f3f4f6" strokeDasharray="3 3" />
//               <XAxis
//                 dataKey="name"
//                 tick={{ fontSize: 12, fill: "#374151" }}
//                 interval={0}
//                 angle={-10}
//                 textAnchor="end"
//                 height={60}
//               />
//               <YAxis
//                 tick={{ fontSize: 12, fill: "#374151" }}
//                 domain={["dataMin - 10", "dataMax + 10"]}
//               />
//               <Tooltip
//                 contentStyle={{
//                   backgroundColor: "#F3F4F6",
//                   borderRadius: 8,
//                   fontSize: "12px",
//                 }}
//                 formatter={(value, name) => [`${value}`, name]}
//               />


//               <Area
//                 type="monotone"
//                 dataKey="requisition"
//                 name="PERA"
//                 stroke="#6366F1"
//                 strokeWidth={2}
//                 fill="url(#colorReq)"
//                 activeDot={{ r: 6 }}
//               />
//               <Area
//                 type="monotone"
//                 dataKey="previousRequisition"
//                 name="LDA"
//                 stroke="#3B82F6"
//                 strokeWidth={1.5}
//                 fill="url(#colorPrev)"
//                 opacity={0.9}
//               />
//               <Area
//                 type="monotone"
//                 dataKey="targetRequisition"
//                 name="PHA"
//                 stroke="#10B981"
//                 strokeWidth={2}
//                 fill="url(#colorTarget)"
//                 dot={false}
//                 strokeDasharray="6 4"
//               />
//                 <Area
//                 type="monotone"
//                 dataKey="targetRequisition"
//                 name="Punjab Food Authority"
//                 stroke="#F59E0B"
//                 strokeWidth={2}
//                 fill="url(#colorTarget)"
//                 dot={false}
//                 strokeDasharray="5 3"
//               />
//                 <Area
//                 type="monotone"
//                 dataKey="targetRequisition"
//                 name="Transport Authority"
//                 stroke="#EF4444"
//                 strokeWidth={2}
//                 fill="url(#colorTarget)"
//                 dot={false}
//                 strokeDasharray="3 6"
//               />
//             </AreaChart>
//           </ResponsiveContainer>
//         </Box>

//         <Box
//           sx={{
//             fontSize: "12px",
//             color: "#374151",
//             display: "flex",
//             gap: 2,
//             ml:1,
//             flexWrap: "wrap",
//             alignItems: "center",
//             mt: 2,
//           }}
//         >
//           {departments.map((dept, i) => {
//             const colors = ["#6366F1", "#3B82F6", "#10B981", "#F59E0B", "#EF4444"];
//             return (
//               <Box key={i} sx={{ display: "flex", alignItems: "center", gap: 1 }}>
//                 <span
//                   style={{
//                     width: 10,
//                     height: 10,
//                     background: colors[i % colors.length],
//                     borderRadius: "50%",
//                   }}
//                 />
//                 <strong style={{ fontSize: "12px" }}>{dept.name}</strong>
//               </Box>
//             );
//           })}
//         </Box>
//       </CardContent>
//     </Paper>
//   );
// }




import React from "react";
import { Typography, Box, Paper, CardContent } from "@mui/material";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const departments = [
  { name: "PERA", requisition: 34, date: "2 Dec" },
  { name: "Punjab Food Authority", requisition: 67, date: "3 Dec" },
  { name: "LDA", requisition: 34, date: "4 Dec" },
  { name: "PHA", requisition: 70, date: "5 Dec" },
  { name: "Transport Authority", requisition: 65, date: "6 Dec" },
];

// Map data for all lines
const areaData = departments.map((dept) => ({
  name: dept.name,
  date: dept.date,
  PERA: dept.name === "PERA" ? dept.requisition : 12,
  PFA: dept.name === "Punjab Food Authority" ? dept.requisition : 50,
  LDA: dept.name === "LDA" ? dept.requisition : 61,
  PHA: dept.name === "PHA" ? dept.requisition : 34,
  TA: dept.name === "Transport Authority" ? dept.requisition : 20,
}));

// Colors for lines
const COLORS = {
  PERA: "#6366F1",
  PFA: "#F59E0B",
  LDA: "#3B82F6",
  PHA: "#10B981",
  TA: "#EF4444",
};

export default function DepartmentPerformance() {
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
      <CardContent>
        <Typography sx={{ mb: 1 }}>Requisition Submit</Typography>

        <Box sx={{ width: "100%", height: 270 }}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={areaData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              {/* Gradients */}
              <defs>
                <linearGradient id="gradPERA" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={COLORS.PERA} stopOpacity={0.8} />
                  <stop offset="95%" stopColor={COLORS.PERA} stopOpacity={0.08} />
                </linearGradient>
                <linearGradient id="gradPFA" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={COLORS.PFA} stopOpacity={0.6} />
                  <stop offset="95%" stopColor={COLORS.PFA} stopOpacity={0.06} />
                </linearGradient>
                <linearGradient id="gradLDA" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={COLORS.LDA} stopOpacity={0.6} />
                  <stop offset="95%" stopColor={COLORS.LDA} stopOpacity={0.06} />
                </linearGradient>
                <linearGradient id="gradPHA" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={COLORS.PHA} stopOpacity={0.4} />
                  <stop offset="95%" stopColor={COLORS.PHA} stopOpacity={0.02} />
                </linearGradient>
                <linearGradient id="gradTA" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={COLORS.TA} stopOpacity={0.4} />
                  <stop offset="95%" stopColor={COLORS.TA} stopOpacity={0.02} />
                </linearGradient>
              </defs>

              <CartesianGrid stroke="#f3f4f6" strokeDasharray="3 3" />
              <XAxis
                dataKey="date"
                tick={{ fontSize: 12, fill: "#374151" }}
                interval={0}
                angle={-10}
                textAnchor="end"
                height={60}
              />
              <YAxis
                tick={{ fontSize: 12, fill: "#374151" }}
                domain={["dataMin - 10", "dataMax + 10"]}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#F3F4F6",
                  borderRadius: 8,
                  fontSize: "12px",
                }}
              />

              {/* Area Lines */}
              <Area type="monotone" dataKey="PERA" stroke={COLORS.PERA} fill="url(#gradPERA)" strokeWidth={2} activeDot={{ r: 6 }} />
              <Area type="monotone" dataKey="PFA" stroke={COLORS.PFA} fill="url(#gradPFA)" strokeWidth={2} activeDot={{ r: 6 }} />
              <Area type="monotone" dataKey="LDA" stroke={COLORS.LDA} fill="url(#gradLDA)" strokeWidth={2} activeDot={{ r: 6 }} />
              <Area type="monotone" dataKey="PHA" stroke={COLORS.PHA} fill="url(#gradPHA)" strokeWidth={2} activeDot={{ r: 6 }} />
              <Area type="monotone" dataKey="TA" stroke={COLORS.TA} fill="url(#gradTA)" strokeWidth={2} activeDot={{ r: 6 }} />
            </AreaChart>
          </ResponsiveContainer>
        </Box>

        {/* Legend */}
        <Box
          sx={{
            fontSize: "12px",
            color: "#374151",
            display: "flex",
            gap: 2,
            ml: 1,
            flexWrap: "wrap",
            alignItems: "center",
            mt: 2,
          }}
        >
          {Object.keys(COLORS).map((key, i) => (
            <Box key={i} sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <span
                style={{
                  width: 10,
                  height: 10,
                  background: COLORS[key],
                  borderRadius: "50%",
                }}
              />
              <strong style={{ fontSize: "12px" }}>
                {key === "PFA" ? "Punjab Food Authority" : key === "TA" ? "Transport Authority" : key}
              </strong>
            </Box>
          ))}
        </Box>
      </CardContent>
    </Paper>
  );
}
