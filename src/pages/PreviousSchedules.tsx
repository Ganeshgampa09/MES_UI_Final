// import { useState, useMemo } from "react";
// import { useNavigate, useLocation } from "react-router-dom";
// import { DashboardLayout } from "@/components/layout";
// import { Card, CardContent } from "@/components/ui/card";
// import { Badge } from "@/components/ui/badge";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import {
//   Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
// } from "@/components/ui/table";
// import {
//   Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
// } from "@/components/ui/select";
// import {
//   Dialog, DialogContent, DialogHeader, DialogTitle,
// } from "@/components/ui/dialog";
// import {
//   Popover, PopoverContent, PopoverTrigger,
// } from "@/components/ui/popover";
// import { Calendar } from "@/components/ui/calendar";
// import {
//   ArrowLeft, Search, CalendarIcon, Eye, FlaskConical,
//   TrendingUp, Clock, Thermometer, Droplets,
//   CheckCircle, AlertTriangle, BarChart3, XCircle,
// } from "lucide-react";
// import { cn } from "@/lib/utils";
// import { format, isBefore, isAfter, startOfDay, subDays, subMonths } from "date-fns";

// // ─────────────────────────────────────────────────
// // TYPES
// // ─────────────────────────────────────────────────
// interface DeviationParam {
//   parameter: string;
//   deviation_percent: number;
// }

// interface StepMetrics {
//   stepName: string;
//   actualOutput: number;
//   plannedOutput: number;
//   yield: number;
//   actualDuration: number;
//   plannedDuration: number;
//   temperature: number;
//   humidity: number;
//   deviationStatus: "DEVIATED" | "NO_DEVIATION";
//   deviationCount: number;
//   deviations: DeviationParam[];
// }

// interface ScheduleRecord {
//   batchId: string;
//   product: string;
//   scheduledDate: Date;
//   status: "Completed" | "Deviated";
//   overallYield: number;
//   totalDuration: number;
//   steps: StepMetrics[];
// }

// // Source batch step shape from BatchDetails
// interface SourceStep {
//   stepName: string;
//   actualOutputQty: number;
//   plannedOutputQty: number;
//   yieldPercentage: number;
//   actualDurationMinutes: number;
//   plannedDurationMinutes: number;
//   temperature: number;
//   humidity: number;
//   deviationStatus: "DEVIATED" | "NO_DEVIATION";
//   deviations: DeviationParam[];
// }

// // ─────────────────────────────────────────────────
// // MOCK DATA
// // ─────────────────────────────────────────────────
// const DEFAULT_PRODUCT_NAME = "Vitamin C 100mg";
// const STEP_NAMES = ["Granulation", "Compression", "Coating", "Mixing", "Blending"];

// function generateScheduleRecords(sourceBatchId?: string, sourceProduct?: string, sourceSteps?: SourceStep[]): ScheduleRecord[] {
//   const records: ScheduleRecord[] = [];
//   let batchCounter = 4001;
//   const productName = sourceProduct || DEFAULT_PRODUCT_NAME;

//   // If we have source batch data, insert it as the first record with real deviation info
//   if (sourceBatchId && sourceSteps) {
//     const hasDeviation = sourceSteps.some((s) => s.deviationStatus === "DEVIATED");
//     const steps: StepMetrics[] = sourceSteps.map((s) => ({
//       stepName: s.stepName,
//       actualOutput: +s.actualOutputQty.toFixed(1),
//       plannedOutput: +s.plannedOutputQty.toFixed(1),
//       yield: +s.yieldPercentage.toFixed(2),
//       actualDuration: Math.round(s.actualDurationMinutes),
//       plannedDuration: Math.round(s.plannedDurationMinutes),
//       temperature: +s.temperature.toFixed(1),
//       humidity: s.humidity,
//       deviationStatus: s.deviationStatus,
//       deviationCount: s.deviations.length,
//       deviations: s.deviations,
//     }));
//     const overallYield = +(steps.reduce((s, st) => s + st.yield, 0) / steps.length).toFixed(2);
//     const totalDuration = steps.reduce((s, st) => s + st.actualDuration, 0);
//     records.push({
//       batchId: `B-${sourceBatchId}`,
//       product: sourceProduct || productName,
//       scheduledDate: new Date(),
//       status: hasDeviation ? "Deviated" : "Completed",
//       overallYield,
//       totalDuration,
//       steps,
//     });
//   }

//   for (let daysAgo = 0; daysAgo < 90; daysAgo++) {
//     const batchesPerDay = daysAgo % 3 === 0 ? 3 : 2;
//     for (let b = 0; b < batchesPerDay; b++) {
//       const bId = `B-${batchCounter}`;
//       // Skip if this is the source batch (already added above)
//       if (sourceBatchId && bId === `B-${sourceBatchId}`) {
//         batchCounter++;
//         continue;
//       }
//       const date = subDays(new Date(), daysAgo);

