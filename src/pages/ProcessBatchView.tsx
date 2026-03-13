

// import { useState } from "react";
// import {
//   ArrowLeft,
//   ArrowRight,
//   Play,
//   Lightbulb,
//   CalendarClock,
//   CheckCircle2,
//   FlaskConical,
//   Settings,
//   Paintbrush,
//   Shuffle,
//   Layers,
// } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
// import { cn } from "@/lib/utils";
// import { useNavigate } from "react-router-dom";
// import { DashboardLayout } from "@/components/layout";

// // ─── Static Data ─────────────────────────────────────────────────────────────
// const PROCESS_STEPS = [
//   {
//     id: "01",
//     name: "Granulation",
//     description: "Raw material binding",
//     icon: FlaskConical,
//     ringColor: "border-violet-300",
//     iconColor: "text-violet-600",
//     iconBg: "bg-violet-50",
//     badgeBg: "bg-violet-600",
//   },
//   {
//     id: "02",
//     name: "Compression",
//     description: "Tablet compaction",
//     icon: Settings,
//     ringColor: "border-cyan-300",
//     iconColor: "text-cyan-600",
//     iconBg: "bg-cyan-50",
//     badgeBg: "bg-cyan-600",
//   },
//   {
//     id: "03",
//     name: "Coating",
//     description: "Film application",
//     icon: Paintbrush,
//     ringColor: "border-pink-300",
//     iconColor: "text-pink-500",
//     iconBg: "bg-pink-50",
//     badgeBg: "bg-pink-500",
//   },
//   {
//     id: "04",
//     name: "Mixing",
//     description: "Blend homogenisation",
//     icon: Shuffle,
//     ringColor: "border-emerald-300",
//     iconColor: "text-emerald-600",
//     iconBg: "bg-emerald-50",
//     badgeBg: "bg-emerald-600",
//   },
//   {
//     id: "05",
//     name: "Blending",
//     description: "Final integration",
//     icon: Layers,
//     ringColor: "border-amber-300",
//     iconColor: "text-amber-600",
//     iconBg: "bg-amber-50",
//     badgeBg: "bg-amber-500",
//   },
// ];

// const GOLDEN_BATCH_OPTIONS = ["4001", "4002", "4003", "4004", "4005"];

// const GOLDEN_BATCH_DATA: Record<
//   string,
//   { output: number; yield: number; duration: number; temperature: number; humidity: number }
// > = {
//   "4001": { output: 188.9, yield: 99.11, duration: 186, temperature: 24, humidity: 0 },
//   "4002": { output: 194.5, yield: 98.28, duration: 318, temperature: 25.2, humidity: 44 },
//   "4003": { output: 194.5, yield: 98.28, duration: 186, temperature: 23.7, humidity: 0 },
//   "4004": { output: 162.8, yield: 96.67, duration: 324, temperature: 23.3, humidity: 41 },
//   "4005": { output: 181.3, yield: 96.80, duration: 330, temperature: 22.2, humidity: 0 },
// };

// // ─── Component ────────────────────────────────────────────────────────────────
// // This component is ALWAYS used as a standalone route page.
// // It is no longer rendered inline inside UploadDataset.
// // DashboardLayout is always applied here to provide the sidebar + header.
// export default function ProcessBatchView() {
//   const navigate = useNavigate();

//   const [processRanSteps, setProcessRanSteps] = useState(false);
//   const [showGoldenComparison, setShowGoldenComparison] = useState(false);
//   const [selectedGoldenBatch, setSelectedGoldenBatch] = useState("");
//   const [showAiOptView, setShowAiOptView] = useState(false);

//   return (
//     <DashboardLayout>
//       <div className="bg-card rounded-2xl border border-border p-6 space-y-6">

//         {/* Back link */}
//         <button
//           onClick={() => navigate("/UploadDataset")}
//           className="flex items-center gap-2 text-sm font-semibold text-violet-600 hover:text-violet-700 transition-colors"
//         >
//           <ArrowLeft className="h-4 w-4" />
//           Back to Upload Dataset
//         </button>

