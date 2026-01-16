import React from "react";
import { Typography, Paper, Box, Divider } from "@mui/material";

// ✅ Import your custom icons
import carIcon from "../../../../../assets/icons/car.png";
import itIcon from "../../../../../assets/icons/it.png";
import uniformIcon from "../../../../../assets/icons/uniform.png";
import furnitureIcon from "../../../../../assets/icons/furniture.png";
import pistolIcon from "../../../../../assets/icons/pistol.png";
import motorbikeIcon from "../../../../../assets/icons/motorbike.png";
import protections from "../../../../../assets/icons/protections.png";

const IconWrapper = ({ src, alt, size = 28, bg = "rgba(37,99,235,0.08)" }) => (
  <Box
    aria-hidden="true"
    sx={{
      width: 56,
      height: 56,
      borderRadius: "50%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: bg,
      mb: 1,
      flexShrink: 0,
    }}
  >
    <img src={src} alt={alt} width={size} height={size} />
  </Box>
);

export default function InventoryFixedCards() {
  const items = [
    {
      category: "Vehicles",
      icon: carIcon,
      label: "Vehicles",
      sub: [
        { name: "Single Cabin", val: 1 },
        { name: "Double Cabin GRS", val: 2 },
        { name: "Toyota Yaris", val: 3 },
      ],
    },
    {
      category: "Motor Bikes",
      icon: motorbikeIcon,
      label: "Motor Bikes",
      sub: [
        { name: "125 cc", val: 2 },
        { name: "100 cc", val: 3 },
        { name: "e-Bike", val: 1 },
      ],
    },
    {
      category: "Weapons",
      icon: pistolIcon,
      label: "Guns",
      sub: [
        { name: "Pistol", val: 4 },
        { name: "Pepper Gun", val: 5 },
        { name: "Bullets", val: 1 },
      ],
    },
    {
      category: "Furniture",
      icon: furnitureIcon,
      label: "Furniture",
      sub: [
        { name: "Reception Desk", val: 3 },
        { name: "Waiting Chairs", val: 6 },
        { name: "Work-Stations", val: 3 },
      ],
    },
    {
      category: "Uniform",
      icon: uniformIcon,
      label: "Uniform Accessories",
      sub: [
        { name: "Uniform", val: 2 },
        { name: "DMS Shoes", val: 5 },
        { name: "PERA Badge", val: 5 },
      ],
    },
    {
      category: "IT Equipment",
      icon: itIcon,
      label: "IT Equipment",
      sub: [
        { name: "Laptop", val: 4 },
        { name: "Tablet", val: 2 },
        { name: "Mobile Phone", val: 1 },
      ],
    },
    {
      category: "Protective",
      icon: protections, // ⚠️ You don’t have a protective icon yet, placeholder used
      label: "Protective Gear",
      sub: [
        { name: "Motorcycle Helmet", val: 1 },
        { name: "Baton", val: 2 },
        { name: "Riot Helmet", val: 1 },
      ],
    },
  ];

  // compute totals dynamically
  const itemsWithTotals = items.map(item => ({
    ...item,
    value: item.sub.reduce((sum, s) => sum + s.val, 0),
  }));

  const firstRow = itemsWithTotals.slice(0, 4);
  const secondRow = itemsWithTotals.slice(4);

  const renderCard = (item, i) => (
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

    {/* // <Paper 
      key={i}
      elevation={1}
      sx={{
        p: 2.1,
        borderRadius: 2,
        backgroundColor: "#FFFFFF",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        overflow: "hidden",
      }}
    >
    */}
      <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", width: "100%" }}>
        <IconWrapper src={item.icon} alt={item.label} />
        <Typography
          variant="subtitle2"
          sx={{ fontWeight: 700, fontSize: "13px", color: "#111827", mt: 0.5 }}
          noWrap
          title={item.label}
        >
          {item.label}: {item.value}
        </Typography>
      </Box>

      <Divider sx={{ width: "90%", my: 0.5 }} />

      <Box sx={{ width: "100%", px: 0.5 }}>
        {item.sub.map((s, j) => (
          <Box
            key={j}
            sx={{
              display: "flex",
              justifyContent: "space-between",
              py: 0.3,
            }}
          >
            <Typography variant="caption" sx={{ color: "#6B7280", fontSize: 10 }}>
              {s.name}
            </Typography>
            <Typography variant="caption" sx={{ fontWeight: 600, fontSize: 10 }}>
              {s.val}
            </Typography>
          </Box>
        ))}
      </Box>
    </Paper>
  );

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
      <Typography sx={{ mb: 1.2 }}>Inventory & Assets</Typography>

      {/* First Row: 4 Cards */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "repeat(2, 1fr)",
            sm: "repeat(2, 1fr)",
            md: "repeat(4, 1fr)",
          },
          gap: 1,
          mb: 1,
        }}
      >
        {firstRow.map(renderCard)}
      </Box>

      {/* Second Row: 3 Cards */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "repeat(1, 1fr)",
            sm: "repeat(2, 1fr)",
            md: "repeat(3, 1fr)",
          },
          gap: 1,
        }}
      >
        {secondRow.map(renderCard)}
      </Box>
    </Paper>
  );
}