//       const steps: StepMetrics[] = STEP_NAMES.map((name) => {
//         const plannedOutput = 150 + Math.random() * 20;
//         const actualOutput = plannedOutput * (0.9 + Math.random() * 0.15);
//         const plannedDuration = name === "Mixing" ? 90 : name === "Blending" ? 75 : 250 + Math.random() * 10;
//         const actualDuration = plannedDuration * (0.85 + Math.random() * 0.35);
//         return {
//           stepName: name,
//           actualOutput: +actualOutput.toFixed(1),
//           plannedOutput: +plannedOutput.toFixed(1),
//           yield: +((actualOutput / (actualOutput + Math.random() * 3)) * 100).toFixed(2),
//           actualDuration: Math.round(actualDuration),
//           plannedDuration: Math.round(plannedDuration),
//           temperature: +(22 + Math.random() * 5).toFixed(1),
//           humidity: Math.round(40 + Math.random() * 18),
//           deviationStatus: "NO_DEVIATION" as const,
//           deviationCount: 0,
//           deviations: [],
//         };
//       });

//       const overallYield = +(steps.reduce((s, st) => s + st.yield, 0) / steps.length).toFixed(2);
//       const totalDuration = steps.reduce((s, st) => s + st.actualDuration, 0);

//       records.push({
//         batchId: bId,
//         product: productName,
//         scheduledDate: date,
//         status: "Completed",
//         overallYield,
//         totalDuration,
//         steps,
//       });
//       batchCounter++;
//     }
//   }
//   return records;
// }

// // ─────────────────────────────────────────────────
// // DETAIL DIALOG
// // ─────────────────────────────────────────────────
// function BatchMetricsDialog({ record, open, onClose }: {
//   record: ScheduleRecord | null;
//   open: boolean;
//   onClose: () => void;
// }) {
//   if (!record) return null;

//   return (
//     <Dialog open={open} onOpenChange={onClose}>
//       <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
//         <DialogHeader>
//           <DialogTitle className="flex items-center gap-2 text-lg">
//             <FlaskConical className="h-5 w-5 text-primary" />
//             Batch {record.batchId} — {record.product}
//           </DialogTitle>
//         </DialogHeader>

//         {/* Summary cards */}
//         <div className="grid grid-cols-3 gap-3 mt-2">
//           {[
//             { label: "Overall Yield", value: `${record.overallYield}%`, icon: TrendingUp, color: record.overallYield >= 98 ? "text-emerald-600" : "text-amber-600" },
//             { label: "Total Duration", value: `${record.totalDuration} min`, icon: Clock, color: "text-primary" },
//             { label: "Scheduled", value: format(record.scheduledDate, "MMM dd, yyyy"), icon: CalendarIcon, color: "text-muted-foreground" },
//           ].map((item) => (
//             <div key={item.label} className="rounded-lg border bg-card p-3">
//               <div className="flex items-center gap-1.5 mb-1">
//                 <item.icon className={cn("h-3.5 w-3.5", item.color)} />
//                 <p className="text-xs text-muted-foreground">{item.label}</p>
//               </div>
//               <p className={cn("text-sm font-semibold", item.color)}>{item.value}</p>
//             </div>
//           ))}
//         </div>

//         {/* Step-level metrics */}
//         <div className="mt-5">
//           <p className="text-xs font-semibold uppercase text-muted-foreground mb-3 tracking-wide">
//             Step-Level Metrics
//           </p>
//           <div className="grid gap-3">
//             {record.steps.map((step) => (
//               <div
//                 key={step.stepName}
//                 className={cn(
//                   "rounded-lg border p-4 transition-colors",
//                   step.deviationStatus === "DEVIATED"
//                     ? "border-destructive/40 bg-destructive/5"
//                     : "bg-card"
//                 )}
//               >
//                 <div className="flex items-center justify-between mb-3">
//                   <h4 className="text-sm font-semibold">{step.stepName}</h4>
//                   {step.deviationStatus === "DEVIATED" ? (
//                     <Badge variant="destructive" className="text-xs gap-1">
//                       <AlertTriangle className="h-3 w-3" /> Deviated
//                     </Badge>
//                   ) : (
//                     <Badge className="bg-emerald-100 text-emerald-700 border border-emerald-300 text-xs gap-1">
//                       <CheckCircle className="h-3 w-3" /> Success
//                     </Badge>
//                   )}
//                 </div>

//                 <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
//                   <div>
//                     <p className="text-[11px] text-muted-foreground mb-0.5">Output (kg)</p>
//                     <p className="text-sm font-mono font-medium">
//                       {step.actualOutput}
//                       <span className="text-muted-foreground text-xs ml-1">/ {step.plannedOutput}</span>
//                     </p>
//                   </div>
//                   <div>
//                     <p className="text-[11px] text-muted-foreground mb-0.5">Yield</p>
//                     <p className={cn(
//                       "text-sm font-mono font-semibold",
//                       step.yield >= 99 ? "text-emerald-600" : step.yield >= 97 ? "text-amber-600" : "text-destructive"
//                     )}>
//                       {step.yield}%
//                     </p>
//                   </div>
//                   <div>
//                     <p className="text-[11px] text-muted-foreground mb-0.5 flex items-center gap-1">
//                       <Thermometer className="h-3 w-3" /> Temp
//                     </p>
//                     <p className="text-sm font-mono font-medium">{step.temperature}°C</p>
//                   </div>
//                   <div>
//                     <p className="text-[11px] text-muted-foreground mb-0.5 flex items-center gap-1">
//                       <Droplets className="h-3 w-3" /> Humidity
//                     </p>
//                     <p className="text-sm font-mono font-medium">{step.humidity}%</p>
//                   </div>
//                 </div>

