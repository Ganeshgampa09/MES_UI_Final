

// import { DashboardLayout } from "@/components/layout";
// import {
//   KPICard,
//   ProcessPipeline,
//   WastageTrendChart,
//   AlertsPanel,
//   DeviationChart,
//   YieldByProductChart,
//   PlannedVsActualChart,
//   DurationEfficiencyChart,
// } from "@/components/dashboard";
// import { useNavigate } from "react-router-dom";
// import {
//   getDefaultKPIData,
//   getPipelineStatus,
//   getWastageTrend,
//   getActiveAlerts,
//   getDeviationDistribution,
//   getYieldByProduct,
//   getPlannedVsActual,
//   getDurationEfficiency,
// } from "@/data/mockData";
// import { Activity, TrendingUp, AlertTriangle, Clock, CheckCircle, Gauge } from "lucide-react";
// import { useState, useEffect } from "react";
// import { Button } from "@/components/ui/button";

// export default function Dashboard() {
//   const pipelineStatus = getPipelineStatus();
//   const wastageTrend = getWastageTrend();
//   const activeAlerts = getActiveAlerts();
//   const deviationDistribution = getDeviationDistribution();
//   const yieldByProduct = getYieldByProduct();
//   const plannedVsActual = getPlannedVsActual();
//   const durationEfficiency = getDurationEfficiency();
//   const [kpiData, setKpiData] = useState(getDefaultKPIData());

//   const navigate = useNavigate();

//   useEffect(() => {
//     const fetchKPI = async () => {
//       try {
//         const res = await fetch(
//           "https://jidnt0s7nl.execute-api.ap-south-1.amazonaws.com/dashboard_summary"
//         );
//         const data = await res.json();

//         setKpiData((prev) => ({
//           ...prev,
//           totalBatchesToday: data.batches_processed_today,
//           averageYield: Number(data.average_yield_percent.toFixed(2)),
//           activeDeviations: data.active_deviations,
//           qualityRate: Number(data.quality_rate_percent.toFixed(1)),
//           scheduleAdherence: Number(data.material_utilization_percent.toFixed(1)),
//         }));
//       } catch (err) {
//         console.error("KPI fetch failed:", err);
//       }
//     };

//     fetchKPI();
//     const interval = setInterval(fetchKPI, 60 * 60 * 1000);
//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <DashboardLayout>
//       <div className="space-y-6">
//         {/* Page Header */}
//         <div className="flex items-center justify-between">
//           <div>
//             <h1 className="text-2xl font-bold tracking-tight text-foreground">Dashboard</h1>
//             <p className="text-sm text-muted-foreground">
//               Real-time overview of your manufacturing operations
//             </p>
//           </div>
//           <Button variant="outline" onClick={() => navigate("/schedule-batches")}>
//             Scheduled batches
//           </Button>
//         </div>

//         {/* KPI Cards */}
//         <div className=" h-40 flex w-120 gap-4 ">
//           <KPICard title="Batches Processed Today" value={kpiData.totalBatchesToday} icon={Activity} status="success" />
//           <KPICard title="Average Yield" value={kpiData.averageYield} unit="%" trend={kpiData.yieldTrend} trendLabel="vs yesterday" icon={TrendingUp} status={kpiData.averageYield > 98 ? "success" : "warning"} />
//           <KPICard title="Active Deviations" value={kpiData.activeDeviations} trend={kpiData.deviationTrend} trendLabel="vs yesterday" icon={AlertTriangle} status={kpiData.activeDeviations > 10 ? "critical" : "warning"} />
//           <KPICard title="Quality Rate (GOOD)" value={kpiData.qualityRate} unit="%" trend={kpiData.qualityTrend} trendLabel="vs last week" icon={CheckCircle} status={kpiData.qualityRate > 50 ? "success" : "warning"} />
//           <KPICard title="Material Utilization" value={kpiData.scheduleAdherence} unit="%" trend={kpiData.scheduleTrend} trendLabel="vs last week" icon={Gauge} status="success" />
//           {/* <KPICard title="Schedule Adherence" value="94.2" unit="%" trend={1.2} trendLabel="vs last week" icon={Clock} status="success" /> */}
//         </div>

//         {/* Process Pipeline */}
//         <ProcessPipeline stages={pipelineStatus} />

//         {/* Charts Row 1 */}
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//           <WastageTrendChart data={wastageTrend} />
//           <AlertsPanel alerts={activeAlerts} />
//         </div>

//         {/* Charts Row 2 */}
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//           <YieldByProductChart data={yieldByProduct} />
//           <PlannedVsActualChart data={plannedVsActual} />
//         </div>

//         {/* Charts Row 3 */}
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//           <DeviationChart data={deviationDistribution} />
//           <DurationEfficiencyChart data={durationEfficiency} />
//         </div>
//       </div>
//     </DashboardLayout>
//   );
// }






