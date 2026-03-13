// import { Toaster } from "@/components/ui/toaster";
// import { Toaster as Sonner } from "@/components/ui/sonner";
// import { TooltipProvider } from "@/components/ui/tooltip";
// import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
// import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
// import LandingPage from "./pages/LandingPage";
// import Dashboard from "./pages/Dashboard";
// import BatchMonitoring from "./pages/BatchMonitoring";
// import ProcessAnalytics from "./pages/ProcessAnalytics";
// import AnomalyAlerts from "./pages/AnomalyAlerts";
// import Forecasting from "./pages/Forecasting";
// import Recommendations from "./pages/Recommendations";
// import Reports from "./pages/Reports";
// import Settings from "./pages/Settings";
// import NotFound from "./pages/NotFound";
// import Login from "./pages/Login";

// const queryClient = new QueryClient();

// const App = () => (
//   <QueryClientProvider client={queryClient}>
//     <TooltipProvider>
//       <Toaster />
//       <Sonner />
//       <BrowserRouter>
//         <Routes>
//           <Route path="/" element={<LandingPage />} />
//           <Route path="/dashboard" element={<Dashboard />} />
//           <Route path="/batches" element={<BatchMonitoring />} />
//           <Route path="/analytics" element={<ProcessAnalytics />} />
//           <Route path="/alerts" element={<AnomalyAlerts />} />
//           <Route path="/forecasting" element={<Forecasting />} />
//           <Route path="/recommendations" element={<Recommendations />} />
//           <Route path="/reports" element={<Reports />} />
//           <Route path="/settings" element={<Settings />} />
//           <Route path="/Login" element={<Login/>} />
//           {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
//           <Route path="*" element={<NotFound />} />
//         </Routes>
//       </BrowserRouter>
//     </TooltipProvider>
//   </QueryClientProvider>
// );

// export default App;






import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import Dashboard from "./pages/Dashboard";
import BatchMonitoring from "./pages/All Batches";
import BatchDetails from "./pages/BatchDetails";
import ProcessAnalytics from "./pages/ProcessAnalytics";
import AnomalyAlerts from "./pages/AnomalyAlerts";
import Forecasting from "./pages/Forecasting";
import Recommendations from "./pages/Recommendations";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";
import Login from "./pages/Login";
import UploadDataset from "./pages/Uploaddataset";
import ProcessedBatches from "./pages/All Batches";
import PreviousSchedules from "./pages/PreviousSchedules";
import ProcessBatchView from "./pages/ProcessBatchView";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/All Batches" element={<ProcessedBatches/>} />
          {/* Batch detail view — navigated to from BatchMonitoring when clicking "view Good" or "view Deviation" */}
          <Route path="/batches/:batchId" element={<BatchDetails />} />
          <Route path="/analytics" element={<ProcessAnalytics />} />
          <Route path="/alerts" element={<AnomalyAlerts />} />
          <Route path="/forecasting" element={<Forecasting />} />
          <Route path="/recommendations" element={<Recommendations />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/Login" element={<Login />} />
          <Route path="/UploadDataset" element={<UploadDataset/>} />
          <Route path="/ProcessBatchView" element={<ProcessBatchView/>} />
          <Route path="/previous-schedules" element={<PreviousSchedules />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;