//                 {/* Deviation details for deviated steps */}
//                 {step.deviationStatus === "DEVIATED" && step.deviations.length > 0 && (
//                   <div className="mt-3 pt-3 border-t border-destructive/20">
//                     <p className="text-[11px] font-semibold text-destructive mb-2 flex items-center gap-1">
//                       <XCircle className="h-3 w-3" /> Deviation Details
//                     </p>
//                     <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
//                       {step.deviations.map((dev) => (
//                         <div key={dev.parameter} className="rounded-md bg-destructive/10 px-2.5 py-1.5">
//                           <p className="text-[10px] text-muted-foreground capitalize">
//                             {dev.parameter.replace(/_/g, " ")}
//                           </p>
//                           <p className={cn(
//                             "text-xs font-mono font-semibold",
//                             dev.deviation_percent > 0 ? "text-amber-600" : "text-destructive"
//                           )}>
//                             {dev.deviation_percent > 0 ? "+" : ""}{dev.deviation_percent}%
//                           </p>
//                         </div>
//                       ))}
//                     </div>
//                   </div>
//                 )}
//               </div>
//             ))}
//           </div>
//         </div>
//       </DialogContent>
//     </Dialog>
//   );
// }

// // ─────────────────────────────────────────────────
// // MAIN PAGE
// // ─────────────────────────────────────────────────
// export default function PreviousSchedules() {
//   const navigate = useNavigate();
//   const location = useLocation();

//   // Read source batch context from router state
//   const sourceBatchId = location.state?.sourceBatchId as string | undefined;
//   const sourceProduct = location.state?.sourceProduct as string | undefined;
//   const sourceSteps = location.state?.sourceSteps as SourceStep[] | undefined;

//   // Generate records with source batch awareness
//   const ALL_SCHEDULES = useMemo(
//     () => generateScheduleRecords(sourceBatchId, sourceProduct, sourceSteps),
//     [sourceBatchId, sourceProduct, sourceSteps]
//   );
//   const ALL_BATCH_IDS = useMemo(() => ALL_SCHEDULES.map((r) => r.batchId), [ALL_SCHEDULES]);

//   // Filters
//   const [search, setSearch] = useState("");
//   const [selectedBatchId, setSelectedBatchId] = useState<string>("all");
//   const [dateFrom, setDateFrom] = useState<Date | undefined>(undefined);
//   const [dateTo, setDateTo] = useState<Date | undefined>(undefined);

//   // Detail dialog
//   const [detailRecord, setDetailRecord] = useState<ScheduleRecord | null>(null);

//   const setPresetRange = (preset: string) => {
//     const today = new Date();
//     switch (preset) {
//       case "7d": setDateFrom(subDays(today, 7)); setDateTo(today); break;
//       case "30d": setDateFrom(subDays(today, 30)); setDateTo(today); break;
//       case "3m": setDateFrom(subMonths(today, 3)); setDateTo(today); break;
//       default: setDateFrom(undefined); setDateTo(undefined);
//     }
//   };

//   const filteredRecords = useMemo(() => {
//     return ALL_SCHEDULES.filter((r) => {
//       if (search && !r.batchId.toLowerCase().includes(search.toLowerCase())) return false;
//       if (selectedBatchId !== "all" && r.batchId !== selectedBatchId) return false;
//       if (dateFrom && isBefore(startOfDay(r.scheduledDate), startOfDay(dateFrom))) return false;
//       if (dateTo && isAfter(startOfDay(r.scheduledDate), startOfDay(dateTo))) return false;
//       return true;
//     });
//   }, [search, selectedBatchId, dateFrom, dateTo, ALL_SCHEDULES]);

//   const clearFilters = () => {
//     setSearch("");
//     setSelectedBatchId("all");
//     setDateFrom(undefined);
//     setDateTo(undefined);
//   };

//   const hasActiveFilters = search || selectedBatchId !== "all" || dateFrom || dateTo;

//   return (
//     <DashboardLayout>
//       <div className="space-y-6">
//         <Button variant="ghost" size="sm" onClick={() => navigate(-1)}
//           className="gap-2 text-muted-foreground hover:text-foreground">
//           <ArrowLeft className="h-4 w-4" /> Back
//         </Button>

//         <div className="flex flex-wrap items-start justify-between gap-4">
//           <div>
//             <h1 className="text-2xl font-bold tracking-tight flex items-center gap-3">
//               <BarChart3 className="h-6 w-6 text-primary" /> Previous Schedules
//             </h1>
//             <p className="text-muted-foreground mt-1">
//               Historical batch schedule records with detailed metrics
//               {sourceBatchId && (
//                 <span className="ml-2 text-xs font-medium text-primary">
//                   (from Batch {sourceBatchId})
//                 </span>
//               )}
//             </p>
//           </div>
//           <Badge variant="outline" className="text-xs">
//             {filteredRecords.length} records
//           </Badge>
//         </div>

