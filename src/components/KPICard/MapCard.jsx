import React, { useState, useRef } from "react";
import { MapContainer, TileLayer, GeoJSON, Marker } from "react-leaflet";
import L from "leaflet";
import punjabGeoJson from "../../assets/geojson/punjab_districts.json";
import "leaflet/dist/leaflet.css";
import { Typography } from "@mui/material";
import { stations } from "../../mocks/stations";
import "./KPICard.css"
// Custom marker icon (circle)
const stationIcon = L.divIcon({
  html: `<div style="
    background-color:#1f8f6e;
    width:20px;
    height:20px;
    border-radius:50%;
    border:2px solid white;">
  </div>`,
  className: "",
  iconSize: [20, 20],
  iconAnchor: [10, 10],
});

export default function MapCard({ onDistrictClick }) {
  const [hoverStation, setHoverStation] = useState(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const mapRef = useRef();

  const onEachDistrict = (district, layer) => {
    layer.bindTooltip(district.properties.name);
    layer.on({
      click: () => onDistrictClick && onDistrictClick(district.properties.name),
    });
  };

  const handleMouseMove = (e) => {
    if (!mapRef.current) return;
    const mapContainer = mapRef.current.getContainer();
    const rect = mapContainer.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div className="relative bg-white shadow-md rounded-lg p-4 h-full flex flex-col z-0">


      <Typography

        sx={{ color: "#4a5971", mb: 2, fontWeight: 700 }}
      >
        Punjab Districts Map
      </Typography>
      <div className="flex-1 rounded-lg relative">
        <MapContainer
          ref={mapRef}
          center={[31.5, 72.7]}
          zoom={8}
          scrollWheelZoom={true}
          style={{ width: "100%", height: "100%" }}
          whenCreated={(map) => mapRef.current = map}
          onMouseMove={handleMouseMove}
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution="&copy; OpenStreetMap contributors"
          />

          <GeoJSON data={punjabGeoJson} onEachFeature={onEachDistrict} />

          {stations.map((station, idx) => (
            <Marker
              key={idx}
              position={[station.lat, station.lng]}
              icon={stationIcon}
              eventHandlers={{
                mouseover: () => setHoverStation(station),
                mouseout: () => setHoverStation(null),
              }}
            />
          ))}
        </MapContainer>

        {hoverStation && (
          <div
            style={{
              position: "absolute",
              top: Math.min(mousePos.y + 15, window.innerHeight - 330),
              left: Math.min(mousePos.x + 15, window.innerWidth - 260),
              width: "400px",
              // maxHeight: "440px",
              background: "rgba(255, 255, 255, 0.95)",
              backdropFilter: "blur(8px)",
              borderRadius: "16px",
              padding: "16px",
              boxShadow: "0 8px 25px rgba(0,0,0,0.25)",
              zIndex: 1000,
              fontSize: "13px",
              overflowY: "auto",
              pointerEvents: "none",
              animation: "fadeIn 0.25s ease-in-out",
              border: "1px solid #e5e7eb",
            }}
            className="hover-box"
          >
            <div className="mb-3 pb-2 border-b border-gray-200">
              <h2 className="text-base font-bold text-gray-800 leading-tight">
                Enforcement — {hoverStation.name} Station
              </h2>
            </div>


            {/* Stats Grid - 2 Cards per Row */}
            <div className="grid grid-cols-2 gap-3">

              {/* EO / IO */}
              <div className="bg-gray-50 rounded-xl p-3 shadow-sm border border-blue-100 hover:shadow-md transition">


                <div className="flex justify-between text-sm">
                  <h4 className="text-xs font-semibold text-gray-700">EO</h4>
                  <span className="font-bold text-blue-600">{hoverStation.totalEO}</span>
                </div>

                <div className="flex justify-between text-sm">
                  <h4 className="text-xs font-semibold text-gray-700">IO</h4>
                  <span className="font-bold text-indigo-600">{hoverStation.totalIO}</span>
                </div>

                <div className="mt-2 h-2 w-full bg-gray-200 rounded-full">
                  <div
                    className="h-full bg-blue-500 rounded-full"
                    style={{
                      width: `${(hoverStation.totalEO /
                        (hoverStation.totalEO + hoverStation.totalIO)) *
                        100
                        }%`,
                    }}
                  />
                </div>
              </div>

              {/* Requisitions / Strength */}
              <div className="bg-gray-50 rounded-xl p-3 shadow-sm border border-green-100 hover:shadow-md transition">


                <div className="flex justify-between text-sm">
                  <h4 className="text-xs font-semibold text-gray-700">Requisitions</h4>
                  <span className="font-bold text-green-600">
                    {hoverStation.forceRequisitions}
                  </span>
                </div>

                <div className="flex justify-between text-sm">
                  <h4 className="text-xs font-semibold text-gray-700">Strength</h4>
                  <span className="font-bold text-emerald-600">
                    {hoverStation.totalStrength}
                  </span>
                </div>

                <div className="mt-2 h-2 w-full bg-gray-200 rounded-full">
                  <div
                    className="h-full bg-green-500 rounded-full"
                    style={{
                      width: `${hoverStation.totalStrength}%`,
                    }}
                  />
                </div>
              </div>

              {/* Vehicles */}
              <div className="bg-gray-50 rounded-xl p-3 shadow-sm border border-orange-100 hover:shadow-md transition flex flex-col">
                <div className="flex justify-between text-sm mb-2">
                  <h4 className="text-xs font-semibold text-gray-700">Vehicles</h4>
                  <span className="font-bold text-orange-600">{hoverStation.totalVehicles}</span>
                </div>

                <div className="mt-1 h-2 w-full bg-gray-200 rounded-full">
                  <div
                    className="h-full bg-orange-500 rounded-full"
                    style={{
                      width: `${(hoverStation.totalVehicles /
                        (hoverStation.totalVehicles + hoverStation.totalHR)) * 100}%`,
                    }}
                  />
                </div>

                {/* Sub-category list */}
                <div className="mt-3 space-y-1 text-xs text-gray-600 pr-1">
                  {[
                    "Single Cabin",
                    "Double Cabin / GRS",
                    "Toyota Yaris 1.5",
                    "Toyota Yaris 1.3",
                    "Toyota Altis 1.6",
                    "Kia Sorento",
                    "Toyota Hi-Ace",
                  ].map((vehicle, idx) => (
                    <div key={idx} className="flex justify-between">
                      <span>{vehicle}</span>
                      {/* Optional: show count if available */}
                      {/* <span className="font-semibold text-orange-500">{hoverStation.vehicleCounts?.[vehicle] || "-"}</span> */}
                    </div>
                  ))}
                </div>
              </div>


              {/* Inventory */}
              <div className="bg-gray-50 rounded-xl p-3 shadow-sm border border-purple-100 hover:shadow-md transition space-y-3">
                {/* Inventory */}
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <h4 className="text-xs font-semibold text-gray-700">Inventory</h4>
                    <span className="font-bold text-purple-600">{hoverStation.totalInventory}</span>
                  </div>
                  <div className="h-2 w-full bg-gray-200 rounded-full">
                    <div
                      className="h-full bg-purple-500 rounded-full"
                      style={{ width: `${hoverStation.totalInventory}%` }}
                    />
                  </div>
                </div>

                {/* FIR */}
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <h4 className="text-xs font-semibold text-gray-700">FIR</h4>
                    <span className="font-bold text-red-600">{hoverStation.totalFIR}</span>
                  </div>
                  <div className="h-2 w-full bg-gray-200 rounded-full">
                    <div
                      className="h-full bg-red-500 rounded-full"
                      style={{ width: `${hoverStation.totalFIR}%` }}
                    />
                  </div>
                </div>

                {/* Fuel Consumption */}
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <h4 className="text-xs font-semibold text-gray-700">Fuel Consumption</h4>
                    <span className="font-bold text-teal-600">{hoverStation.totalFinancial}</span>
                  </div>
                  <div className="h-2 w-full bg-gray-200 rounded-full">
                    <div
                      className="h-full bg-teal-500 rounded-full"
                      style={{ width: `${hoverStation.totalFinancial}%` }}
                    />
                  </div>
                </div>

                {/* Challan */}
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <h4 className="text-xs font-semibold text-gray-700">Challan</h4>
                    <span className="font-bold text-pink-600">{hoverStation.chalan}</span>
                  </div>
                  <div className="h-2 w-full bg-gray-200 rounded-full">
                    <div
                      className="h-full bg-pink-500 rounded-full"
                      style={{ width: `${hoverStation.chalan}%` }}
                    />
                  </div>
                </div>
              </div>







            </div>


          </div>
        )}



      </div>
    </div>
  );
}