//         {!showAiOptView ? (
//           <>
//             {/* ── Header ── */}
//             <div>
//               <div className="flex items-center justify-between mb-2">
//                 <div>
//                   {/* <p className="text-xs font-bold uppercase tracking-widest text-violet-600 mb-1">
//                     Manufacturing Pipeline
//                   </p> */}
//                   <h2 className="text-xl font-bold text-foreground">Process Steps</h2>
//                 </div>
//                 {!processRanSteps && (
//                   <Button
//                     onClick={() => setProcessRanSteps(true)}
//                     className="bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 text-white gap-2 rounded-full px-6 shadow-lg shadow-violet-200"
//                   >
//                     <Play className="h-4 w-4" /> Run Pipeline
//                   </Button>
//                 )}
//               </div>
//               <div className="h-px bg-border mt-4" />
//             </div>

//             {/* ── Process Steps Cards ── */}
//             <div className="grid grid-cols-5 gap-4">
//               {PROCESS_STEPS.map((step) => {
//                 const Icon = step.icon;
//                 const isCompleted = processRanSteps;
//                 return (
//                   <div
//                     key={step.id}
//                     className={cn(
//                       "relative rounded-2xl border-2 bg-card p-5 flex flex-col items-center text-center transition-all duration-300",
//                       isCompleted
//                         ? "border-emerald-200 shadow-md shadow-emerald-100"
//                         : "border-border shadow-sm hover:shadow-md hover:border-muted-foreground/20"
//                     )}
//                   >
//                     {/* Step number badge */}
//                     <div
//                       className={cn(
//                         "absolute -top-3 left-4 text-[11px] font-bold text-white px-2.5 py-0.5 rounded-full",
//                         isCompleted ? "bg-emerald-500" : step.badgeBg
//                       )}
//                     >
//                       {step.id}
//                     </div>

//                     {/* Icon circle */}
//                     <div
//                       className={cn(
//                         "w-14 h-14 rounded-full border-2 flex items-center justify-center mb-3 mt-1 transition-all",
//                         isCompleted
//                           ? "border-emerald-300 bg-emerald-50"
//                           : `${step.ringColor} ${step.iconBg}`
//                       )}
//                     >
//                       {isCompleted ? (
//                         <CheckCircle2 className="h-6 w-6 text-emerald-600" />
//                       ) : (
//                         <Icon className={cn("h-6 w-6", step.iconColor)} />
//                       )}
//                     </div>

//                     <h3 className="text-sm font-bold text-foreground mb-0.5">{step.name}</h3>
//                     <p className="text-[11px] text-muted-foreground leading-tight">{step.description}</p>

//                     {isCompleted && (
//                       <div className="absolute bottom-0 left-3 right-3 h-1 rounded-full bg-emerald-400" />
//                     )}
//                   </div>
//                 );
//               })}
//             </div>

//             {/* ── Footer status ── */}
//             <div className="flex items-center gap-4 text-xs text-muted-foreground">
//               <div className="flex items-center gap-1.5">
//                 <span className="w-2 h-2 rounded-full bg-muted-foreground/40" />
//                 5 steps configured
//               </div>
//               <div className="flex items-center gap-1.5">
//                 <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
//                 <span className="font-semibold text-emerald-600">
//                   {processRanSteps ? "Pipeline complete" : "Ready to execute"}
//                 </span>
//               </div>
//             </div>