//         {/* Filters */}
//         <Card>
//           <CardContent className="pt-4 pb-4">
//             <div className="flex flex-wrap items-end gap-3">
//               <div className="relative w-full sm:w-52">
//                 <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
//                 <Input placeholder="Search batch ID…" value={search}
//                   onChange={(e) => setSearch(e.target.value)} className="pl-9 h-9 text-sm" />
//               </div>

//               <Select value={selectedBatchId} onValueChange={setSelectedBatchId}>
//                 <SelectTrigger className="w-full sm:w-48 h-9 text-sm">
//                   <SelectValue placeholder="All Batch IDs" />
//                 </SelectTrigger>
//                 <SelectContent>
//                   <SelectItem value="all">All Batch IDs</SelectItem>
//                   {ALL_BATCH_IDS.map((id) => (
//                     <SelectItem key={id} value={id}>{id}</SelectItem>
//                   ))}
//                 </SelectContent>
//               </Select>

//               <Popover>
//                 <PopoverTrigger asChild>
//                   <Button variant="outline" size="sm"
//                     className={cn("h-9 text-sm gap-2 w-full sm:w-auto", !dateFrom && "text-muted-foreground")}>
//                     <CalendarIcon className="h-3.5 w-3.5" />
//                     {dateFrom ? format(dateFrom, "MMM dd, yyyy") : "From date"}
//                   </Button>
//                 </PopoverTrigger>
//                 <PopoverContent className="w-auto p-0" align="start">
//                   <Calendar mode="single" selected={dateFrom} onSelect={setDateFrom}
//                     className={cn("p-3 pointer-events-auto")} />
//                 </PopoverContent>
//               </Popover>

//               <Popover>
//                 <PopoverTrigger asChild>
//                   <Button variant="outline" size="sm"
//                     className={cn("h-9 text-sm gap-2 w-full sm:w-auto", !dateTo && "text-muted-foreground")}>
//                     <CalendarIcon className="h-3.5 w-3.5" />
//                     {dateTo ? format(dateTo, "MMM dd, yyyy") : "To date"}
//                   </Button>
//                 </PopoverTrigger>
//                 <PopoverContent className="w-auto p-0" align="start">
//                   <Calendar mode="single" selected={dateTo} onSelect={setDateTo}
//                     className={cn("p-3 pointer-events-auto")} />
//                 </PopoverContent>
//               </Popover>

//               <div className="flex gap-1">
//                 {[
//                   { label: "7D", value: "7d" },
//                   { label: "30D", value: "30d" },
//                   { label: "3M", value: "3m" },
//                 ].map((p) => (
//                   <Button key={p.value} variant="outline" size="sm"
//                     className="h-9 text-xs px-2.5"
//                     onClick={() => setPresetRange(p.value)}>
//                     {p.label}
//                   </Button>
//                 ))}
//               </div>

//               {hasActiveFilters && (
//                 <Button variant="ghost" size="sm" className="h-9 text-xs text-destructive"
//                   onClick={clearFilters}>
//                   Clear all
//                 </Button>
//               )}
//             </div>
//           </CardContent>
//         </Card>

//         {/* Table */}
//         <Card>
//           <CardContent className="p-0">
//             <div className="rounded-md border-0 overflow-hidden">
//               <Table>
//                 <TableHeader>
//                   <TableRow className="bg-muted/40">
//                     <TableHead className="text-xs py-3">Product Name</TableHead>
//                     <TableHead className="text-xs py-3">Batch ID</TableHead>
//                     <TableHead className="text-xs py-3">Scheduled Date</TableHead>
//                     <TableHead className="text-xs py-3 text-center">Status</TableHead>
//                     <TableHead className="text-xs py-3 text-center">Details</TableHead>
//                   </TableRow>
//                 </TableHeader>
//                 <TableBody>
//                   {filteredRecords.length === 0 ? (
//                     <TableRow>
//                       <TableCell colSpan={5} className="text-center text-muted-foreground py-12">
//                         No records match the current filters
//                       </TableCell>
//                     </TableRow>
//                   ) : (
//                     filteredRecords.map((record) => (
//                       <TableRow key={record.batchId} className={cn(
//                         "hover:bg-muted/30",
//                         record.status === "Deviated" && "bg-destructive/5"
//                       )}>
//                         <TableCell className="text-sm font-medium py-3">{record.product}</TableCell>
//                         <TableCell className="text-sm py-3 font-mono">{record.batchId}</TableCell>
//                         <TableCell className="text-sm py-3">{format(record.scheduledDate, "MMM dd, yyyy hh:mm a")}</TableCell>
//                         <TableCell className="py-3 text-center">
//                           {record.status === "Deviated" ? (
//                             <Badge variant="destructive" className="text-xs gap-1">
//                               <AlertTriangle className="h-3 w-3" /> Deviated
//                             </Badge>
//                           ) : (
//                             <Badge className="bg-emerald-100 text-emerald-700 border border-emerald-300 text-xs gap-1">
//                               <CheckCircle className="h-3 w-3" /> Completed
//                             </Badge>
//                           )}
//                         </TableCell>
//                         <TableCell className="py-3 text-center">
//                           <Button variant="outline" size="sm" className="h-7 text-xs gap-1.5"
//                             onClick={() => setDetailRecord(record)}>
//                             <Eye className="h-3.5 w-3.5" /> More Details
//                           </Button>
//                         </TableCell>
//                       </TableRow>
//                     ))
//                   )}
//                 </TableBody>
//               </Table>
//             </div>
//           </CardContent>
//         </Card>

