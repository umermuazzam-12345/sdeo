
import React, { useState, useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import KPICard from '../../../../../components/KPICard/KPICard';
import DualLineChart from '../../../../../components/charts/DualLineChart';
import FunnelChart from '../../../../../components/charts/FunnelChart';
import DonutChart from '../../../../../components/charts/DonutChart';
import TopStationsTable from '../../../../../components/Tables/TopStationsTable';
import AlertsList from '../../../../../components/Alert/AlertsList';
import MapCard from '../../../../../components/KPICard/MapCard';
import SalesOverTime from '../../../../../components/charts/SalesOverTime';
import SalesVsRefunds from '../../../../../components/charts/SalesVsRefunds';
import {
  lineSeries,
  funnelStages,
  attendance,
  topStations,
  alerts,
} from '../../../../../mocks/dashboardData';
import { Box, Typography, Card } from "@mui/material"
import FieldStaffDevelopmenet from '../../FieldStaffDevelopmenet/FieldStaffDevelopmenet';
import FieldStaffDeploymentCard from '../../FieldStaffDevelopmenet/FieldStaffDeploymentCard';
import InventoryAssetsCard from '../ESInoventory/InventoryAssetsCard';
import ChartCard from '../../../../../components/charts/ChartCard';
import BeautifulLineChart from '../../../../../components/charts/BeautifulLineChart';
import BeautifulBarChart from '../../../../../components/charts/BeautifulBarChart';
import BeautifulDonutChart from '../../../../../components/charts/BeautifulDonutChart';
import HRMISChart from '../../HRMS/HRMISChart.JSX';
import FinanceChart from '../../Financel/FinanceChart';
import ActivityChart from '../../ActivityManagment/ActivityChart';
import LegalChart from '../../Financel/LegalChart';
import Loader from '../../../../../components/loader/Loader';
import ChallanChart from '../../ActivityManagment/ChallanFir';
import FIRChart from '../../ActivityManagment/FirChart';
import ChallanFir from '../../ActivityManagment/ChallanFir';
import { PriceCommmunity } from '../../PriceCommmunity/PriceCommmunity';
import AntiEnchroachment from '../../AntiEnchroachment/AntiEnchroachment';
import Evication from '../../Evication/Evication';
import ChallanAmount from '../../challanFir/challanAmount';
import EnforcementInspection from '../../enforcementInspection/enforcementInspection';
const kpisData = [
  { id: 1, label: "Home", value: '', type: "FR", url: "force_requisitions" },
  { id: 2, label: "Force Requisition", value: 373, type: "stations", url: "stations" },
  { id: 3, label: "Human Resource", value: 2, type: "hr", url: "hr" },
  { id: 4, label: "FIR", value: 20, type: "fir", url: "fir" },
  { id: 5, label: "Inventory", type: "ims", url: "inventory" },
  { id: 6, label: "Financial", value: "4 M", type: "TF", url: "financial" },
  { id: 7, label: "Vehicles", value: 8, type: "tv", url: "vehicles" },
  { id: 8, label: "Tenders", value: 8, type: "TT", url: "tenders" },
];
export default function ExecutiveDashboard() {
  const [selectedId, setSelectedId] = useState(kpisData[0]?.id);
  const navigate = useNavigate();
  const [loader, setLoader] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => setLoader(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  if (loader) return <Loader />;
  return (
    <div className="space-y-6 bg-[#F9FAFB]">
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
        {kpisData.map(k => (
          <KPICard
            key={k.id}
            label={k.label}
            value={k.value}
            type={k.type}
            isSelected={selectedId === k.id}
            onClick={() => {
              setSelectedId(k.id);
              navigate(`/dashboard/${k.url}`);
            }}
          />
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        <div className="md:col-span-6">
          <ActivityChart />

        </div>
        <div className="md:col-span-6">
          <InventoryAssetsCard />
        </div>
      </div>


      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        <div className="md:col-span-6">
          <ChallanAmount />

        </div>
        <div className="md:col-span-6">
          <EnforcementInspection />
        </div>
      </div>




      <div className="grid grid-cols-1 md:grid-cols-6 gap-4 mt-6">
        <div className="col-span-1 md:col-span-3">
          <FieldStaffDeploymentCard />
        </div>
        <div className="col-span-1 md:col-span-3">
          <ChallanFir />
        </div>

      </div>


      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        <div className="md:col-span-12 h-[400px]">
          <MapCard />
        </div>
      </div>


      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        <div className="md:col-span-6">
          <HRMISChart />
        </div>
        <div className="md:col-span-6">
          <SalesOverTime />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        <div className="md:col-span-6">
          <TopStationsTable data={topStations} />
        </div>
        <div className="md:col-span-6">
          <Evication />
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        <div className="md:col-span-6">
          <PriceCommmunity />
        </div>
        <div className="md:col-span-6">
          <AntiEnchroachment />

        </div>
      </div>


      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mt-4">
        <div className="md:col-span-6">
          <FinanceChart />
        </div>
        <div className="md:col-span-6 bg-white rounded-xl shadow p-4">
          <AlertsList items={alerts} />
        </div>
      </div>

    </div>

  );
}