//             {/* ── Comparison Table (shown after Run) ── */}
//             {processRanSteps && (
//               <div className="space-y-4 pt-2">
//                 <div className="flex items-center justify-between flex-wrap gap-3">
//                   <h3 className="text-base font-bold text-foreground uppercase tracking-wide">
//                     {showGoldenComparison
//                       ? "Comparison with Golden Batch"
//                       : "Comparison with Planned & Deviation"}
//                   </h3>
//                   {!showGoldenComparison ? (
//                     <div className="flex items-center gap-2">
//                       <span className="text-xs text-muted-foreground font-medium">
//                         Compare with Golden Batch:
//                       </span>
//                       <Select
//                         value={selectedGoldenBatch}
//                         onValueChange={(v) => {
//                           setSelectedGoldenBatch(v);
//                           setShowGoldenComparison(true);
//                         }}
//                       >
//                         <SelectTrigger className="w-[130px] h-8 text-xs">
//                           <SelectValue placeholder="Select Batch" />
//                         </SelectTrigger>
//                         <SelectContent>
//                           {GOLDEN_BATCH_OPTIONS.map((id) => (
//                             <SelectItem key={id} value={id}>Batch {id}</SelectItem>
//                           ))}
//                         </SelectContent>
//                       </Select>
//                     </div>
//                   ) : (
//                     <Button
//                       variant="outline"
//                       size="sm"
//                       className="text-xs gap-1"
//                       onClick={() => {
//                         setShowGoldenComparison(false);
//                         setSelectedGoldenBatch("");
//                       }}
//                     >
//                       <ArrowLeft className="h-3 w-3" /> Back to Planned
//                     </Button>
//                   )}
//                 </div>

//                 <div className="rounded-xl border border-border overflow-hidden">
//                   <Table>
//                     <TableHeader>
//                       <TableRow className="bg-muted/30">
//                         <TableHead className="font-semibold text-primary">Parameter</TableHead>
//                         <TableHead className="font-semibold text-center">Current</TableHead>
//                         <TableHead className="font-semibold text-center">Planned</TableHead>
//                         {showGoldenComparison ? (
//                           <TableHead className="font-semibold text-center text-emerald-600">Golden</TableHead>
//                         ) : (
//                           <TableHead className="font-semibold text-center">Deviation %</TableHead>
//                         )}
//                       </TableRow>
//                     </TableHeader>
//                     <TableBody>
//                       {(() => {
//                         const golden = GOLDEN_BATCH_DATA[selectedGoldenBatch];
//                         const rows = [
//                           { param: "Output (kg)", actual: 161.8, planned: 150.53, golden: golden?.output ?? 0 },
//                           { param: "Yield %", actual: 97.41, planned: 97.92, golden: golden?.yield ?? 0 },
//                           { param: "Duration (min)", actual: 192, planned: 250, golden: golden?.duration ?? 0 },
//                           { param: "Temperature (°C)", actual: 22.3, planned: 25, golden: golden?.temperature ?? 0 },
//                           { param: "Humidity (%)", actual: 51, planned: 45, golden: golden?.humidity ?? 0 },
//                         ];
//                         return rows.map((row) => {
//                           const devPct =
//                             row.planned !== 0
//                               ? +(((row.actual - row.planned) / row.planned) * 100).toFixed(2)
//                               : -100;
//                           return (
//                             <TableRow key={row.param} className="hover:bg-muted/20">
//                               <TableCell className="text-sm font-medium">{row.param}</TableCell>
//                               <TableCell className="text-sm font-semibold text-center text-amber-700">
//                                 {row.actual}
//                               </TableCell>
//                               <TableCell className="text-sm font-semibold text-center text-primary">
//                                 {row.planned}
//                               </TableCell>
//                               {showGoldenComparison ? (
//                                 <TableCell className="text-sm font-semibold text-center text-emerald-600">
//                                   {row.golden}
//                                 </TableCell>
//                               ) : (
//                                 <TableCell className="text-sm font-semibold text-center text-orange-500">
//                                   {devPct > 0 ? `+${devPct}%` : `${devPct}%`}
//                                 </TableCell>
//                               )}
//                             </TableRow>
//                           );
//                         });
//                       })()}
//                     </TableBody>
//                   </Table>
//                 </div>