//         <BatchMetricsDialog
//           record={detailRecord}
//           open={!!detailRecord}
//           onClose={() => setDetailRecord(null)}
//         />
//       </div>
//     </DashboardLayout>
//   );
// }



import { useState, useMemo } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { DashboardLayout } from "@/components/layout";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle,
} from "@/components/ui/dialog";
import {
  Popover, PopoverContent, PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import {
  ArrowLeft, Search, CalendarIcon, Eye, FlaskConical,
  TrendingUp, Clock, Thermometer, Droplets,
  CheckCircle, AlertTriangle, BarChart3, XCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { format, isBefore, isAfter, startOfDay, subDays, subMonths } from "date-fns";

// ─────────────────────────────────────────────────
// TYPES
// ─────────────────────────────────────────────────
interface DeviationParam {
  parameter: string;
  deviation_percent: number;
}

interface StepMetrics {
  stepName: string;
  actualOutput: number;
  plannedOutput: number;
  yield: number;
  actualDuration: number;
  plannedDuration: number;
  temperature: number;
  humidity: number;
  deviationStatus: "DEVIATED" | "NO_DEVIATION";
  deviationCount: number;
  deviations: DeviationParam[];
}

interface ScheduleRecord {
  batchId: string;
  product: string;
  scheduledDate: Date;
  status: "Completed" | "Deviated" | "In Progress";
  overallYield: number;
  totalDuration: number;
  steps: StepMetrics[];
}

// Source batch step shape from BatchDetails
interface SourceStep {
  stepName: string;
  actualOutputQty: number;
  plannedOutputQty: number;
  yieldPercentage: number;
  actualDurationMinutes: number;
  plannedDurationMinutes: number;
  temperature: number;
  humidity: number;
  deviationStatus: "DEVIATED" | "NO_DEVIATION";
  deviations: DeviationParam[];
}

// ─────────────────────────────────────────────────
// MOCK DATA
// ─────────────────────────────────────────────────
const DEFAULT_PRODUCT_NAME = "Vitamin C 100mg";
const STEP_NAMES = ["Granulation", "Compression", "Coating", "Mixing", "Blending"];

function generateScheduleRecords(sourceBatchId?: string, sourceProduct?: string, sourceSteps?: SourceStep[]): ScheduleRecord[] {
  const records: ScheduleRecord[] = [];
  let batchCounter = 4001;
  const productName = sourceProduct || DEFAULT_PRODUCT_NAME;

  // Load moved batches from localStorage (In Progress ones from edit flow)
  try {
    const movedBatches = JSON.parse(localStorage.getItem("movedBatches") || "[]");
    for (const mb of movedBatches) {
      // Only show moved batches matching the current product context
      if (sourceProduct && mb.product !== sourceProduct) continue;
      const steps: StepMetrics[] = STEP_NAMES.map((name) => {
        const plannedOutput = 150 + Math.random() * 20;
        const actualOutput = plannedOutput * (0.9 + Math.random() * 0.15);
        const plannedDuration = name === "Mixing" ? 90 : name === "Blending" ? 75 : 250 + Math.random() * 10;
        const actualDuration = plannedDuration * (0.85 + Math.random() * 0.35);
        return {
          stepName: name,
          actualOutput: +actualOutput.toFixed(1),
          plannedOutput: +plannedOutput.toFixed(1),
          yield: +((actualOutput / (actualOutput + Math.random() * 3)) * 100).toFixed(2),
          actualDuration: Math.round(actualDuration),
          plannedDuration: Math.round(plannedDuration),
          temperature: +(22 + Math.random() * 5).toFixed(1),
          humidity: Math.round(40 + Math.random() * 18),
          deviationStatus: "NO_DEVIATION" as const,
          deviationCount: 0,
          deviations: [],
        };
      });
      const overallYield = +(steps.reduce((s, st) => s + st.yield, 0) / steps.length).toFixed(2);
      const totalDuration = steps.reduce((s, st) => s + st.actualDuration, 0);
      records.push({
        batchId: `B-${mb.batchId}`,
        product: mb.product,
        scheduledDate: new Date(mb.scheduledDate),
        status: mb.status || "In Progress",
        overallYield,
        totalDuration,
        steps,
      });
    }
  } catch {}

  // If we have source batch data, insert it as the first record with real deviation info
  if (sourceBatchId && sourceSteps) {
    const hasDeviation = sourceSteps.some((s) => s.deviationStatus === "DEVIATED");
    const steps: StepMetrics[] = sourceSteps.map((s) => ({
      stepName: s.stepName,
      actualOutput: +s.actualOutputQty.toFixed(1),
      plannedOutput: +s.plannedOutputQty.toFixed(1),
      yield: +s.yieldPercentage.toFixed(2),
      actualDuration: Math.round(s.actualDurationMinutes),
      plannedDuration: Math.round(s.plannedDurationMinutes),
      temperature: +s.temperature.toFixed(1),
      humidity: s.humidity,
      deviationStatus: s.deviationStatus,
      deviationCount: s.deviations.length,
      deviations: s.deviations,
    }));
    const overallYield = +(steps.reduce((s, st) => s + st.yield, 0) / steps.length).toFixed(2);
    const totalDuration = steps.reduce((s, st) => s + st.actualDuration, 0);
    records.push({
      batchId: `B-${sourceBatchId}`,
      product: sourceProduct || productName,
      scheduledDate: new Date(),
      status: hasDeviation ? "Deviated" : "Completed",
      overallYield,
      totalDuration,
      steps,
    });
  }

  for (let daysAgo = 0; daysAgo < 90; daysAgo++) {
    const batchesPerDay = daysAgo % 3 === 0 ? 3 : 2;
    for (let b = 0; b < batchesPerDay; b++) {
      const bId = `B-${batchCounter}`;
      if (sourceBatchId && bId === `B-${sourceBatchId}`) {
        batchCounter++;
        continue;
      }
      const date = subDays(new Date(), daysAgo);

      const steps: StepMetrics[] = STEP_NAMES.map((name) => {
        const plannedOutput = 150 + Math.random() * 20;
        const actualOutput = plannedOutput * (0.9 + Math.random() * 0.15);
        const plannedDuration = name === "Mixing" ? 90 : name === "Blending" ? 75 : 250 + Math.random() * 10;
        const actualDuration = plannedDuration * (0.85 + Math.random() * 0.35);
        return {
          stepName: name,
          actualOutput: +actualOutput.toFixed(1),
          plannedOutput: +plannedOutput.toFixed(1),
          yield: +((actualOutput / (actualOutput + Math.random() * 3)) * 100).toFixed(2),
          actualDuration: Math.round(actualDuration),
          plannedDuration: Math.round(plannedDuration),
          temperature: +(22 + Math.random() * 5).toFixed(1),
          humidity: Math.round(40 + Math.random() * 18),
          deviationStatus: "NO_DEVIATION" as const,
          deviationCount: 0,
          deviations: [],
        };
      });

      const overallYield = +(steps.reduce((s, st) => s + st.yield, 0) / steps.length).toFixed(2);
      const totalDuration = steps.reduce((s, st) => s + st.actualDuration, 0);

      records.push({
        batchId: bId,
        product: productName,
        scheduledDate: date,
        status: "Completed",
        overallYield,
        totalDuration,
        steps,
      });
      batchCounter++;
    }
  }
  return records;
}

// ─────────────────────────────────────────────────
// DETAIL DIALOG
// ─────────────────────────────────────────────────
function BatchMetricsDialog({ record, open, onClose }: {
  record: ScheduleRecord | null;
  open: boolean;
  onClose: () => void;
}) {
  if (!record) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-lg">
            <FlaskConical className="h-5 w-5 text-primary" />
            Batch {record.batchId} — {record.product}
          </DialogTitle>
        </DialogHeader>

        {/* Summary cards */}
        <div className="grid grid-cols-3 gap-3 mt-2">
          {[
            { label: "Overall Yield", value: `${record.overallYield}%`, icon: TrendingUp, color: record.overallYield >= 98 ? "text-emerald-600" : "text-amber-600" },
            { label: "Total Duration", value: `${record.totalDuration} min`, icon: Clock, color: "text-primary" },
            { label: "Scheduled", value: format(record.scheduledDate, "MMM dd, yyyy"), icon: CalendarIcon, color: "text-muted-foreground" },
          ].map((item) => (
            <div key={item.label} className="rounded-lg border bg-card p-3">
              <div className="flex items-center gap-1.5 mb-1">
                <item.icon className={cn("h-3.5 w-3.5", item.color)} />
                <p className="text-xs text-muted-foreground">{item.label}</p>
              </div>
              <p className={cn("text-sm font-semibold", item.color)}>{item.value}</p>
            </div>
          ))}
        </div>

        {/* Step-level metrics */}
        <div className="mt-5">
          <p className="text-xs font-semibold uppercase text-muted-foreground mb-3 tracking-wide">
            Step-Level Metrics
          </p>
          <div className="grid gap-3">
            {record.steps.map((step) => (
              <div
                key={step.stepName}
                className={cn(
                  "rounded-lg border p-4 transition-colors",
                  step.deviationStatus === "DEVIATED"
                    ? "border-destructive/40 bg-destructive/5"
                    : "bg-card"
                )}
              >
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-sm font-semibold">{step.stepName}</h4>
                  {step.deviationStatus === "DEVIATED" ? (
                    <Badge variant="destructive" className="text-xs gap-1">
                      <AlertTriangle className="h-3 w-3" /> Deviated
                    </Badge>
                  ) : (
                    <Badge className="bg-emerald-100 text-emerald-700 border border-emerald-300 text-xs gap-1">
                      <CheckCircle className="h-3 w-3" /> Success
                    </Badge>
                  )}
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div>
                    <p className="text-[11px] text-muted-foreground mb-0.5">Output (kg)</p>
                    <p className="text-sm font-mono font-medium">
                      {step.actualOutput}
                      <span className="text-muted-foreground text-xs ml-1">/ {step.plannedOutput}</span>
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] text-muted-foreground mb-0.5">Yield</p>
                    <p className={cn(
                      "text-sm font-mono font-semibold",
                      step.yield >= 99 ? "text-emerald-600" : step.yield >= 97 ? "text-amber-600" : "text-destructive"
                    )}>
                      {step.yield}%
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] text-muted-foreground mb-0.5 flex items-center gap-1">
                      <Thermometer className="h-3 w-3" /> Temp
                    </p>
                    <p className="text-sm font-mono font-medium">{step.temperature}°C</p>
                  </div>
                  <div>
                    <p className="text-[11px] text-muted-foreground mb-0.5 flex items-center gap-1">
                      <Droplets className="h-3 w-3" /> Humidity
                    </p>
                    <p className="text-sm font-mono font-medium">{step.humidity}%</p>
                  </div>
                </div>

                {/* Deviation details for deviated steps */}
                {step.deviationStatus === "DEVIATED" && step.deviations.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-destructive/20">
                    <p className="text-[11px] font-semibold text-destructive mb-2 flex items-center gap-1">
                      <XCircle className="h-3 w-3" /> Deviation Details
                    </p>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {step.deviations.map((dev) => (
                        <div key={dev.parameter} className="rounded-md bg-destructive/10 px-2.5 py-1.5">
                          <p className="text-[10px] text-muted-foreground capitalize">
                            {dev.parameter.replace(/_/g, " ")}
                          </p>
                          <p className={cn(
                            "text-xs font-mono font-semibold",
                            dev.deviation_percent > 0 ? "text-amber-600" : "text-destructive"
                          )}>
                            {dev.deviation_percent > 0 ? "+" : ""}{dev.deviation_percent}%
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

// ─────────────────────────────────────────────────
// MAIN PAGE
// ─────────────────────────────────────────────────
export default function PreviousSchedules() {
  const navigate = useNavigate();
  const location = useLocation();

  // Read source batch context from router state
  const sourceBatchId = location.state?.sourceBatchId as string | undefined;
  const sourceProduct = location.state?.sourceProduct as string | undefined;
  const sourceSteps = location.state?.sourceSteps as SourceStep[] | undefined;

  // Generate records with source batch awareness
  const ALL_SCHEDULES = useMemo(
    () => generateScheduleRecords(sourceBatchId, sourceProduct, sourceSteps),
    [sourceBatchId, sourceProduct, sourceSteps]
  );
  const ALL_BATCH_IDS = useMemo(() => ALL_SCHEDULES.map((r) => r.batchId), [ALL_SCHEDULES]);

  // Filters
  const [search, setSearch] = useState("");
  const [selectedBatchId, setSelectedBatchId] = useState<string>("all");
  const [dateFrom, setDateFrom] = useState<Date | undefined>(undefined);
  const [dateTo, setDateTo] = useState<Date | undefined>(undefined);

  // Detail dialog
  const [detailRecord, setDetailRecord] = useState<ScheduleRecord | null>(null);

  const setPresetRange = (preset: string) => {
    const today = new Date();
    switch (preset) {
      case "7d": setDateFrom(subDays(today, 7)); setDateTo(today); break;
      case "30d": setDateFrom(subDays(today, 30)); setDateTo(today); break;
      case "3m": setDateFrom(subMonths(today, 3)); setDateTo(today); break;
      default: setDateFrom(undefined); setDateTo(undefined);
    }
  };

  const filteredRecords = useMemo(() => {
    return ALL_SCHEDULES.filter((r) => {
      if (search && !r.batchId.toLowerCase().includes(search.toLowerCase())) return false;
      if (selectedBatchId !== "all" && r.batchId !== selectedBatchId) return false;
      if (dateFrom && isBefore(startOfDay(r.scheduledDate), startOfDay(dateFrom))) return false;
      if (dateTo && isAfter(startOfDay(r.scheduledDate), startOfDay(dateTo))) return false;
      return true;
    });
  }, [search, selectedBatchId, dateFrom, dateTo, ALL_SCHEDULES]);

  const clearFilters = () => {
    setSearch("");
    setSelectedBatchId("all");
    setDateFrom(undefined);
    setDateTo(undefined);
  };

  const hasActiveFilters = search || selectedBatchId !== "all" || dateFrom || dateTo;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <Button variant="ghost" size="sm" onClick={() => navigate(-1)}
          className="gap-2 text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Back
        </Button>

        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight flex items-center gap-3">
              <BarChart3 className="h-6 w-6 text-primary" /> Previous Schedules
            </h1>
            <p className="text-muted-foreground mt-1">
              Historical batch schedule records with detailed metrics
              {sourceBatchId && (
                <span className="ml-2 text-xs font-medium text-primary">
                  (from Batch {sourceBatchId})
                </span>
              )}
            </p>
          </div>
          <Badge variant="outline" className="text-xs">
            {filteredRecords.length} records
          </Badge>
        </div>

        {/* Filters */}
        <Card>
          <CardContent className="pt-4 pb-4">
            <div className="flex flex-wrap items-end gap-3">
              <div className="relative w-full sm:w-52">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search batch ID…" value={search}
                  onChange={(e) => setSearch(e.target.value)} className="pl-9 h-9 text-sm" />
              </div>

              <Select value={selectedBatchId} onValueChange={setSelectedBatchId}>
                <SelectTrigger className="w-full sm:w-48 h-9 text-sm">
                  <SelectValue placeholder="All Batch IDs" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Batch IDs</SelectItem>
                  {ALL_BATCH_IDS.map((id) => (
                    <SelectItem key={id} value={id}>{id}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" size="sm"
                    className={cn("h-9 text-sm gap-2 w-full sm:w-auto", !dateFrom && "text-muted-foreground")}>
                    <CalendarIcon className="h-3.5 w-3.5" />
                    {dateFrom ? format(dateFrom, "MMM dd, yyyy") : "From date"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar mode="single" selected={dateFrom} onSelect={setDateFrom}
                    className={cn("p-3 pointer-events-auto")} />
                </PopoverContent>
              </Popover>

              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" size="sm"
                    className={cn("h-9 text-sm gap-2 w-full sm:w-auto", !dateTo && "text-muted-foreground")}>
                    <CalendarIcon className="h-3.5 w-3.5" />
                    {dateTo ? format(dateTo, "MMM dd, yyyy") : "To date"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar mode="single" selected={dateTo} onSelect={setDateTo}
                    className={cn("p-3 pointer-events-auto")} />
                </PopoverContent>
              </Popover>

              <div className="flex gap-1">
                {[
                  { label: "7D", value: "7d" },
                  { label: "30D", value: "30d" },
                  { label: "3M", value: "3m" },
                ].map((p) => (
                  <Button key={p.value} variant="outline" size="sm"
                    className="h-9 text-xs px-2.5"
                    onClick={() => setPresetRange(p.value)}>
                    {p.label}
                  </Button>
                ))}
              </div>

              {hasActiveFilters && (
                <Button variant="ghost" size="sm" className="h-9 text-xs text-destructive"
                  onClick={clearFilters}>
                  Clear all
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Table */}
        <Card>
          <CardContent className="p-0">
            <div className="rounded-md border-0 overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/40">
                    <TableHead className="text-xs py-3">Product Name</TableHead>
                    <TableHead className="text-xs py-3">Batch ID</TableHead>
                    <TableHead className="text-xs py-3">Scheduled Date</TableHead>
                    <TableHead className="text-xs py-3 text-center">Status</TableHead>
                    <TableHead className="text-xs py-3 text-center">Details</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredRecords.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={5} className="text-center text-muted-foreground py-12">
                        No records match the current filters
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredRecords.map((record) => (
                      <TableRow key={record.batchId} className={cn(
                        "hover:bg-muted/30",
                        record.status === "Deviated" && "bg-destructive/5"
                      )}>
                        <TableCell className="text-sm font-medium py-3">{record.product}</TableCell>
                        <TableCell className="text-sm py-3 font-mono">{record.batchId}</TableCell>
                        <TableCell className="text-sm py-3">{format(record.scheduledDate, "MMM dd, yyyy hh:mm a")}</TableCell>
                        <TableCell className="py-3 text-center">
                          {record.status === "Deviated" ? (
                            <Badge variant="destructive" className="text-xs gap-1">
                              <AlertTriangle className="h-3 w-3" /> Deviated
                            </Badge>
                          ) : record.status === "In Progress" ? (
                            <Badge className="bg-amber-100 text-amber-700 border border-amber-300 text-xs gap-1">
                              <Clock className="h-3 w-3" /> In Progress
                            </Badge>
                          ) : (
                            <Badge className="bg-emerald-100 text-emerald-700 border border-emerald-300 text-xs gap-1">
                              <CheckCircle className="h-3 w-3" /> Completed
                            </Badge>
                          )}
                        </TableCell>
                        <TableCell className="py-3 text-center">
                          <Button variant="outline" size="sm" className="h-7 text-xs gap-1.5"
                            onClick={() => setDetailRecord(record)}>
                            <Eye className="h-3.5 w-3.5" /> More Details
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        <BatchMetricsDialog
          record={detailRecord}
          open={!!detailRecord}
          onClose={() => setDetailRecord(null)}
        />
      </div>
    </DashboardLayout>
  );
}