import { DashboardLayout } from "@/components/layout";
import {
  KPICard,
  ProcessPipeline,
  WastageTrendChart,
  AlertsPanel,
  DeviationChart,
  YieldByProductChart,
  PlannedVsActualChart,
  DurationEfficiencyChart,
} from "@/components/dashboard";
import { useNavigate } from "react-router-dom";
import {
  getDefaultKPIData,
  getPipelineStatus,
  getWastageTrend,
  getActiveAlerts,
  getDeviationDistribution,
  getYieldByProduct,
  getPlannedVsActual,
  getDurationEfficiency,
} from "@/data/mockData";
import { Activity, TrendingUp, AlertTriangle, Clock, CheckCircle, Gauge } from "lucide-react";
import { useState, useEffect, useMemo } from "react";
import { Button } from "@/components/ui/button";

export default function Dashboard() {
  const pipelineStatus = getPipelineStatus();
  const [kpiData, setKpiData] = useState(getDefaultKPIData());
  const [selectedBatch, setSelectedBatch] = useState<string>("");
  const [selectedProduct, setSelectedProduct] = useState<string>("");

  const navigate = useNavigate();

  // Recompute all chart data based on selection
  const wastageTrend = useMemo(() => getWastageTrend(selectedBatch || undefined, selectedProduct || undefined), [selectedBatch, selectedProduct]);
  const activeAlerts = useMemo(() => getActiveAlerts(selectedBatch || undefined, selectedProduct || undefined), [selectedBatch, selectedProduct]);
  const yieldByProduct = useMemo(() => getYieldByProduct(selectedBatch || undefined, selectedProduct || undefined), [selectedBatch, selectedProduct]);
  const plannedVsActual = useMemo(() => getPlannedVsActual(selectedBatch || undefined, selectedProduct || undefined), [selectedBatch, selectedProduct]);
  const durationEfficiency = useMemo(() => getDurationEfficiency(selectedBatch || undefined, selectedProduct || undefined), [selectedBatch, selectedProduct]);
  const deviationDistribution = useMemo(() => getDeviationDistribution(undefined, selectedBatch || undefined, selectedProduct || undefined), [selectedBatch, selectedProduct]);

  useEffect(() => {
    const fetchKPI = async () => {
      try {
        const res = await fetch(
          "https://jidnt0s7nl.execute-api.ap-south-1.amazonaws.com/dashboard_summary"
        );
        const data = await res.json();

        setKpiData((prev) => ({
          ...prev,
          totalBatchesToday: data.batches_processed_today,
          averageYield: Number(data.average_yield_percent.toFixed(2)),
          activeDeviations: data.active_deviations,
          qualityRate: Number(data.quality_rate_percent.toFixed(1)),
          scheduleAdherence: Number(data.material_utilization_percent.toFixed(1)),
        }));
      } catch (err) {
        console.error("KPI fetch failed:", err);
      }
    };

    fetchKPI();
    const interval = setInterval(fetchKPI, 60 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  const filterLabel = selectedBatch
    ? `Batch ${selectedBatch}${selectedProduct ? ` — ${selectedProduct}` : ""}`
    : "";

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground">Dashboard</h1>
            <p className="text-sm text-muted-foreground">
              {filterLabel
                ? `Showing data for ${filterLabel}`
                : "Real-time overview of your manufacturing operations"}
            </p>
          </div>
          {/* <Button variant="outline" onClick={() => navigate("/UploadDataset#batches")}>
            Scheduled batches
          </Button> */}
        </div>

        {/* KPI Cards */}
        <div className="h-40 flex w-120 gap-4">
          <KPICard title="Batches Processed Today" value={kpiData.totalBatchesToday} icon={Activity} status="success" />
          <KPICard title="Average Yield" value={kpiData.averageYield} unit="%" trend={kpiData.yieldTrend} trendLabel="vs yesterday" icon={TrendingUp} status={kpiData.averageYield > 98 ? "success" : "warning"} />
          <KPICard title="Active Deviations" value={kpiData.activeDeviations} trend={kpiData.deviationTrend} trendLabel="vs yesterday" icon={AlertTriangle} status={kpiData.activeDeviations > 10 ? "critical" : "warning"} />
          <KPICard title="Quality Rate (GOOD)" value={kpiData.qualityRate} unit="%" trend={kpiData.qualityTrend} trendLabel="vs last week" icon={CheckCircle} status={kpiData.qualityRate > 50 ? "success" : "warning"} />
          <KPICard title="Material Utilization" value={kpiData.scheduleAdherence} unit="%" trend={kpiData.scheduleTrend} trendLabel="vs last week" icon={Gauge} status="success" />
          {/* <KPICard title="Schedule Adherence" value="94.2" unit="%" trend={1.2} trendLabel="vs last week" icon={Clock} status="success" /> */}
        </div>

        {/* Process Pipeline */}
        <ProcessPipeline
          stages={pipelineStatus}
          selectedBatch={selectedBatch}
          selectedProduct={selectedProduct}
          onBatchChange={setSelectedBatch}
          onProductChange={setSelectedProduct}
        />

        {/* Charts Row 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <WastageTrendChart data={wastageTrend} />
          <AlertsPanel alerts={activeAlerts} />
        </div>

        {/* Charts Row 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <YieldByProductChart data={yieldByProduct} />
          <PlannedVsActualChart data={plannedVsActual} />
        </div>

        {/* Charts Row 3 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <DeviationChart data={deviationDistribution} />
          <DurationEfficiencyChart data={durationEfficiency} />
        </div>
      </div>
    </DashboardLayout>
  );
}