//                 {/* AI Optimization button */}
//                 <div className="flex justify-end">
//                   <button
//                     onClick={() => setShowAiOptView(true)}
//                     className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-700 text-sm font-semibold transition-all"
//                   >
//                     <Lightbulb className="h-4 w-4" />
//                     AI Optimization
//                   </button>
//                 </div>
//               </div>
//             )}
//           </>
//         ) : (
//           /* ── AI Optimization Full View ── */
//           <div className="space-y-6">
//             <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-6">
//               <div className="flex items-center gap-2 mb-3">
//                 <Lightbulb className="h-5 w-5 text-amber-500" />
//                 <span className="text-base font-bold text-foreground">AI Optimization Suggestion</span>
//               </div>
//               <p className="text-sm text-muted-foreground mb-5">
//                 Based on the deviation analysis, optimizing the duration and humidity parameters could reduce
//                 wastage by up to <span className="font-semibold text-foreground">3.2%</span> and save an
//                 estimated <span className="font-semibold text-emerald-600">$42.00</span> per batch.
//               </p>
//               <div className="grid grid-cols-3 gap-4">
//                 <div className="rounded-xl border border-border bg-background p-4 text-center">
//                   <p className="text-xs text-muted-foreground mb-1">Current Cost</p>
//                   <p className="text-lg font-bold text-foreground">$1,085.62</p>
//                 </div>
//                 <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-center">
//                   <p className="text-xs text-muted-foreground mb-1">Optimized</p>
//                   <p className="text-lg font-bold text-emerald-600">$1,043.62</p>
//                 </div>
//                 <div className="rounded-xl border border-border bg-background p-4 text-center">
//                   <p className="text-xs text-muted-foreground mb-1">Saving</p>
//                   <p className="text-lg font-bold text-emerald-600">-$42.00</p>
//                 </div>
//               </div>

//               <div className="mt-5 space-y-3">
//                 <p className="text-xs font-semibold text-foreground uppercase tracking-wide">
//                   Recommended Actions
//                 </p>
//                 {[
//                   { title: "Reduce duration in Granulation", impact: "Save 32 min per batch", priority: "High" },
//                   { title: "Optimize humidity control in Coating", impact: "Reduce wastage by 1.8%", priority: "Medium" },
//                   { title: "Temperature stabilization in Compression", impact: "Improve yield by 0.5%", priority: "Low" },
//                 ].map((rec) => (
//                   <div
//                     key={rec.title}
//                     className="flex items-center gap-3 px-4 py-3 rounded-lg border border-border bg-background"
//                   >
//                     <Badge
//                       variant={
//                         rec.priority === "High"
//                           ? "destructive"
//                           : rec.priority === "Medium"
//                           ? "default"
//                           : "secondary"
//                       }
//                       className="text-xs shrink-0"
//                     >
//                       {rec.priority}
//                     </Badge>
//                     <div className="flex-1">
//                       <p className="text-sm font-medium text-foreground">{rec.title}</p>
//                       <p className="text-xs text-muted-foreground">{rec.impact}</p>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             <div className="flex items-center justify-between">
//               <Button variant="outline" onClick={() => setShowAiOptView(false)} className="gap-2">
//                 <ArrowLeft className="h-4 w-4" /> Back to Process Steps
//               </Button>
//               <button
//                 onClick={() => navigate("/All Batches")}
//                 className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold shadow-md shadow-violet-200 transition-all"
//               >
//                 <CalendarClock className="h-4 w-4" />
//                 Schedule Batch <ArrowRight className="h-4 w-4" />
//               </button>
//             </div>
//           </div>
//         )}
//       </div>
//     </DashboardLayout>
//   );
// }


import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Play,
  Lightbulb,
  CalendarClock,
  CheckCircle2,
  FlaskConical,
  Settings,
  Paintbrush,
  Shuffle,
  Layers,
  Clock,
  FileSpreadsheet,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { useNavigate } from "react-router-dom";
import { DashboardLayout } from "@/components/layout";
import { useToast } from "@/hooks/use-toast";

// ─── Static Data ─────────────────────────────────────────────────────────────
const PROCESS_STEPS = [
  {
    id: "01",
    name: "Granulation",
    description: "Raw material binding",
    icon: FlaskConical,
    ringColor: "border-violet-300",
    iconColor: "text-violet-600",
    iconBg: "bg-violet-50",
    badgeBg: "bg-violet-600",
  },
  {
    id: "02",
    name: "Compression",
    description: "Tablet compaction",
    icon: Settings,
    ringColor: "border-cyan-300",
    iconColor: "text-cyan-600",
    iconBg: "bg-cyan-50",
    badgeBg: "bg-cyan-600",
  },
  {
    id: "03",
    name: "Coating",
    description: "Film application",
    icon: Paintbrush,
    ringColor: "border-pink-300",
    iconColor: "text-pink-500",
    iconBg: "bg-pink-50",
    badgeBg: "bg-pink-500",
  },
  {
    id: "04",
    name: "Mixing",
    description: "Blend homogenisation",
    icon: Shuffle,
    ringColor: "border-emerald-300",
    iconColor: "text-emerald-600",
    iconBg: "bg-emerald-50",
    badgeBg: "bg-emerald-600",
  },
  {
    id: "05",
    name: "Blending",
    description: "Final integration",
    icon: Layers,
    ringColor: "border-amber-300",
    iconColor: "text-amber-600",
    iconBg: "bg-amber-50",
    badgeBg: "bg-amber-500",
  },
];

const GOLDEN_BATCH_OPTIONS = ["4001", "4002", "4003", "4004", "4005"];

const GOLDEN_BATCH_DATA: Record<
  string,
  { output: number; yield: number; duration: number; temperature: number; humidity: number }
> = {
  "4001": { output: 188.9, yield: 99.11, duration: 186, temperature: 24, humidity: 0 },
  "4002": { output: 194.5, yield: 98.28, duration: 318, temperature: 25.2, humidity: 44 },
  "4003": { output: 194.5, yield: 98.28, duration: 186, temperature: 23.7, humidity: 0 },
  "4004": { output: 162.8, yield: 96.67, duration: 324, temperature: 23.3, humidity: 41 },
  "4005": { output: 181.3, yield: 96.80, duration: 330, temperature: 22.2, humidity: 0 },
};

// ─── Component ────────────────────────────────────────────────────────────────
export default function ProcessBatchView() {
  const navigate = useNavigate();
  const { toast } = useToast();

  // ── existing state
  const [processRanSteps, setProcessRanSteps] = useState(false);
  const [showGoldenComparison, setShowGoldenComparison] = useState(false);
  const [selectedGoldenBatch, setSelectedGoldenBatch] = useState("");
  const [showAiOptView, setShowAiOptView] = useState(false);

  // ── schedule dialog state (NEW)
  const [showScheduleDialog, setShowScheduleDialog] = useState(false);
  const [batchId, setBatchId] = useState("");
  const [frequency, setFrequency] = useState("daily");
  const [scheduleTime, setScheduleTime] = useState("09:00");

  // ── schedule submit handler (NEW)
  const handleScheduleJob = () => {
    const finalBatchId = batchId.trim() || "AUTO-" + Date.now().toString().slice(-4);
    setShowScheduleDialog(false);

    // Show success toast
    toast({
      title: "✅ Batch Scheduled Successfully",
      description: `Batch ${finalBatchId} has been scheduled and added to All Batches.`,
    });

    // Navigate to All Batches after brief delay so toast is visible
    setTimeout(() => {
      navigate("/All Batches");
    }, 1500);
  };

  return (
    <DashboardLayout>
      <div className="bg-card rounded-2xl border border-border p-6 space-y-6">

        {/* Back link */}
        <button
          onClick={() => navigate("/UploadDataset")}
          className="flex items-center gap-2 text-sm font-semibold text-violet-600 hover:text-violet-700 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Upload Dataset
        </button>

        {!showAiOptView ? (
          <>
            {/* ── Header ── */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <div>
                  <h2 className="text-xl font-bold text-foreground">Process Steps</h2>
                </div>
                {!processRanSteps && (
                  <Button
                    onClick={() => setProcessRanSteps(true)}
                    className="bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 text-white gap-2 rounded-full px-6 shadow-lg shadow-violet-200"
                  >
                    <Play className="h-4 w-4" /> Run Pipeline
                  </Button>
                )}
              </div>
              <div className="h-px bg-border mt-4" />
            </div>

            {/* ── Process Steps Cards ── */}
            <div className="grid grid-cols-5 gap-4">
              {PROCESS_STEPS.map((step) => {
                const Icon = step.icon;
                const isCompleted = processRanSteps;
                return (
                  <div
                    key={step.id}
                    className={cn(
                      "relative rounded-2xl border-2 bg-card p-5 flex flex-col items-center text-center transition-all duration-300",
                      isCompleted
                        ? "border-emerald-200 shadow-md shadow-emerald-100"
                        : "border-border shadow-sm hover:shadow-md hover:border-muted-foreground/20"
                    )}
                  >
                    <div className={cn(
                      "absolute -top-3 left-4 text-[11px] font-bold text-white px-2.5 py-0.5 rounded-full",
                      isCompleted ? "bg-emerald-500" : step.badgeBg
                    )}>
                      {step.id}
                    </div>
                    <div className={cn(
                      "w-14 h-14 rounded-full border-2 flex items-center justify-center mb-3 mt-1 transition-all",
                      isCompleted ? "border-emerald-300 bg-emerald-50" : `${step.ringColor} ${step.iconBg}`
                    )}>
                      {isCompleted
                        ? <CheckCircle2 className="h-6 w-6 text-emerald-600" />
                        : <Icon className={cn("h-6 w-6", step.iconColor)} />
                      }
                    </div>
                    <h3 className="text-sm font-bold text-foreground mb-0.5">{step.name}</h3>
                    <p className="text-[11px] text-muted-foreground leading-tight">{step.description}</p>
                    {isCompleted && (
                      <div className="absolute bottom-0 left-3 right-3 h-1 rounded-full bg-emerald-400" />
                    )}
                  </div>
                );
              })}
            </div>

            {/* ── Footer status ── */}
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-muted-foreground/40" />
                5 steps configured
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                <span className="font-semibold text-emerald-600">
                  {processRanSteps ? "Pipeline complete" : "Ready to execute"}
                </span>
              </div>
            </div>

            {/* ── Comparison Table (shown after Run) ── */}
            {processRanSteps && (
              <div className="space-y-4 pt-2">
                <div className="flex items-center justify-between flex-wrap gap-3">
                  <h3 className="text-base font-bold text-foreground uppercase tracking-wide">
                    {showGoldenComparison ? "Comparison with Golden Batch" : "Comparison with Planned & Deviation"}
                  </h3>
                  {!showGoldenComparison ? (
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground font-medium">Compare with Golden Batch:</span>
                      <Select value={selectedGoldenBatch} onValueChange={(v) => { setSelectedGoldenBatch(v); setShowGoldenComparison(true); }}>
                        <SelectTrigger className="w-[130px] h-8 text-xs">
                          <SelectValue placeholder="Select Batch" />
                        </SelectTrigger>
                        <SelectContent>
                          {GOLDEN_BATCH_OPTIONS.map((id) => (
                            <SelectItem key={id} value={id}>Batch {id}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  ) : (
                    <Button variant="outline" size="sm" className="text-xs gap-1"
                      onClick={() => { setShowGoldenComparison(false); setSelectedGoldenBatch(""); }}>
                      <ArrowLeft className="h-3 w-3" /> Back to Planned
                    </Button>
                  )}
                </div>

                <div className="rounded-xl border border-border overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-muted/30">
                        <TableHead className="font-semibold text-primary">Parameter</TableHead>
                        <TableHead className="font-semibold text-center">Current</TableHead>
                        <TableHead className="font-semibold text-center">Planned</TableHead>
                        {showGoldenComparison
                          ? <TableHead className="font-semibold text-center text-emerald-600">Golden</TableHead>
                          : <TableHead className="font-semibold text-center">Deviation %</TableHead>
                        }
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {(() => {
                        const golden = GOLDEN_BATCH_DATA[selectedGoldenBatch];
                        const rows = [
                          { param: "Output (kg)", actual: 161.8, planned: 150.53, golden: golden?.output ?? 0 },
                          { param: "Yield %", actual: 97.41, planned: 97.92, golden: golden?.yield ?? 0 },
                          { param: "Duration (min)", actual: 192, planned: 250, golden: golden?.duration ?? 0 },
                          { param: "Temperature (°C)", actual: 22.3, planned: 25, golden: golden?.temperature ?? 0 },
                          { param: "Humidity (%)", actual: 51, planned: 45, golden: golden?.humidity ?? 0 },
                        ];
                        return rows.map((row) => {
                          const devPct = row.planned !== 0 ? +(((row.actual - row.planned) / row.planned) * 100).toFixed(2) : -100;
                          return (
                            <TableRow key={row.param} className="hover:bg-muted/20">
                              <TableCell className="text-sm font-medium">{row.param}</TableCell>
                              <TableCell className="text-sm font-semibold text-center text-amber-700">{row.actual}</TableCell>
                              <TableCell className="text-sm font-semibold text-center text-primary">{row.planned}</TableCell>
                              {showGoldenComparison
                                ? <TableCell className="text-sm font-semibold text-center text-emerald-600">{row.golden}</TableCell>
                                : <TableCell className="text-sm font-semibold text-center text-orange-500">{devPct > 0 ? `+${devPct}%` : `${devPct}%`}</TableCell>
                              }
                            </TableRow>
                          );
                        });
                      })()}
                    </TableBody>
                  </Table>
                </div>

                <div className="flex justify-end">
                  <button
                    onClick={() => setShowAiOptView(true)}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-700 text-sm font-semibold transition-all"
                  >
                    <Lightbulb className="h-4 w-4" />
                    AI Optimization
                  </button>
                </div>
              </div>
            )}
          </>
        ) : (
          /* ── AI Optimization Full View ── */
          <div className="space-y-6">
            <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-6">
              <div className="flex items-center gap-2 mb-3">
                <Lightbulb className="h-5 w-5 text-amber-500" />
                <span className="text-base font-bold text-foreground">AI Optimization Suggestion</span>
              </div>
              <p className="text-sm text-muted-foreground mb-5">
                Based on the deviation analysis, optimizing the duration and humidity parameters could reduce
                wastage by up to <span className="font-semibold text-foreground">3.2%</span> and save an
                estimated <span className="font-semibold text-emerald-600">$42.00</span> per batch.
              </p>
              <div className="grid grid-cols-3 gap-4">
                <div className="rounded-xl border border-border bg-background p-4 text-center">
                  <p className="text-xs text-muted-foreground mb-1">Current Cost</p>
                  <p className="text-lg font-bold text-foreground">$1,085.62</p>
                </div>
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-center">
                  <p className="text-xs text-muted-foreground mb-1">Optimized</p>
                  <p className="text-lg font-bold text-emerald-600">$1,043.62</p>
                </div>
                <div className="rounded-xl border border-border bg-background p-4 text-center">
                  <p className="text-xs text-muted-foreground mb-1">Saving</p>
                  <p className="text-lg font-bold text-emerald-600">-$42.00</p>
                </div>
              </div>

              <div className="mt-5 space-y-3">
                <p className="text-xs font-semibold text-foreground uppercase tracking-wide">Recommended Actions</p>
                {[
                  { title: "Reduce duration in Granulation", impact: "Save 32 min per batch", priority: "High" },
                  { title: "Optimize humidity control in Coating", impact: "Reduce wastage by 1.8%", priority: "Medium" },
                  { title: "Temperature stabilization in Compression", impact: "Improve yield by 0.5%", priority: "Low" },
                ].map((rec) => (
                  <div key={rec.title} className="flex items-center gap-3 px-4 py-3 rounded-lg border border-border bg-background">
                    <Badge
                      variant={rec.priority === "High" ? "destructive" : rec.priority === "Medium" ? "default" : "secondary"}
                      className="text-xs shrink-0"
                    >
                      {rec.priority}
                    </Badge>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground">{rec.title}</p>
                      <p className="text-xs text-muted-foreground">{rec.impact}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between">
              <Button variant="outline" onClick={() => setShowAiOptView(false)} className="gap-2">
                <ArrowLeft className="h-4 w-4" /> Back to Process Steps
              </Button>

              {/* Opens Schedule dialog */}
              <button
                onClick={() => setShowScheduleDialog(true)}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold shadow-md shadow-violet-200 transition-all"
              >
                <CalendarClock className="h-4 w-4" />
                Schedule Batch <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* ══════════════════════════════════════════════════════════════════════
          SCHEDULE DATASET DIALOG
      ══════════════════════════════════════════════════════════════════════ */}
      <Dialog open={showScheduleDialog} onOpenChange={setShowScheduleDialog}>
        <DialogContent className="sm:max-w-md rounded-2xl">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold text-foreground">Schedule Dataset</DialogTitle>
            <DialogDescription className="text-sm text-muted-foreground">
              Configure when your dataset batch job should run.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-5 pt-1">
            {/* File info pill */}
            <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-violet-50 border border-violet-200">
              <div className="w-9 h-9 rounded-lg bg-violet-100 flex items-center justify-center shrink-0">
                <FileSpreadsheet className="h-4 w-4 text-violet-600" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-foreground truncate">MES_Core_Dataset.xlsx</p>
                <p className="text-xs text-muted-foreground uppercase tracking-wide">SAP</p>
              </div>
            </div>

            {/* Batch ID */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-foreground">Batch ID</label>
              <Input
                placeholder="Enter batch ID"
                value={batchId}
                onChange={(e) => setBatchId(e.target.value)}
                className="rounded-xl bg-muted/50"
              />
            </div>

            {/* Trigger Type */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-foreground">Trigger Type</label>
              <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-muted/50 border border-border">
                <div className="w-5 h-5 rounded-full border-2 border-violet-500 flex items-center justify-center shrink-0">
                  <div className="w-2.5 h-2.5 rounded-full bg-violet-500" />
                </div>
                <Clock className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium text-foreground">Time-based Schedule</span>
              </div>
            </div>

            {/* Frequency + Time */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-foreground">Frequency</label>
                <Select value={frequency} onValueChange={setFrequency}>
                  <SelectTrigger className="rounded-xl bg-muted/50">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="hourly">Hourly</SelectItem>
                    <SelectItem value="daily">Daily</SelectItem>
                    <SelectItem value="weekly">Weekly</SelectItem>
                    <SelectItem value="monthly">Monthly</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-foreground">Time</label>
                <Input
                  type="time"
                  value={scheduleTime}
                  onChange={(e) => setScheduleTime(e.target.value)}
                  className="rounded-xl bg-muted/50"
                />
              </div>
            </div>

            {/* Submit */}
            <div className="flex justify-end pt-1">
              <Button
                onClick={handleScheduleJob}
                className="bg-violet-600 hover:bg-violet-700 text-white rounded-xl px-6 font-semibold shadow-md shadow-violet-200"
              >
                Schedule Job
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}