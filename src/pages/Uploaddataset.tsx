
// import { useState, useMemo, useRef, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   Database,
//   Cloud,
//   X,
//   Eye,
//   EyeOff,
//   Folder,
//   FileSpreadsheet,
//   CheckCircle2,
//   ChevronRight,
//   ArrowRight,
//   ArrowLeft,
//   Loader2,
//   Wand2,
//   Columns,
//   Clock,
//   Search,
//   Play,
//   Edit,
//   AlertCircle,
//   Circle,
//   CalendarClock,
//   ChevronDown,
//   ChevronUp,
//   Lightbulb,
// } from "lucide-react";
// import { DashboardLayout } from "@/components/layout";
// import ProcessBatchView from "../pages/ProcessBatchView";
// import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
// import { Input } from "@/components/ui/input";
// import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
// import { useToast } from "@/hooks/use-toast";
// import { cn } from "@/lib/utils";

// // ─── Types ──────────────────────────────────────────────────────────────────────
// interface FileItem {
//   name: string;
//   size: string;
//   modified: string;
//   type: string;
//   source: "s3" | "sap";
// }

// interface Column {
//   name: string;
//   type: string;
// }

// interface Job {
//   batchId: string;
//   fileName: string;
//   source: "s3" | "sap";
//   createdAt: string;
//   lastRun: string | null;
//   status: "Created" | "Running" | "Completed" | "Failed";
//   frequency: string;
//   scheduleTime: string;
// }

// type StepStatus = "completed" | "running" | "not_started" | "failed";

// // ─── Static Data ─────────────────────────────────────────────────────────────────
// const S3_FILES: FileItem[] = [
//   { name: "MES_Core_Dataset.xlsx", size: "2.4 MB", modified: "2025-09-23", type: "xlsx", source: "s3" },
//   { name: "Batch_Summary_Q3.csv", size: "1.1 MB", modified: "2025-09-20", type: "csv", source: "s3" },
//   { name: "Process_Logs_Sept.xlsx", size: "3.8 MB", modified: "2025-09-18", type: "xlsx", source: "s3" },
//   { name: "Quality_Audit_2025.csv", size: "0.9 MB", modified: "2025-09-15", type: "csv", source: "s3" },
//   { name: "Equipment_Metrics.xlsx", size: "1.7 MB", modified: "2025-09-10", type: "xlsx", source: "s3" },
// ];

// const SAP_FILES: FileItem[] = [
//   { name: "SAP_Production_Orders.xlsx", size: "4.2 MB", modified: "2025-09-22", type: "xlsx", source: "sap" },
//   { name: "Material_Master_Data.csv", size: "2.0 MB", modified: "2025-09-19", type: "csv", source: "sap" },
//   { name: "Plant_Maintenance_Report.xlsx", size: "1.5 MB", modified: "2025-09-17", type: "xlsx", source: "sap" },
//   { name: "Inventory_Snapshot.csv", size: "0.7 MB", modified: "2025-09-12", type: "csv", source: "sap" },
// ];

// const ORIGINAL_COLUMNS: Column[] = [
//   { name: "batch_id", type: "INTEGER" },
//   { name: "product_name", type: "VARCHAR" },
//   { name: "product_id", type: "VARCHAR" },
//   { name: "plant_id", type: "VARCHAR" },
//   { name: "equipment_id", type: "VARCHAR" },
//   { name: "operator_id", type: "VARCHAR" },
//   { name: "batch_start_time", type: "DATETIME" },
//   { name: "batch_end_time", type: "DATETIME" },
//   { name: "process_step_name", type: "VARCHAR" },
//   { name: "actual_material_qty", type: "FLOAT" },
//   { name: "actual_output_qty", type: "FLOAT" },
//   { name: "planned_material_qty", type: "FLOAT" },
//   { name: "planned_output_qty", type: "FLOAT" },
//   { name: "actual_step_duration_minutes", type: "FLOAT" },
//   { name: "planned_step_duration_minutes", type: "FLOAT" },
//   { name: "temperature", type: "FLOAT" },
//   { name: "humidity", type: "FLOAT" },
//   { name: "yield_percentage", type: "FLOAT" },
//   { name: "deviation_flag", type: "BOOLEAN" },
//   { name: "quality_status", type: "VARCHAR" },
// ];

// const ENGINEERED_COLUMNS: Column[] = [
//   { name: "batch_duration_hours", type: "FLOAT" },
//   { name: "material_utilization_pct", type: "FLOAT" },
//   { name: "output_efficiency_ratio", type: "FLOAT" },
//   { name: "duration_variance_pct", type: "FLOAT" },
//   { name: "qty_variance", type: "FLOAT" },
//   { name: "step_hour_of_day", type: "INTEGER" },
//   { name: "step_day_of_week", type: "INTEGER" },
//   { name: "is_weekend_batch", type: "BOOLEAN" },
//   { name: "batch_shift", type: "VARCHAR" },
//   { name: "temp_humidity_index", type: "FLOAT" },
//   { name: "operator_experience_flag", type: "INTEGER" },
//   { name: "equipment_load_ratio", type: "FLOAT" },
//   { name: "rolling_avg_yield_7d", type: "FLOAT" },
//   { name: "yield_vs_plant_avg", type: "FLOAT" },
//   { name: "anomaly_score", type: "FLOAT" },
// ];

// const PROCESS_STEPS = [
//   { id: 1, label: "S1 — Granulation" },
//   { id: 2, label: "S2 — Compression" },
//   { id: 3, label: "S3 — Coating" },
//   { id: 4, label: "S4 — Mixing" },
//   { id: 5, label: "S5 — Blending" },
// ];

// // Mock process step metrics for the current dataset
// const PROCESS_STEP_METRICS = [
//   { step: "S1 — Granulation", output: 161.8, yield: 97.41 },
//   { step: "S2 — Compression", output: 187.4, yield: 97.60 },
//   { step: "S3 — Coating", output: 113.1, yield: 99.38 },
//   { step: "S4 — Mixing", output: 111.9, yield: 98.94 },
//   { step: "S5 — Blending", output: 111.3, yield: 99.46 },
// ];

// // Comparison table data (current vs planned)
// const COMPARISON_DATA = [
//   { param: "Output (kg)", actual: 163.3, planned: 154.65 },
//   { param: "Yield %", actual: 98.79, planned: 97.97 },
//   { param: "Duration (min)", actual: 282, planned: 250 },
//   { param: "Temperature (°C)", actual: 25.3, planned: 25 },
//   { param: "Humidity (%)", actual: 0, planned: 45 },
// ];

// // Golden batch options
// const GOLDEN_BATCH_OPTIONS = ["4001", "4002", "4003", "4004", "4005"];

// // Golden batch data per batch ID
// const GOLDEN_BATCH_DATA: Record<string, { output: number; yield: number; duration: number; temperature: number; humidity: number }> = {
//   "4001": { output: 188.9, yield: 99.11, duration: 186, temperature: 24, humidity: 0 },
//   "4002": { output: 194.5, yield: 98.28, duration: 318, temperature: 25.2, humidity: 44 },
//   "4003": { output: 194.5, yield: 98.28, duration: 186, temperature: 23.7, humidity: 0 },
//   "4004": { output: 162.8, yield: 96.67, duration: 324, temperature: 23.3, humidity: 41 },
//   "4005": { output: 181.3, yield: 96.80, duration: 330, temperature: 22.2, humidity: 0 },
// };

// const SEED_JOBS: Job[] = [
//   {
//     batchId: "4001",
//     fileName: "MES_Core_Dataset.xlsx",
//     source: "s3",
//     createdAt: "Feb 27, 2026, 12:48 PM",
//     lastRun: null,
//     status: "Created",
//     frequency: "Daily",
//     scheduleTime: "09:00",
//   },
//   {
//     batchId: "4002",
//     fileName: "Batch_Summary_Q3.csv",
//     source: "s3",
//     createdAt: "Feb 12, 2026, 12:13 PM",
//     lastRun: null,
//     status: "Created",
//     frequency: "Weekly",
//     scheduleTime: "10:00",
//   },
//   {
//     batchId: "4003",
//     fileName: "SAP_Production_Orders.xlsx",
//     source: "sap",
//     createdAt: "Feb 12, 2026, 11:36 AM",
//     lastRun: null,
//     status: "Created",
//     frequency: "Daily",
//     scheduleTime: "08:00",
//   },
//   {
//     batchId: "4004",
//     fileName: "Process_Logs_Sept.xlsx",
//     source: "s3",
//     createdAt: "Feb 5, 2026, 4:15 PM",
//     lastRun: null,
//     status: "Created",
//     frequency: "Monthly",
//     scheduleTime: "07:00",
//   },
//   {
//     batchId: "4005",
//     fileName: "Material_Master_Data.csv",
//     source: "sap",
//     createdAt: "Jan 28, 2026, 9:30 AM",
//     lastRun: "Jan 29, 2026, 10:00 AM",
//     status: "Completed",
//     frequency: "Daily",
//     scheduleTime: "09:00",
//   },
//   {
//     batchId: "4006",
//     fileName: "Quality_Audit_2025.csv",
//     source: "s3",
//     createdAt: "Jan 20, 2026, 2:45 PM",
//     lastRun: "Jan 21, 2026, 3:15 PM",
//     status: "Running",
//     frequency: "Weekly",
//     scheduleTime: "15:00",
//   },
//   {
//     batchId: "4007",
//     fileName: "Equipment_Metrics.xlsx",
//     source: "s3",
//     createdAt: "Jan 15, 2026, 8:00 AM",
//     lastRun: "Jan 16, 2026, 8:30 AM",
//     status: "Failed",
//     frequency: "Daily",
//     scheduleTime: "08:30",
//   },
// ];

// function getStepsForStatus(status: "Running" | "Completed" | "Failed", failedStep?: number): StepStatus[] {
//   if (status === "Completed") return ["completed", "completed", "completed", "completed", "completed"];
//   if (status === "Running") return ["completed", "completed", "running", "not_started", "not_started"];
//   const step = failedStep ?? 3;
//   return PROCESS_STEPS.map((_, i) => {
//     if (i < step - 1) return "completed";
//     if (i === step - 1) return "failed";
//     return "not_started";
//   });
// }

// // ─── Sub-components ──────────────────────────────────────────────────────────────

// function PasswordInput({
//   placeholder,
//   value,
//   onChange,
// }: {
//   placeholder: string;
//   value: string;
//   onChange: (v: string) => void;
// }) {
//   const [show, setShow] = useState(false);
//   return (
//     <div className="relative">
//       <input
//         type={show ? "text" : "password"}
//         placeholder={placeholder}
//         value={value}
//         onChange={(e) => onChange(e.target.value)}
//         className="w-full px-3 py-2 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring pr-10"
//       />
//       <button
//         type="button"
//         onClick={() => setShow(!show)}
//         className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
//       >
//         {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
//       </button>
//     </div>
//   );
// }

// function FileRow({ file, selected, onSelect }: { file: FileItem; selected: boolean; onSelect: () => void }) {
//   return (
//     <button
//       onClick={onSelect}
//       className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl border transition-all ${selected ? "border-violet-400 bg-violet-50" : "border-border hover:border-violet-200 hover:bg-muted/50"}`}
//     >
//       <FileSpreadsheet className={`h-5 w-5 shrink-0 ${selected ? "text-violet-600" : "text-muted-foreground"}`} />
//       <div className="text-left min-w-0 flex-1">
//         <p className={`text-sm font-medium truncate ${selected ? "text-violet-700" : "text-foreground"}`}>
//           {file.name}
//         </p>
//         <p className="text-xs text-muted-foreground">
//           {file.size} · {file.modified}
//         </p>
//       </div>
//       {selected && <CheckCircle2 className="h-5 w-5 text-violet-600 shrink-0" />}
//     </button>
//   );
// }

// function DataPreview({ fileName }: { fileName: string }) {
//   return (
//     <div className="mt-2">
//       <div className="flex items-start justify-center gap-0">
//         {/* Original Columns */}
//         <div className="w-60 shrink-0 rounded-xl border border-border bg-card shadow-sm">
//           <div className="flex items-center justify-between px-4 py-3 border-b border-border">
//             <Columns className="h-4 w-4 text-violet-500" />
//             <span className="text-sm font-semibold text-foreground">Original Columns</span>
//             <span className="text-xs font-medium text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
//               {ORIGINAL_COLUMNS.length}
//             </span>
//           </div>
//           <div className="max-h-64 overflow-y-auto p-2 space-y-1">
//             {ORIGINAL_COLUMNS.map((col) => (
//               <div
//                 key={col.name}
//                 className="flex items-center justify-between px-3 py-1.5 rounded-lg hover:bg-muted/60 transition-colors"
//               >
//                 <span className="text-xs font-medium text-foreground truncate">{col.name}</span>
//                 <span className="text-[10px] font-mono text-muted-foreground bg-muted px-1.5 py-0.5 rounded">
//                   {col.type}
//                 </span>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Arrow L */}
//         <div className="flex items-center self-center px-1">
//           <svg width="40" height="24" viewBox="0 0 40 24">
//             <defs>
//               <linearGradient id="gradA" x1="0%" y1="0%" x2="100%" y2="0%">
//                 <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.3" />
//                 <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.8" />
//               </linearGradient>
//             </defs>
//             <path d="M0 12 H30 L26 6 M30 12 L26 18" stroke="url(#gradA)" strokeWidth="2" fill="none" />
//           </svg>
//         </div>

//         {/* Center Dataset card */}
//         <div className="w-52 shrink-0 rounded-xl border-2 border-violet-300 bg-gradient-to-b from-violet-50 to-card shadow-md self-center">
//           <div className="flex flex-col items-center py-5 px-4">
//             <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500 to-violet-600 flex items-center justify-center shadow-lg shadow-violet-200 mb-3">
//               <FileSpreadsheet className="h-6 w-6 text-white" />
//             </div>
//             <p className="text-sm font-semibold text-foreground text-center leading-tight">{fileName}</p>
//           </div>
//           <div className="grid grid-cols-3 border-t border-border divide-x divide-border">
//             <div className="text-center py-3">
//               <p className="text-[10px] text-muted-foreground">Rows</p>
//               <p className="text-sm font-bold text-foreground">2,500</p>
//             </div>
//             <div className="text-center py-3">
//               <p className="text-[10px] text-muted-foreground">Cols</p>
//               <p className="text-sm font-bold text-foreground">{ORIGINAL_COLUMNS.length}</p>
//             </div>
//             <div className="text-center py-3">
//               <p className="text-[10px] text-muted-foreground">Status</p>
//               <p className="text-xs font-semibold text-emerald-600 flex items-center justify-center gap-0.5">
//                 <CheckCircle2 className="h-3 w-3" /> Ready
//               </p>
//             </div>
//           </div>
//         </div>

//         {/* Arrow R */}
//         <div className="flex items-center self-center px-1">
//           <svg width="40" height="24" viewBox="0 0 40 24">
//             <defs>
//               <linearGradient id="gradB" x1="0%" y1="0%" x2="100%" y2="0%">
//                 <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.3" />
//                 <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.8" />
//               </linearGradient>
//             </defs>
//             <path d="M0 12 H30 L26 6 M30 12 L26 18" stroke="url(#gradB)" strokeWidth="2" fill="none" />
//           </svg>
//         </div>

//         {/* Engineered Columns */}
//         <div className="w-60 shrink-0 rounded-xl border border-amber-200 bg-amber-50/30 shadow-sm">
//           <div className="flex items-center justify-between px-4 py-3 border-b border-amber-200">
//             <Wand2 className="h-4 w-4 text-amber-500" />
//             <span className="text-sm font-semibold text-foreground">Engineered</span>
//             <span className="text-xs font-medium text-amber-700 bg-amber-100 px-2 py-0.5 rounded-full">
//               +{ENGINEERED_COLUMNS.length}
//             </span>
//           </div>
//           <div className="max-h-64 overflow-y-auto p-2 space-y-1">
//             {ENGINEERED_COLUMNS.map((col) => (
//               <div
//                 key={col.name}
//                 className="flex items-center justify-between px-3 py-1.5 rounded-lg hover:bg-amber-50 transition-colors"
//               >
//                 <span className="text-xs font-medium text-foreground truncate">{col.name}</span>
//                 <span className="text-[10px] font-mono text-muted-foreground bg-amber-100 px-1.5 py-0.5 rounded">
//                   {col.type}
//                 </span>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* Legend */}
//       <div className="flex items-center justify-center gap-6 mt-4 text-xs text-muted-foreground">
//         <div className="flex items-center gap-1.5">
//           <div className="w-6 h-0.5 bg-violet-400 rounded-full" />
//           Source → Dataset
//         </div>
//         <div className="flex items-center gap-1.5">
//           <div className="w-6 h-0.5 bg-gradient-to-r from-violet-400 to-amber-400 rounded-full" />
//           Dataset → Feature Engineering
//         </div>
//       </div>
//     </div>
//   );
// }

// // ─── Main Component ──────────────────────────────────────────────────────────────
// export default function UploadDataset() {
//   const { toast } = useToast();
//   const navigate = useNavigate();
//   const batchesRef = useRef<HTMLDivElement>(null);
//   const previewRef = useRef<HTMLDivElement>(null);

//   // ── Source / Connection state
//   const [activeSource, setActiveSource] = useState<"s3" | "sap" | null>(null);
//   const [s3AccessKey, setS3AccessKey] = useState("");
//   const [s3SecretKey, setS3SecretKey] = useState("");
//   const [s3Region, setS3Region] = useState("ap-south-1");
//   const [sapApi, setSapApi] = useState("");
//   const [sapToken, setSapToken] = useState("");
//   const [connecting, setConnecting] = useState(false);
//   const [connected, setConnected] = useState(false);
//   const [selectedFile, setSelectedFile] = useState<FileItem | null>(null);
//   const [selectedItems, setSelectedItems] = useState<FileItem[]>([]);

//   // ── Preview state
//   const [showPreview, setShowPreview] = useState(false);

//   // ── Process View state
//   const [showProcessView, setShowProcessView] = useState(false);

//   // ── Schedule dialog state
//   const [showScheduleDialog, setShowScheduleDialog] = useState(false);
//   const [jobName, setJobName] = useState("");
//   const [frequency, setFrequency] = useState("daily");
//   const [scheduleTime, setScheduleTime] = useState("09:00");

//   // ── Batches table state
//   const [jobs, setJobs] = useState<Job[]>(SEED_JOBS);
//   const [showBatches, setShowBatches] = useState(false);
//   const [newBatchId, setNewBatchId] = useState<string | null>(null);
//   const [search, setSearch] = useState("");
//   const [startDate, setStartDate] = useState("");
//   const [endDate, setEndDate] = useState("");
//   const [statusFilter, setStatusFilter] = useState("all");
//   const [runningJobs, setRunningJobs] = useState<Set<string>>(new Set());
//   const [jobOutcomes, setJobOutcomes] = useState<Record<string, "Running" | "Completed" | "Failed">>({});
//   const [failedSteps, setFailedSteps] = useState<Record<string, number>>({});
//   const [viewJob, setViewJob] = useState<Job | null>(null);
//   const [editJob, setEditJob] = useState<Job | null>(null);
//   const [editFrequency, setEditFrequency] = useState("Daily");
//   const [editTime, setEditTime] = useState("09:00");
//   const [showAiOptModal, setShowAiOptModal] = useState(false);
//   const [showAiOpt, setShowAiOpt] = useState(false);

//   const files = activeSource === "s3" ? S3_FILES : SAP_FILES;

//   useEffect(() => {
//     if (window.location.hash === "#batches") {
//       setShowBatches(true);
//       setTimeout(() => {
//         batchesRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
//       }, 300);
//     }
//   }, []);

//   // ── Connection handlers
//   const handleConnect = () => {
//     setConnecting(true);
//     setTimeout(() => {
//       setConnecting(false);
//       setConnected(true);
//     }, 1500);
//   };

//   const handleSubmit = () => {
//     if (!selectedFile) return;
//     setSelectedItems((prev) => {
//       const exists = prev.find((f) => f.name === selectedFile.name && f.source === selectedFile.source);
//       if (exists) return prev;
//       return [...prev, selectedFile];
//     });
//     // setShowPreview(true);
//     setActiveSource(null);
//     setConnected(false);
//     setSelectedFile(null);
//   };

//   const removeSelectedItem = (name: string, source: string) => {
//     setSelectedItems((prev) => prev.filter((f) => !(f.name === name && f.source === source)));
//     if (selectedItems.length <= 1) setShowPreview(false);
//   };

//   const resetDialog = () => {
//     setActiveSource(null);
//     setConnected(false);
//     setSelectedFile(null);
//     setS3AccessKey("");
//     setS3SecretKey("");
//     setSapApi("");
//     setSapToken("");
//   };

//   // ── Schedule handler
//   const handleScheduleJob = () => {
//     const now = new Date();
//     const label = now.toLocaleString("en-US", {
//       month: "short",
//       day: "numeric",
//       year: "numeric",
//       hour: "numeric",
//       minute: "2-digit",
//       hour12: true,
//     });

//     // Generate next batch ID
//     const maxId = jobs.reduce((max, j) => Math.max(max, parseInt(j.batchId)), 4000);
//     const nextId = String(maxId + 1);

//     const newJob: Job = {
//       batchId: nextId,
//       fileName: selectedItems[0]?.name ?? "Unknown",
//       source: selectedItems[0]?.source ?? "s3",
//       createdAt: label,
//       lastRun: null,
//       status: "Created",
//       frequency,
//       scheduleTime,
//     };

//     setShowScheduleDialog(false);
//     setShowPreview(false);
//     setShowProcessView(false);
//     setSelectedItems([]);
//     setSelectedItems([]);
//     setJobName("");

//     toast({
//       title: "✅ Batch Scheduled Successfully",
//       description: `Batch ${nextId} has been added to your scheduled jobs.`,
//     });

//     // Navigate to All Batches (scheduled view)
//     setTimeout(() => {
//       navigate("/All Batches?view=scheduled");
//     }, 1500);
//   };

//   // ── Batch table helpers
//   const getEffectiveStatus = (job: Job): Job["status"] => {
//     if (runningJobs.has(job.batchId)) return "Running";
//     if (jobOutcomes[job.batchId]) return jobOutcomes[job.batchId];
//     return job.status;
//   };

//   const handleRun = (batchId: string) => {
//     setRunningJobs((prev) => new Set(prev).add(batchId));
//     const outcomes: Array<"Running" | "Completed" | "Failed"> = [
//       "Completed",
//       "Running",
//       "Failed",
//       "Completed",
//       "Completed",
//     ];
//     const outcome = outcomes[Math.floor(Math.random() * outcomes.length)];
//     setTimeout(() => {
//       setRunningJobs((prev) => {
//         const s = new Set(prev);
//         s.delete(batchId);
//         return s;
//       });
//       setJobOutcomes((prev) => ({ ...prev, [batchId]: outcome }));
//       if (outcome === "Failed") {
//         setFailedSteps((prev) => ({ ...prev, [batchId]: Math.floor(Math.random() * 3) + 2 }));
//       }
//     }, 3000);
//   };

//   const getStatusVariant = (status: Job["status"]) => {
//     switch (status) {
//       case "Created":
//         return "secondary";
//       case "Running":
//         return "default";
//       case "Completed":
//         return "default";
//       case "Failed":
//         return "destructive";
//       default:
//         return "secondary";
//     }
//   };

//   const getStatusDot = (status: Job["status"]) => {
//     switch (status) {
//       case "Created":
//         return "bg-slate-400";
//       case "Running":
//         return "bg-blue-500 animate-pulse";
//       case "Completed":
//         return "bg-emerald-500";
//       case "Failed":
//         return "bg-red-500";
//     }
//   };

//   const getStepIcon = (status: StepStatus) => {
//     switch (status) {
//       case "completed":
//         return <CheckCircle2 className="h-6 w-6 text-emerald-500" />;
//       case "running":
//         return <Loader2 className="h-6 w-6 text-blue-500 animate-spin" />;
//       case "failed":
//         return <AlertCircle className="h-6 w-6 text-destructive" />;
//       case "not_started":
//         return <Circle className="h-6 w-6 text-muted-foreground/40" />;
//     }
//   };

//   const getStepLabel = (status: StepStatus) => {
//     switch (status) {
//       case "completed":
//         return "Completed";
//       case "running":
//         return "In Progress";
//       case "failed":
//         return "Failed";
//       case "not_started":
//         return "Not Started";
//     }
//   };

//   const getStepBadgeClass = (status: StepStatus) => {
//     switch (status) {
//       case "completed":
//         return "bg-emerald-100 text-emerald-700 border-emerald-200";
//       case "running":
//         return "bg-blue-100 text-blue-700 border-blue-200";
//       case "failed":
//         return "bg-red-100 text-red-700 border-red-200";
//       case "not_started":
//         return "bg-muted text-muted-foreground border-border";
//     }
//   };

//   const filteredJobs = useMemo(() => {
//     return jobs.filter((job) => {
//       if (
//         search &&
//         !job.batchId.toLowerCase().includes(search.toLowerCase()) &&
//         !job.fileName.toLowerCase().includes(search.toLowerCase())
//       )
//         return false;
//       if (statusFilter !== "all" && job.status !== statusFilter) return false;
//       return true;
//     });
//   }, [jobs, search, statusFilter, startDate, endDate]);

//   const viewJobStatus = viewJob ? getEffectiveStatus(viewJob) : "Created";
//   const viewSteps =
//     viewJob && viewJobStatus !== "Created"
//       ? getStepsForStatus(viewJobStatus as "Running" | "Completed" | "Failed", failedSteps[viewJob.batchId])
//       : null;

//   // ── Scheduled count badge
//   const scheduledCount = jobs.length;

//   return (
//     <DashboardLayout>
//       <div className="max-w-6xl mx-auto space-y-8 pb-16">
//         {/* ── Page Header ─────────────────────────────────────────────────────── */}
//         <div className="flex items-start justify-between">
//           <div>
//             <h1 className="text-3xl font-bold text-foreground">Upload Dataset</h1>
//             <p className="text-muted-foreground mt-1">
//               Connect to your data source, preview features, and schedule batch jobs — all in one place.
//             </p>
//           </div>

//           {/* <button
//   onClick={() => {
//     setShowBatches(true);
//     setTimeout(() => {
//       batchesRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
//     }, 300);
//   }}
//   className="flex items-center gap-2 px-4 py-2 rounded-xl border border-violet-200 bg-violet-50 hover:bg-violet-100 text-violet-700 text-sm font-semibold transition-all"
// >
//   <CalendarClock className="h-4 w-4" />
//   Scheduled Batches
//   <span className="bg-violet-600 text-white text-xs rounded-full px-2 py-0.5 font-bold">{scheduledCount}</span>
// </button> */}
//         </div>

//         {/* ══════════════════════════════════════════════════════════════════════
//             STAGE 1 — SELECT SOURCE + SELECTED ITEMS
//         ══════════════════════════════════════════════════════════════════════ */}

//         <div className="space-y-6">
//           {/* Source Cards */}
//           <div className=" bg-card rounded-2xl border border-border p-6">
//             <div className="flex items-center gap-2 mb-4">
//               <h2 className="text-lg font-semibold text-foreground">Select a Source</h2>
//             </div>
//             <div className="grid grid-cols-2 gap-4">
//               <button
//                 onClick={() => {
//                   setActiveSource("s3");
//                   setConnected(false);
//                   setSelectedFile(null);
//                 }}
//                 className="group bg-card rounded-2xl border border-border p-5 flex flex-col items-center gap-3 hover:border-violet-400 hover:shadow-lg hover:shadow-violet-100 transition-all duration-200"
//               >
//                 <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-400 to-orange-500 flex items-center justify-center shadow-lg shadow-orange-200 group-hover:scale-105 transition-transform">
//                   <Cloud className="h-6 w-6 text-white" />
//                 </div>
//                 <div className="text-center">
//                   <p className="text-sm font-semibold text-foreground">Amazon S3</p>
//                   <p className="text-xs text-muted-foreground">Cloud Storage</p>
//                 </div>
//                 <span className="text-xs font-medium text-violet-600 flex items-center gap-1">
//                   Connect <ChevronRight className="h-3 w-3" />
//                 </span>
//               </button>

//               <button
//                 onClick={() => {
//                   setActiveSource("sap");
//                   setConnected(false);
//                   setSelectedFile(null);
//                 }}
//                 className="group bg-card rounded-2xl border border-border p-5 flex flex-col items-center gap-3 hover:border-violet-400 hover:shadow-lg hover:shadow-violet-100 transition-all duration-200"
//               >
//                 <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shadow-lg shadow-blue-200 group-hover:scale-105 transition-transform">
//                   <Database className="h-6 w-6 text-white" />
//                 </div>
//                 <div className="text-center">
//                   <p className="text-sm font-semibold text-foreground">SAP</p>
//                   <p className="text-xs text-muted-foreground">Database</p>
//                 </div>
//                 <span className="text-xs font-medium text-violet-600 flex items-center gap-1">
//                   Connect <ChevronRight className="h-3 w-3" />
//                 </span>
//               </button>
//             </div>
//           </div>

//           {/* Selected Items */}
//           {selectedItems.length > 0 && (
//             <div className="bg-card rounded-2xl border border-border p-6">
//               <div className="flex items-center gap-2 mb-4">
//                 <h2 className="text-lg font-semibold text-foreground">Selected Items</h2>
//                 {selectedItems.length > 0 && (
//                   <span className="ml-auto text-xs font-semibold text-violet-600 bg-violet-100 px-2 py-0.5 rounded-full">
//                     {selectedItems.length} file{selectedItems.length > 1 ? "s" : ""}
//                   </span>
//                 )}
//               </div>

//               <div>
//                 {selectedItems.length === 0 ? (
//                   <div className="flex flex-col items-center justify-center h-32 text-center text-muted-foreground">
//                     <Folder className="h-9 w-9 mx-auto mb-2 opacity-30" />
//                     <p className="text-sm font-medium">No files selected yet</p>
//                     <p className="text-xs mt-1">Connect a source and pick a file</p>
//                   </div>
//                 ) : (
//                   <div className="space-y-2">
//                     {selectedItems.map((item) => (
//                       <div
//                         key={`${item.source}-${item.name}`}
//                         className="flex items-center gap-3 px-4 py-3 rounded-xl bg-muted/50 border border-border"
//                       >
//                         <div className="w-8 h-8 rounded-lg bg-violet-100 flex items-center justify-center shrink-0">
//                           <FileSpreadsheet className="h-4 w-4 text-violet-600" />
//                         </div>
//                         <div className="flex-1 min-w-0">
//                           <p className="text-sm font-medium text-foreground truncate">{item.name}</p>
//                           <span className="text-[10px] uppercase font-semibold text-muted-foreground">
//                             {item.source === "s3" ? "Amazon S3" : "SAP"}
//                           </span>
//                         </div>
//                         <button
//                           onClick={() => removeSelectedItem(item.name, item.source)}
//                           className="p-1 rounded-md hover:bg-muted text-muted-foreground hover:text-foreground transition-colors shrink-0"
//                         >
//                           <X className="h-4 w-4" />
//                         </button>
//                       </div>
//                     ))}
//                   </div>
//                 )}
//               </div>
//             </div>
//           )}
//           {selectedItems.length > 0 && !showPreview && (
//             <div className="flex justify-end mt-4">
//               <button
//                 onClick={() => setShowPreview(true)}
//                 className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold shadow-md shadow-violet-200 transition-all"
//               >
//                 <Eye className="h-4 w-4" /> Preview Data
//               </button>
//             </div>
//           )}
//         </div>

//         {/* ══════════════════════════════════════════════════════════════════════
//             STAGE 2 — DATA PREVIEW (slide-in)
//         ══════════════════════════════════════════════════════════════════════ */}
//         <div
//           ref={previewRef}
//           style={{
//             maxHeight: showPreview ? "700px" : "0px",
//             opacity: showPreview ? 1 : 0,
//             overflow: "hidden",
//             transition: "max-height 0.5s cubic-bezier(0.4,0,0.2,1), opacity 0.4s ease",
//           }}
//         >
//           <div className="bg-card rounded-2xl border border-border p-6">
//             <div className="flex items-center justify-between mb-5">
//               <div className="flex items-center gap-2">
//                 <div>
//                   <h2 className="text-lg font-semibold text-foreground">Data Preview</h2>
//                   <p className="text-xs text-muted-foreground">
//                     Original columns · Dataset · Feature-engineered columns
//                   </p>
//                 </div>
//               </div>
//               <div className="flex items-center gap-3">
//                 <button
//                   onClick={() => setShowPreview(false)}
//                   className="p-2 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
//                 >
//                   <X className="h-4 w-4" />
//                 </button>
//                 <button
//                   onClick={() => {
//                     setShowPreview(false);
//                     // setShowProcessView(true);
//                     navigate("/ProcessBatchView")
//                   }}
//                   disabled={selectedItems.length === 0}
//                   className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold shadow-md shadow-violet-200 transition-all"
//                 >
//                   <CalendarClock className="h-4 w-4" />
//                   Process Dataset <ArrowRight className="h-4 w-4" />
//                 </button>
//               </div>
//             </div>
//             <DataPreview fileName={selectedItems[0]?.name ?? "Dataset"} />
//           </div>
//         </div>

//         {/* ══════════════════════════════════════════════════════════════════════
//             STAGE 2.5 — PROCESS VIEW (inline, replaces dialog)
//         ══════════════════════════════════════════════════════════════════════ */}
//         {showProcessView && (
//           <ProcessBatchView
//             onBack={() => {
//               setShowProcessView(false);
//               setShowPreview(true);
//             }}
//             onSchedule={() => setShowScheduleDialog(true)}
//           />
//         )}

//         {/* ══════════════════════════════════════════════════════════════════════
//             STAGE 3 — SCHEDULED BATCHES TABLE (slide-in)
//         ══════════════════════════════════════════════════════════════════════ */}
//         <div
//           id="batches"
//           ref={batchesRef}
//           style={{
//             maxHeight: showBatches ? "1200px" : "0px",
//             opacity: showBatches ? 1 : 0,
//             overflow: "hidden",
//             transition: "max-height 0.6s cubic-bezier(0.4,0,0.2,1), opacity 0.5s ease",
//           }}
//         >
//           <div className="bg-card rounded-2xl border border-border p-6 space-y-5">
//             {/* Section header */}
//             <div className="flex items-center justify-between">
//               <div className="flex items-center gap-2">
//                 <div>
//                   <h2 className="text-lg font-semibold text-foreground">Scheduled Batches</h2>
//                   <p className="text-xs text-muted-foreground">Manage and monitor your batch processing jobs</p>
//                 </div>
//               </div>
//             </div>

//             {/* Filters */}
//             <div className="flex items-end gap-3 flex-wrap">
//               <div className="flex-1 min-w-[200px] relative">
//                 <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
//                 <Input
//                   placeholder="Search by batch ID or filename…"
//                   value={search}
//                   onChange={(e) => setSearch(e.target.value)}
//                   className="pl-10"
//                 />
//               </div>
//               <div>
//                 <label className="block text-xs font-medium text-muted-foreground mb-1">Start Date</label>
//                 <Input
//                   type="date"
//                   value={startDate}
//                   onChange={(e) => setStartDate(e.target.value)}
//                   className="w-[160px]"
//                 />
//               </div>
//               <div>
//                 <label className="block text-xs font-medium text-muted-foreground mb-1">End Date</label>
//                 <Input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} className="w-[160px]" />
//               </div>
//               <div>
//                 <label className="block text-xs font-medium text-muted-foreground mb-1">Status</label>
//                 <Select value={statusFilter} onValueChange={setStatusFilter}>
//                   <SelectTrigger className="w-[150px]">
//                     <SelectValue placeholder="All Statuses" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     <SelectItem value="all">All Statuses</SelectItem>
//                     <SelectItem value="Created">Created</SelectItem>
//                     <SelectItem value="Running">Running</SelectItem>
//                     <SelectItem value="Completed">Completed</SelectItem>
//                     <SelectItem value="Failed">Failed</SelectItem>
//                   </SelectContent>
//                 </Select>
//               </div>
//               <Button
//                 variant="outline"
//                 onClick={() => {
//                   setSearch("");
//                   setStartDate("");
//                   setEndDate("");
//                   setStatusFilter("all");
//                 }}
//               >
//                 Clear
//               </Button>
//             </div>

//             {/* Table */}
//             <div className="rounded-xl border border-border overflow-hidden">
//               <Table>
//                 <TableHeader>
//                   <TableRow className="bg-muted/50">
//                     <TableHead className="font-semibold">Batch ID</TableHead>
//                     <TableHead className="font-semibold">File</TableHead>
//                     <TableHead className="font-semibold">Source</TableHead>
//                     <TableHead className="font-semibold">Created At</TableHead>
//                     <TableHead className="font-semibold">Last Run</TableHead>
//                     <TableHead className="font-semibold">Status</TableHead>
//                     <TableHead className="font-semibold text-right">Actions</TableHead>
//                   </TableRow>
//                 </TableHeader>
//                 <TableBody>
//                   {filteredJobs.length === 0 ? (
//                     <TableRow>
//                       <TableCell colSpan={7} className="text-center py-12 text-muted-foreground">
//                         No jobs found matching your filters.
//                       </TableCell>
//                     </TableRow>
//                   ) : (
//                     filteredJobs.map((job) => {
//                       const effectiveStatus = getEffectiveStatus(job);
//                       const isNew = job.batchId === newBatchId;
//                       return (
//                         <TableRow
//                           key={job.batchId}
//                           className="hover:bg-muted/30 transition-colors"
//                           style={{
//                             backgroundColor: isNew ? "rgb(237 233 254)" : undefined,
//                             transition: "background-color 2s ease",
//                           }}
//                         >
//                           <TableCell className="font-semibold text-foreground">{job.batchId}</TableCell>
//                           <TableCell className="text-muted-foreground max-w-[180px] truncate text-sm">
//                             {job.fileName}
//                           </TableCell>
//                           <TableCell>
//                             <span
//                               className={`text-xs font-semibold px-2 py-0.5 rounded-full ${job.source === "s3" ? "bg-orange-100 text-orange-700" : "bg-blue-100 text-blue-700"}`}
//                             >
//                               {job.source === "s3" ? "S3" : "SAP"}
//                             </span>
//                           </TableCell>
//                           <TableCell className="text-muted-foreground text-sm">{job.createdAt}</TableCell>
//                           <TableCell className="text-muted-foreground text-sm">{job.lastRun ?? "—"}</TableCell>
//                           <TableCell>
//                             <div className="flex items-center gap-2">
//                               <span className={`w-2 h-2 rounded-full shrink-0 ${getStatusDot(effectiveStatus)}`} />
//                               <Badge variant={getStatusVariant(effectiveStatus)} className="rounded-full px-3">
//                                 {effectiveStatus}
//                               </Badge>
//                             </div>
//                           </TableCell>
//                           <TableCell className="text-right">
//                             <div className="flex items-center justify-end gap-1.5">
//                               <button
//                                 onClick={() => handleRun(job.batchId)}
//                                 className="p-2 rounded-full bg-violet-100 text-violet-600 hover:bg-violet-200 transition-colors"
//                                 title="Run"
//                               >
//                                 {runningJobs.has(job.batchId) ? (
//                                   <Loader2 className="h-4 w-4 animate-spin" />
//                                 ) : (
//                                   <Play className="h-4 w-4" />
//                                 )}
//                               </button>
//                               <button
//                                 onClick={() => setViewJob(job)}
//                                 className="p-2 rounded-full hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
//                                 title="View"
//                               >
//                                 <Eye className="h-4 w-4" />
//                               </button>
//                               <button
//                                 onClick={() => {
//                                   setEditJob(job);
//                                   setEditFrequency(job.frequency);
//                                   setEditTime(job.scheduleTime);
//                                 }}
//                                 className="p-2 rounded-full hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
//                                 title="Edit"
//                               >
//                                 <Edit className="h-4 w-4" />
//                               </button>
//                             </div>
//                           </TableCell>
//                         </TableRow>
//                       );
//                     })
//                   )}
//                 </TableBody>
//               </Table>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* ── Connection Dialog ─────────────────────────────────────────────────── */}
//       {activeSource && (
//         <div className="fixed inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm z-50">
//           <div className="bg-card rounded-2xl shadow-2xl w-full max-w-[550px] border border-border">
//             <div className="flex items-center justify-between px-6 pt-6 pb-4">
//               <div className="flex items-center gap-3">
//                 <div
//                   className={`w-10 h-10 rounded-xl flex items-center justify-center shadow-md ${activeSource === "s3" ? "bg-gradient-to-br from-orange-400 to-orange-500 shadow-orange-200" : "bg-gradient-to-br from-blue-500 to-blue-600 shadow-blue-200"}`}
//                 >
//                   {activeSource === "s3" ? (
//                     <Cloud className="h-5 w-5 text-white" />
//                   ) : (
//                     <Database className="h-5 w-5 text-white" />
//                   )}
//                 </div>
//                 <div>
//                   <h3 className="text-base font-semibold text-foreground">
//                     {activeSource === "s3" ? "Connect to Amazon S3" : "Connect to SAP"}
//                   </h3>
//                   <p className="text-xs text-muted-foreground">Enter your credentials to proceed</p>
//                 </div>
//               </div>
//               <button
//                 onClick={resetDialog}
//                 className="p-1.5 rounded-lg hover:bg-muted text-muted-foreground transition-colors"
//               >
//                 <X className="h-4 w-4" />
//               </button>
//             </div>

//             <div className="px-6 pb-6">
//               {!connected ? (
//                 <div className="space-y-4">
//                   {activeSource === "s3" ? (
//                     <>
//                       <div>
//                         <label className="block text-xs font-medium text-foreground mb-1.5">AWS Access Key ID</label>
//                         <PasswordInput
//                           placeholder="AKIAIOSFODNN7EXAMPLE"
//                           value={s3AccessKey}
//                           onChange={setS3AccessKey}
//                         />
//                       </div>
//                       <div>
//                         <label className="block text-xs font-medium text-foreground mb-1.5">
//                           AWS Secret Access Key
//                         </label>
//                         <PasswordInput
//                           placeholder="wJalrXUtnFEMI/K7MDENG/bPxRfi"
//                           value={s3SecretKey}
//                           onChange={setS3SecretKey}
//                         />
//                       </div>
//                       <div>
//                         <label className="block text-xs font-medium text-foreground mb-1.5">Region</label>
//                         <input
//                           value={s3Region}
//                           onChange={(e) => setS3Region(e.target.value)}
//                           className="w-full px-3 py-2 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
//                         />
//                       </div>
//                     </>
//                   ) : (
//                     <>
//                       <div>
//                         <label className="block text-xs font-medium text-foreground mb-1.5">API Endpoint</label>
//                         <input
//                           placeholder="https://sap.company.com/api"
//                           value={sapApi}
//                           onChange={(e) => setSapApi(e.target.value)}
//                           className="w-full px-3 py-2 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
//                         />
//                       </div>
//                       <div>
//                         <label className="block text-xs font-medium text-foreground mb-1.5">Access Token</label>
//                         <PasswordInput placeholder="Bearer token…" value={sapToken} onChange={setSapToken} />
//                       </div>
//                     </>
//                   )}
//                   <div className="flex justify-end gap-3 pt-2">
//                     <button
//                       onClick={resetDialog}
//                       className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
//                     >
//                       Cancel
//                     </button>
//                     <button
//                       onClick={handleConnect}
//                       className="px-5 py-2 rounded-lg bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold shadow-md shadow-violet-200 transition-all flex items-center gap-2"
//                     >
//                       {connecting ? (
//                         <>
//                           <Loader2 className="h-4 w-4 animate-spin" /> Connecting…
//                         </>
//                       ) : (
//                         "Connect"
//                       )}
//                     </button>
//                   </div>
//                 </div>
//               ) : (
//                 <div className="space-y-4">
//                   <div className="flex items-center gap-2 text-emerald-600 text-sm font-medium">
//                     <CheckCircle2 className="h-4 w-4" />
//                     Connected successfully
//                     <span className="ml-auto text-xs text-muted-foreground font-mono">📁 mes-manufacturing-data</span>
//                   </div>
//                   <div>
//                     <p className="text-sm font-medium text-foreground mb-3">Available Files</p>
//                     <div className="space-y-2 max-h-60 overflow-y-auto">
//                       {files.map((file) => (
//                         <FileRow
//                           key={file.name}
//                           file={file}
//                           selected={selectedFile?.name === file.name}
//                           onSelect={() => setSelectedFile(file)}
//                         />
//                       ))}
//                     </div>
//                   </div>
//                   <div className="flex justify-end gap-3 pt-2">
//                     <button
//                       onClick={resetDialog}
//                       className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
//                     >
//                       Cancel
//                     </button>
//                     <button
//                       onClick={handleSubmit}
//                       disabled={!selectedFile}
//                       className="px-5 py-2 rounded-lg bg-violet-600 hover:bg-violet-700 disabled:opacity-50 text-white text-sm font-semibold shadow-md shadow-violet-200 transition-all flex items-center gap-2"
//                     >
//                       Submit <ArrowRight className="h-4 w-4" />
//                     </button>
//                   </div>
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>
//       )}

//       {/* ── Schedule Dialog ───────────────────────────────────────────────────── */}
//       <Dialog open={showScheduleDialog} onOpenChange={setShowScheduleDialog}>
//         <DialogContent className="sm:max-w-md">
//           <DialogHeader>
//             <DialogTitle className="text-xl font-bold">Schedule Dataset</DialogTitle>
//             <DialogDescription>Configure when your dataset batch job should run.</DialogDescription>
//           </DialogHeader>
//           <div className="space-y-5 pt-2">
//             {selectedItems[0] && (
//               <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-violet-50 border border-violet-200">
//                 <div className="w-8 h-8 rounded-lg bg-violet-100 flex items-center justify-center shrink-0">
//                   <FileSpreadsheet className="h-4 w-4 text-violet-600" />
//                 </div>
//                 <div className="min-w-0">
//                   <p className="text-sm font-semibold text-foreground truncate">{selectedItems[0].name}</p>
//                   <p className="text-xs text-muted-foreground uppercase">
//                     {selectedItems[0].source === "s3" ? "Amazon S3" : "SAP"}
//                   </p>
//                 </div>
//               </div>
//             )}
//             <div className="space-y-2">
//               <label className="text-sm font-semibold text-foreground">Batch ID</label>
//               <Input
//                 placeholder="Enter batch ID"
//                 value={jobName}
//                 onChange={(e) => setJobName(e.target.value)}
//                 className="rounded-xl bg-muted/50"
//               />
//             </div>
//             <div className="space-y-2">
//               <label className="text-sm font-semibold text-foreground">Trigger Type</label>
//               <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-muted/50 border border-border">
//                 <div className="w-5 h-5 rounded-full border-2 border-violet-500 flex items-center justify-center">
//                   <div className="w-2.5 h-2.5 rounded-full bg-violet-500" />
//                 </div>
//                 <Clock className="h-4 w-4 text-muted-foreground" />
//                 <span className="text-sm font-medium text-foreground">Time-based Schedule</span>
//               </div>
//             </div>
//             <div className="grid grid-cols-2 gap-4">
//               <div className="space-y-2">
//                 <label className="text-sm font-semibold text-foreground">Frequency</label>
//                 <Select value={frequency} onValueChange={setFrequency}>
//                   <SelectTrigger className="rounded-xl bg-muted/50">
//                     <SelectValue />
//                   </SelectTrigger>
//                   <SelectContent>
//                     <SelectItem value="hourly">Hourly</SelectItem>
//                     <SelectItem value="daily">Daily</SelectItem>
//                     <SelectItem value="weekly">Weekly</SelectItem>
//                     <SelectItem value="monthly">Monthly</SelectItem>
//                   </SelectContent>
//                 </Select>
//               </div>
//               <div className="space-y-2">
//                 <label className="text-sm font-semibold text-foreground">Time</label>
//                 <Input
//                   type="time"
//                   value={scheduleTime}
//                   onChange={(e) => setScheduleTime(e.target.value)}
//                   className="rounded-xl bg-muted/50"
//                 />
//               </div>
//             </div>
//             <div className="flex justify-end pt-2">
//               <Button
//                 onClick={handleScheduleJob}
//                 className="bg-violet-600 hover:bg-violet-700 text-white rounded-xl px-6 font-semibold"
//               >
//                 Schedule Job
//               </Button>
//             </div>
//           </div>
//         </DialogContent>
//       </Dialog>

//       {/* ── View Process Steps Dialog ─────────────────────────────────────────── */}
//       <Dialog open={!!viewJob} onOpenChange={(open) => !open && setViewJob(null)}>
//         <DialogContent className="sm:max-w-lg">
//           <DialogHeader>
//             <DialogTitle>Process Steps — Batch {viewJob?.batchId}</DialogTitle>
//             <DialogDescription>
//               Status:{" "}
//               <Badge variant={getStatusVariant(viewJobStatus)} className="rounded-full px-3 ml-1">
//                 {viewJobStatus}
//               </Badge>
//             </DialogDescription>
//           </DialogHeader>
//           <div className="space-y-1 mt-2">
//             {viewJobStatus === "Created" ? (
//               <p className="text-muted-foreground text-sm text-center py-8">
//                 This batch has not been run yet. Click the Run button to start processing.
//               </p>
//             ) : (
//               viewSteps &&
//               PROCESS_STEPS.map((step, i) => {
//                 const stepStatus = viewSteps[i];
//                 const isLast = i === PROCESS_STEPS.length - 1;
//                 return (
//                   <div key={step.id} className="flex items-start gap-4">
//                     <div className="flex flex-col items-center">
//                       {getStepIcon(stepStatus)}
//                       {!isLast && (
//                         <div
//                           className={`w-0.5 h-8 ${
//                             stepStatus === "completed"
//                               ? "bg-emerald-300"
//                               : stepStatus === "running"
//                                 ? "bg-blue-300"
//                                 : stepStatus === "failed"
//                                   ? "bg-destructive/30"
//                                   : "bg-border"
//                           }`}
//                         />
//                       )}
//                     </div>
//                     <div
//                       className={`flex-1 flex items-center justify-between pb-6 ${stepStatus === "not_started" ? "opacity-40" : ""}`}
//                     >
//                       <span
//                         className={`font-medium text-sm ${stepStatus === "not_started" ? "text-muted-foreground" : "text-foreground"}`}
//                       >
//                         {step.label}
//                       </span>
//                       <span
//                         className={`text-xs px-2.5 py-0.5 rounded-full border font-medium ${getStepBadgeClass(stepStatus)}`}
//                       >
//                         {getStepLabel(stepStatus)}
//                       </span>
//                     </div>
//                   </div>
//                 );
//               })
//             )}
//           </div>
//         </DialogContent>
//       </Dialog>

//       {/* ── Edit Batch Modal ──────────────────────────────────────────────────── */}
//       {editJob && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
//           <div className="bg-background rounded-2xl shadow-xl w-full max-w-md p-6 space-y-5 border border-border">
//             <div className="flex items-start justify-between">
//               <div>
//                 <h2 className="text-xl font-semibold text-foreground">Edit Batch</h2>
//                 <p className="text-sm text-muted-foreground mt-0.5">Adjust frequency and timing for this batch.</p>
//               </div>
//               <button onClick={() => setEditJob(null)} className="p-1 rounded-full hover:bg-muted transition-colors">
//                 <X className="h-5 w-5 text-muted-foreground" />
//               </button>
//             </div>
//             <div className="space-y-1">
//               <label className="text-xs font-medium text-muted-foreground">Batch ID</label>
//               <Input value={editJob.batchId} disabled className="bg-muted" />
//             </div>
//             <div className="space-y-1">
//               <label className="text-xs font-medium text-muted-foreground">Trigger Type</label>
//               <div className="flex items-center gap-2 px-3 py-2 rounded-lg border border-border bg-muted/40 text-sm text-foreground">
//                 <span className="text-base">⏱</span> Time-based Schedule
//               </div>
//             </div>
//             <div className="flex gap-4">
//               <div className="flex-1 space-y-1">
//                 <label className="text-xs font-medium text-muted-foreground">Frequency</label>
//                 <Select value={editFrequency} onValueChange={setEditFrequency}>
//                   <SelectTrigger>
//                     <SelectValue />
//                   </SelectTrigger>
//                   <SelectContent>
//                     <SelectItem value="Hourly">Hourly</SelectItem>
//                     <SelectItem value="Daily">Daily</SelectItem>
//                     <SelectItem value="Weekly">Weekly</SelectItem>
//                     <SelectItem value="Monthly">Monthly</SelectItem>
//                   </SelectContent>
//                 </Select>
//               </div>
//               <div className="flex-1 space-y-1">
//                 <label className="text-xs font-medium text-muted-foreground">Time</label>
//                 <Input type="time" value={editTime} onChange={(e) => setEditTime(e.target.value)} />
//               </div>
//             </div>
//             <div className="pt-2">
//               <Button
//                 className="w-full bg-violet-600 hover:bg-violet-700 text-white"
//                 onClick={() => {
//                   setJobs((prev) =>
//                     prev.map((j) =>
//                       j.batchId === editJob.batchId ? { ...j, frequency: editFrequency, scheduleTime: editTime } : j,
//                     ),
//                   );
//                   setEditJob(null);
//                   toast({ title: "Batch Updated", description: `Batch ${editJob.batchId} schedule updated.` });
//                 }}
//               >
//                 Save Changes
//               </Button>
//             </div>
//           </div>
//         </div>
//       )}
//       {showAiOptModal && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
//           <div className="bg-background rounded-2xl shadow-xl w-full max-w-[580px] border border-border max-h-[90vh] overflow-y-auto">
//             {/* Header */}
//             <div className="flex items-center justify-between px-6 pt-6 pb-4">
//               <h2 className="text-base font-bold text-foreground uppercase tracking-wide">
//                 Comparison with Planned & Deviation
//               </h2>
//               <button
//                 onClick={() => {
//                   setShowAiOptModal(false);
//                   setShowAiOpt(false);
//                 }}
//                 className="p-1.5 rounded-lg hover:bg-muted text-muted-foreground transition-colors"
//               >
//                 <X className="h-4 w-4" />
//               </button>
//             </div>

//             {/* Table */}
//             <div className="px-6">
//               <div className="rounded-xl border border-border overflow-hidden">
//                 <Table>
//                   <TableHeader>
//                     <TableRow className="bg-muted/30">
//                       <TableHead className="font-semibold  ">Parameter</TableHead>
//                       <TableHead className="font-semibold">Current</TableHead>
//                       <TableHead className="font-semibold ">Planned</TableHead>
//                       <TableHead className="font-semibold ">Deviation %</TableHead>
//                     </TableRow>
//                   </TableHeader>
//                   <TableBody>
//                     {[
//                       { param: "Output (kg)", actual: 163.3, planned: 154.65 },
//                       { param: "Yield %", actual: 98.79, planned: 97.97 },
//                       { param: "Duration (min)", actual: 282, planned: 250 },
//                       { param: "Temperature (°C)", actual: 25.3, planned: 25 },
//                       { param: "Humidity (%)", actual: 0, planned: 45 },
//                     ].map((row) => {
//                       const devPct =
//                         row.planned !== 0 ? +(((row.actual - row.planned) / row.planned) * 100).toFixed(2) : -100;
//                       const isNeg = devPct < 0;
//                       return (
//                         <TableRow key={row.param} className="hover:bg-muted/20">
//                           <TableCell className="text-sm font-medium ">{row.param}</TableCell>
//                           <TableCell className="text-sm font-semibold ">{row.actual}</TableCell>
//                           <TableCell className="text-sm font-semibold ">{row.planned}</TableCell>
//                           <TableCell
//                             className={`text-sm font-semibold ${isNeg ? "text-orange-500" : "text-orange-400"}`}
//                           >
//                             {devPct > 0 ? `+${devPct}%` : `${devPct}%`}
//                           </TableCell>
//                         </TableRow>
//                       );
//                     })}
//                   </TableBody>
//                 </Table>
//               </div>
//             </div>

//             {/* AI Optimization Panel (toggle) */}
//             {showAiOpt && (
//               <div className="mx-6 mt-4 rounded-xl border border-amber-200 bg-amber-50/60 p-4">
//                 <div className="flex items-center gap-2 mb-2">
//                   <span className="text-amber-500 text-lg">💡</span>
//                   <span className="text-sm font-bold text-foreground">AI Optimization Suggestion</span>
//                 </div>
//                 <p className="text-xs text-muted-foreground mb-4">
//                   Based on the deviation analysis, optimizing the duration and humidity parameters could reduce wastage
//                   by up to <span className="font-semibold text-foreground">3.2%</span> and save an estimated{" "}
//                   <span className="font-semibold text-emerald-600">$42.00</span> per batch.
//                 </p>
//                 <div className="grid grid-cols-3 gap-3">
//                   <div className="rounded-lg border border-border bg-background p-3 text-center">
//                     <p className="text-[10px] text-muted-foreground mb-1">Current Cost</p>
//                     <p className="text-sm font-bold text-foreground">$1,085.62</p>
//                   </div>
//                   <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-center">
//                     <p className="text-[10px] text-muted-foreground mb-1">Optimized</p>
//                     <p className="text-sm font-bold text-emerald-600">$1,043.62</p>
//                   </div>
//                   <div className="rounded-lg border border-border bg-background p-3 text-center">
//                     <p className="text-[10px] text-muted-foreground mb-1">Saving</p>
//                     <p className="text-sm font-bold text-emerald-600">-$42.00</p>
//                   </div>
//                 </div>
//               </div>
//             )}

//             {/* Footer */}
//             <div className="flex items-center justify-between px-6 py-5 mt-2">
//               <button
//                 onClick={() => setShowAiOpt((v) => !v)}
//                 className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-700 text-sm font-semibold transition-all"
//               >
//                 <span>💡</span>
//                 {showAiOpt ? "Hide AI Optimization" : "AI Optimization"}
//               </button>
//               <button
//                 onClick={() => {
//                   setShowAiOptModal(false);
//                   setShowAiOpt(false);
//                   setShowScheduleDialog(true);
//                 }}
//                 className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold shadow-md shadow-violet-200 transition-all"
//               >
//                 <CalendarClock className="h-4 w-4" />
//                 Schedule Dataset <ArrowRight className="h-4 w-4" />
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </DashboardLayout>
//   );
// }



import { useState, useMemo, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Database,
  Cloud,
  X,
  Eye,
  EyeOff,
  Folder,
  FileSpreadsheet,
  CheckCircle2,
  ChevronRight,
  ArrowRight,
  ArrowLeft,
  Loader2,
  Wand2,
  Columns,
  Clock,
  Search,
  Play,
  Edit,
  AlertCircle,
  Circle,
  CalendarClock,
  ChevronDown,
  ChevronUp,
  Lightbulb,
} from "lucide-react";
import { DashboardLayout } from "@/components/layout";
// ─── ProcessBatchView is NO LONGER imported or rendered inline ───────────────
// Navigation to /ProcessBatchView is handled via navigate() instead.
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

// ─── Types ───────────────────────────────────────────────────────────────────
interface FileItem {
  name: string;
  size: string;
  modified: string;
  type: string;
  source: "s3" | "sap";
}

interface Column {
  name: string;
  type: string;
}

interface Job {
  batchId: string;
  fileName: string;
  source: "s3" | "sap";
  createdAt: string;
  lastRun: string | null;
  status: "Created" | "Running" | "Completed" | "Failed";
  frequency: string;
  scheduleTime: string;
}

type StepStatus = "completed" | "running" | "not_started" | "failed";

// ─── Static Data ─────────────────────────────────────────────────────────────
const S3_FILES: FileItem[] = [
  { name: "MES_Core_Dataset.xlsx", size: "2.4 MB", modified: "2025-09-23", type: "xlsx", source: "s3" },
  { name: "Batch_Summary_Q3.csv", size: "1.1 MB", modified: "2025-09-20", type: "csv", source: "s3" },
  { name: "Process_Logs_Sept.xlsx", size: "3.8 MB", modified: "2025-09-18", type: "xlsx", source: "s3" },
  { name: "Quality_Audit_2025.csv", size: "0.9 MB", modified: "2025-09-15", type: "csv", source: "s3" },
  { name: "Equipment_Metrics.xlsx", size: "1.7 MB", modified: "2025-09-10", type: "xlsx", source: "s3" },
];

const SAP_FILES: FileItem[] = [
  { name: "SAP_Production_Orders.xlsx", size: "4.2 MB", modified: "2025-09-22", type: "xlsx", source: "sap" },
  { name: "Material_Master_Data.csv", size: "2.0 MB", modified: "2025-09-19", type: "csv", source: "sap" },
  { name: "Plant_Maintenance_Report.xlsx", size: "1.5 MB", modified: "2025-09-17", type: "xlsx", source: "sap" },
  { name: "Inventory_Snapshot.csv", size: "0.7 MB", modified: "2025-09-12", type: "csv", source: "sap" },
];

const ORIGINAL_COLUMNS: Column[] = [
  { name: "batch_id", type: "INTEGER" },
  { name: "product_name", type: "VARCHAR" },
  { name: "product_id", type: "VARCHAR" },
  { name: "plant_id", type: "VARCHAR" },
  { name: "equipment_id", type: "VARCHAR" },
  { name: "operator_id", type: "VARCHAR" },
  { name: "batch_start_time", type: "DATETIME" },
  { name: "batch_end_time", type: "DATETIME" },
  { name: "process_step_name", type: "VARCHAR" },
  { name: "actual_material_qty", type: "FLOAT" },
  { name: "actual_output_qty", type: "FLOAT" },
  { name: "planned_material_qty", type: "FLOAT" },
  { name: "planned_output_qty", type: "FLOAT" },
  { name: "actual_step_duration_minutes", type: "FLOAT" },
  { name: "planned_step_duration_minutes", type: "FLOAT" },
  { name: "temperature", type: "FLOAT" },
  { name: "humidity", type: "FLOAT" },
  { name: "yield_percentage", type: "FLOAT" },
  { name: "deviation_flag", type: "BOOLEAN" },
  { name: "quality_status", type: "VARCHAR" },
];

const ENGINEERED_COLUMNS: Column[] = [
  { name: "batch_duration_hours", type: "FLOAT" },
  { name: "material_utilization_pct", type: "FLOAT" },
  { name: "output_efficiency_ratio", type: "FLOAT" },
  { name: "duration_variance_pct", type: "FLOAT" },
  { name: "qty_variance", type: "FLOAT" },
  { name: "step_hour_of_day", type: "INTEGER" },
  { name: "step_day_of_week", type: "INTEGER" },
  { name: "is_weekend_batch", type: "BOOLEAN" },
  { name: "batch_shift", type: "VARCHAR" },
  { name: "temp_humidity_index", type: "FLOAT" },
  { name: "operator_experience_flag", type: "INTEGER" },
  { name: "equipment_load_ratio", type: "FLOAT" },
  { name: "rolling_avg_yield_7d", type: "FLOAT" },
  { name: "yield_vs_plant_avg", type: "FLOAT" },
  { name: "anomaly_score", type: "FLOAT" },
];

const PROCESS_STEPS = [
  { id: 1, label: "S1 — Granulation" },
  { id: 2, label: "S2 — Compression" },
  { id: 3, label: "S3 — Coating" },
  { id: 4, label: "S4 — Mixing" },
  { id: 5, label: "S5 — Blending" },
];

const SEED_JOBS: Job[] = [
  {
    batchId: "4001", fileName: "MES_Core_Dataset.xlsx", source: "s3",
    createdAt: "Feb 27, 2026, 12:48 PM", lastRun: null, status: "Created", frequency: "Daily", scheduleTime: "09:00",
  },
  {
    batchId: "4002", fileName: "Batch_Summary_Q3.csv", source: "s3",
    createdAt: "Feb 12, 2026, 12:13 PM", lastRun: null, status: "Created", frequency: "Weekly", scheduleTime: "10:00",
  },
  {
    batchId: "4003", fileName: "SAP_Production_Orders.xlsx", source: "sap",
    createdAt: "Feb 12, 2026, 11:36 AM", lastRun: null, status: "Created", frequency: "Daily", scheduleTime: "08:00",
  },
  {
    batchId: "4004", fileName: "Process_Logs_Sept.xlsx", source: "s3",
    createdAt: "Feb 5, 2026, 4:15 PM", lastRun: null, status: "Created", frequency: "Monthly", scheduleTime: "07:00",
  },
  {
    batchId: "4005", fileName: "Material_Master_Data.csv", source: "sap",
    createdAt: "Jan 28, 2026, 9:30 AM", lastRun: "Jan 29, 2026, 10:00 AM", status: "Completed", frequency: "Daily", scheduleTime: "09:00",
  },
  {
    batchId: "4006", fileName: "Quality_Audit_2025.csv", source: "s3",
    createdAt: "Jan 20, 2026, 2:45 PM", lastRun: "Jan 21, 2026, 3:15 PM", status: "Running", frequency: "Weekly", scheduleTime: "15:00",
  },
  {
    batchId: "4007", fileName: "Equipment_Metrics.xlsx", source: "s3",
    createdAt: "Jan 15, 2026, 8:00 AM", lastRun: "Jan 16, 2026, 8:30 AM", status: "Failed", frequency: "Daily", scheduleTime: "08:30",
  },
];

function getStepsForStatus(status: "Running" | "Completed" | "Failed", failedStep?: number): StepStatus[] {
  if (status === "Completed") return ["completed", "completed", "completed", "completed", "completed"];
  if (status === "Running")   return ["completed", "completed", "running", "not_started", "not_started"];
  const step = failedStep ?? 3;
  return PROCESS_STEPS.map((_, i) => {
    if (i < step - 1) return "completed";
    if (i === step - 1) return "failed";
    return "not_started";
  });
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function PasswordInput({ placeholder, value, onChange }: { placeholder: string; value: string; onChange: (v: string) => void }) {
  const [show, setShow] = useState(false);
  return (
    <div className="relative">
      <input
        type={show ? "text" : "password"}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-3 py-2 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring pr-10"
      />
      <button type="button" onClick={() => setShow(!show)}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
        {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
      </button>
    </div>
  );
}

function FileRow({ file, selected, onSelect }: { file: FileItem; selected: boolean; onSelect: () => void }) {
  return (
    <button
      onClick={onSelect}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl border transition-all ${selected ? "border-violet-400 bg-violet-50" : "border-border hover:border-violet-200 hover:bg-muted/50"}`}
    >
      <FileSpreadsheet className={`h-5 w-5 shrink-0 ${selected ? "text-violet-600" : "text-muted-foreground"}`} />
      <div className="text-left min-w-0 flex-1">
        <p className={`text-sm font-medium truncate ${selected ? "text-violet-700" : "text-foreground"}`}>{file.name}</p>
        <p className="text-xs text-muted-foreground">{file.size} · {file.modified}</p>
      </div>
      {selected && <CheckCircle2 className="h-5 w-5 text-violet-600 shrink-0" />}
    </button>
  );
}

function DataPreview({ fileName }: { fileName: string }) {
  return (
    <div className="mt-2">
      <div className="flex items-start justify-center gap-0">
        {/* Original Columns */}
        <div className="w-60 shrink-0 rounded-xl border border-border bg-card shadow-sm">
          <div className="flex items-center justify-between px-4 py-3 border-b border-border">
            <Columns className="h-4 w-4 text-violet-500" />
            <span className="text-sm font-semibold text-foreground">Original Columns</span>
            <span className="text-xs font-medium text-muted-foreground bg-muted px-2 py-0.5 rounded-full">{ORIGINAL_COLUMNS.length}</span>
          </div>
          <div className="max-h-64 overflow-y-auto p-2 space-y-1">
            {ORIGINAL_COLUMNS.map((col) => (
              <div key={col.name} className="flex items-center justify-between px-3 py-1.5 rounded-lg hover:bg-muted/60 transition-colors">
                <span className="text-xs font-medium text-foreground truncate">{col.name}</span>
                <span className="text-[10px] font-mono text-muted-foreground bg-muted px-1.5 py-0.5 rounded">{col.type}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Arrow L */}
        <div className="flex items-center self-center px-1">
          <svg width="40" height="24" viewBox="0 0 40 24">
            <defs>
              <linearGradient id="gradA" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.8" />
              </linearGradient>
            </defs>
            <path d="M0 12 H30 L26 6 M30 12 L26 18" stroke="url(#gradA)" strokeWidth="2" fill="none" />
          </svg>
        </div>

        {/* Center Dataset card */}
        <div className="w-52 shrink-0 rounded-xl border-2 border-violet-300 bg-gradient-to-b from-violet-50 to-card shadow-md self-center">
          <div className="flex flex-col items-center py-5 px-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500 to-violet-600 flex items-center justify-center shadow-lg shadow-violet-200 mb-3">
              <FileSpreadsheet className="h-6 w-6 text-white" />
            </div>
            <p className="text-sm font-semibold text-foreground text-center leading-tight">{fileName}</p>
          </div>
          <div className="grid grid-cols-3 border-t border-border divide-x divide-border">
            <div className="text-center py-3">
              <p className="text-[10px] text-muted-foreground">Rows</p>
              <p className="text-sm font-bold text-foreground">2,500</p>
            </div>
            <div className="text-center py-3">
              <p className="text-[10px] text-muted-foreground">Cols</p>
              <p className="text-sm font-bold text-foreground">{ORIGINAL_COLUMNS.length}</p>
            </div>
            <div className="text-center py-3">
              <p className="text-[10px] text-muted-foreground">Status</p>
              <p className="text-xs font-semibold text-emerald-600 flex items-center justify-center gap-0.5">
                <CheckCircle2 className="h-3 w-3" /> Ready
              </p>
            </div>
          </div>
        </div>

        {/* Arrow R */}
        <div className="flex items-center self-center px-1">
          <svg width="40" height="24" viewBox="0 0 40 24">
            <defs>
              <linearGradient id="gradB" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.8" />
              </linearGradient>
            </defs>
            <path d="M0 12 H30 L26 6 M30 12 L26 18" stroke="url(#gradB)" strokeWidth="2" fill="none" />
          </svg>
        </div>

        {/* Engineered Columns */}
        <div className="w-60 shrink-0 rounded-xl border border-amber-200 bg-amber-50/30 shadow-sm">
          <div className="flex items-center justify-between px-4 py-3 border-b border-amber-200">
            <Wand2 className="h-4 w-4 text-amber-500" />
            <span className="text-sm font-semibold text-foreground">Engineered</span>
            <span className="text-xs font-medium text-amber-700 bg-amber-100 px-2 py-0.5 rounded-full">+{ENGINEERED_COLUMNS.length}</span>
          </div>
          <div className="max-h-64 overflow-y-auto p-2 space-y-1">
            {ENGINEERED_COLUMNS.map((col) => (
              <div key={col.name} className="flex items-center justify-between px-3 py-1.5 rounded-lg hover:bg-amber-50 transition-colors">
                <span className="text-xs font-medium text-foreground truncate">{col.name}</span>
                <span className="text-[10px] font-mono text-muted-foreground bg-amber-100 px-1.5 py-0.5 rounded">{col.type}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-6 mt-4 text-xs text-muted-foreground">
        <div className="flex items-center gap-1.5">
          <div className="w-6 h-0.5 bg-violet-400 rounded-full" /> Source → Dataset
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-6 h-0.5 bg-gradient-to-r from-violet-400 to-amber-400 rounded-full" /> Dataset → Feature Engineering
        </div>
      </div>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function UploadDataset() {
  const { toast } = useToast();
  const navigate = useNavigate();
  const batchesRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);

  // ── Source / Connection state
  const [activeSource, setActiveSource] = useState<"s3" | "sap" | null>(null);
  const [s3AccessKey, setS3AccessKey] = useState("");
  const [s3SecretKey, setS3SecretKey] = useState("");
  const [s3Region, setS3Region] = useState("ap-south-1");
  const [sapApi, setSapApi] = useState("");
  const [sapToken, setSapToken] = useState("");
  const [connecting, setConnecting] = useState(false);
  const [connected, setConnected] = useState(false);
  const [selectedFile, setSelectedFile] = useState<FileItem | null>(null);
  const [selectedItems, setSelectedItems] = useState<FileItem[]>([]);

  // ── Preview state
  const [showPreview, setShowPreview] = useState(false);

  // ── Schedule dialog state
  const [showScheduleDialog, setShowScheduleDialog] = useState(false);
  const [jobName, setJobName] = useState("");
  const [frequency, setFrequency] = useState("daily");
  const [scheduleTime, setScheduleTime] = useState("09:00");

  // ── Batches table state
  const [jobs, setJobs] = useState<Job[]>(SEED_JOBS);
  const [showBatches, setShowBatches] = useState(false);
  const [newBatchId, setNewBatchId] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [runningJobs, setRunningJobs] = useState<Set<string>>(new Set());
  const [jobOutcomes, setJobOutcomes] = useState<Record<string, "Running" | "Completed" | "Failed">>({});
  const [failedSteps, setFailedSteps] = useState<Record<string, number>>({});
  const [viewJob, setViewJob] = useState<Job | null>(null);
  const [editJob, setEditJob] = useState<Job | null>(null);
  const [editFrequency, setEditFrequency] = useState("Daily");
  const [editTime, setEditTime] = useState("09:00");
  const [showAiOptModal, setShowAiOptModal] = useState(false);
  const [showAiOpt, setShowAiOpt] = useState(false);

  const files = activeSource === "s3" ? S3_FILES : SAP_FILES;

  useEffect(() => {
    if (window.location.hash === "#batches") {
      setShowBatches(true);
      setTimeout(() => {
        batchesRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 300);
    }
  }, []);

  const handleConnect = () => {
    setConnecting(true);
    setTimeout(() => {
      setConnecting(false);
      setConnected(true);
    }, 1500);
  };

  const handleSubmit = () => {
    if (!selectedFile) return;
    setSelectedItems((prev) => {
      const exists = prev.find((f) => f.name === selectedFile.name && f.source === selectedFile.source);
      if (exists) return prev;
      return [...prev, selectedFile];
    });
    setActiveSource(null);
    setConnected(false);
    setSelectedFile(null);
  };

  const removeSelectedItem = (name: string, source: string) => {
    setSelectedItems((prev) => prev.filter((f) => !(f.name === name && f.source === source)));
    if (selectedItems.length <= 1) setShowPreview(false);
  };

  const resetDialog = () => {
    setActiveSource(null);
    setConnected(false);
    setSelectedFile(null);
    setS3AccessKey("");
    setS3SecretKey("");
    setSapApi("");
    setSapToken("");
  };

  const handleScheduleJob = () => {
    const now = new Date();
    const label = now.toLocaleString("en-US", {
      month: "short", day: "numeric", year: "numeric",
      hour: "numeric", minute: "2-digit", hour12: true,
    });
    const maxId = jobs.reduce((max, j) => Math.max(max, parseInt(j.batchId)), 4000);
    const nextId = String(maxId + 1);
    const newJob: Job = {
      batchId: nextId,
      fileName: selectedItems[0]?.name ?? "Unknown",
      source: selectedItems[0]?.source ?? "s3",
      createdAt: label,
      lastRun: null,
      status: "Created",
      frequency,
      scheduleTime,
    };
    setShowScheduleDialog(false);
    setShowPreview(false);
    setSelectedItems([]);
    setJobName("");
    toast({
      title: "✅ Batch Scheduled Successfully",
      description: `Batch ${nextId} has been added to your scheduled jobs.`,
    });
    setTimeout(() => {
      navigate("/All Batches?view=scheduled");
    }, 1500);
  };

  const getEffectiveStatus = (job: Job): Job["status"] => {
    if (runningJobs.has(job.batchId)) return "Running";
    if (jobOutcomes[job.batchId]) return jobOutcomes[job.batchId];
    return job.status;
  };

  const handleRun = (batchId: string) => {
    setRunningJobs((prev) => new Set(prev).add(batchId));
    const outcomes: Array<"Running" | "Completed" | "Failed"> = ["Completed", "Running", "Failed", "Completed", "Completed"];
    const outcome = outcomes[Math.floor(Math.random() * outcomes.length)];
    setTimeout(() => {
      setRunningJobs((prev) => { const s = new Set(prev); s.delete(batchId); return s; });
      setJobOutcomes((prev) => ({ ...prev, [batchId]: outcome }));
      if (outcome === "Failed") {
        setFailedSteps((prev) => ({ ...prev, [batchId]: Math.floor(Math.random() * 3) + 2 }));
      }
    }, 3000);
  };

  const getStatusVariant = (status: Job["status"]) => {
    switch (status) {
      case "Created":   return "secondary";
      case "Running":   return "default";
      case "Completed": return "default";
      case "Failed":    return "destructive";
      default:          return "secondary";
    }
  };

  const getStatusDot = (status: Job["status"]) => {
    switch (status) {
      case "Created":   return "bg-slate-400";
      case "Running":   return "bg-blue-500 animate-pulse";
      case "Completed": return "bg-emerald-500";
      case "Failed":    return "bg-red-500";
    }
  };

  const getStepIcon = (status: StepStatus) => {
    switch (status) {
      case "completed":  return <CheckCircle2 className="h-6 w-6 text-emerald-500" />;
      case "running":    return <Loader2 className="h-6 w-6 text-blue-500 animate-spin" />;
      case "failed":     return <AlertCircle className="h-6 w-6 text-destructive" />;
      case "not_started":return <Circle className="h-6 w-6 text-muted-foreground/40" />;
    }
  };

  const getStepLabel = (status: StepStatus) => {
    switch (status) {
      case "completed":   return "Completed";
      case "running":     return "In Progress";
      case "failed":      return "Failed";
      case "not_started": return "Not Started";
    }
  };

  const getStepBadgeClass = (status: StepStatus) => {
    switch (status) {
      case "completed":   return "bg-emerald-100 text-emerald-700 border-emerald-200";
      case "running":     return "bg-blue-100 text-blue-700 border-blue-200";
      case "failed":      return "bg-red-100 text-red-700 border-red-200";
      case "not_started": return "bg-muted text-muted-foreground border-border";
    }
  };

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      if (search && !job.batchId.toLowerCase().includes(search.toLowerCase()) && !job.fileName.toLowerCase().includes(search.toLowerCase())) return false;
      if (statusFilter !== "all" && job.status !== statusFilter) return false;
      return true;
    });
  }, [jobs, search, statusFilter, startDate, endDate]);

  const viewJobStatus = viewJob ? getEffectiveStatus(viewJob) : "Created";
  const viewSteps = viewJob && viewJobStatus !== "Created"
    ? getStepsForStatus(viewJobStatus as "Running" | "Completed" | "Failed", failedSteps[viewJob.batchId])
    : null;

  const scheduledCount = jobs.length;

  return (
    <DashboardLayout>
      <div className="max-w-6xl mx-auto space-y-8 pb-16">

        {/* ── Page Header ── */}
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Upload Dataset</h1>
            <p className="text-muted-foreground mt-1">
              Connect to your data source, preview features, and schedule batch jobs — all in one place.
            </p>
          </div>
        </div>

        {/* ── STAGE 1: Select Source + Selected Items ── */}
        <div className="space-y-6">
          <div className="bg-card rounded-2xl border border-border p-6">
            <div className="flex items-center gap-2 mb-4">
              <h2 className="text-lg font-semibold text-foreground">Select a Source</h2>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => { setActiveSource("s3"); setConnected(false); setSelectedFile(null); }}
                className="group bg-card rounded-2xl border border-border p-5 flex flex-col items-center gap-3 hover:border-violet-400 hover:shadow-lg hover:shadow-violet-100 transition-all duration-200"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-400 to-orange-500 flex items-center justify-center shadow-lg shadow-orange-200 group-hover:scale-105 transition-transform">
                  <Cloud className="h-6 w-6 text-white" />
                </div>
                <div className="text-center">
                  <p className="text-sm font-semibold text-foreground">Amazon S3</p>
                  <p className="text-xs text-muted-foreground">Cloud Storage</p>
                </div>
                <span className="text-xs font-medium text-violet-600 flex items-center gap-1">Connect <ChevronRight className="h-3 w-3" /></span>
              </button>

              <button
                onClick={() => { setActiveSource("sap"); setConnected(false); setSelectedFile(null); }}
                className="group bg-card rounded-2xl border border-border p-5 flex flex-col items-center gap-3 hover:border-violet-400 hover:shadow-lg hover:shadow-violet-100 transition-all duration-200"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shadow-lg shadow-blue-200 group-hover:scale-105 transition-transform">
                  <Database className="h-6 w-6 text-white" />
                </div>
                <div className="text-center">
                  <p className="text-sm font-semibold text-foreground">SAP</p>
                  <p className="text-xs text-muted-foreground">Database</p>
                </div>
                <span className="text-xs font-medium text-violet-600 flex items-center gap-1">Connect <ChevronRight className="h-3 w-3" /></span>
              </button>
            </div>
          </div>

          {/* Selected Items */}
          {selectedItems.length > 0 && (
            <div className="bg-card rounded-2xl border border-border p-6">
              <div className="flex items-center gap-2 mb-4">
                <h2 className="text-lg font-semibold text-foreground">Selected Items</h2>
                <span className="ml-auto text-xs font-semibold text-violet-600 bg-violet-100 px-2 py-0.5 rounded-full">
                  {selectedItems.length} file{selectedItems.length > 1 ? "s" : ""}
                </span>
              </div>
              <div className="space-y-2">
                {selectedItems.map((item) => (
                  <div key={`${item.source}-${item.name}`} className="flex items-center gap-3 px-4 py-3 rounded-xl bg-muted/50 border border-border">
                    <div className="w-8 h-8 rounded-lg bg-violet-100 flex items-center justify-center shrink-0">
                      <FileSpreadsheet className="h-4 w-4 text-violet-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">{item.name}</p>
                      <span className="text-[10px] uppercase font-semibold text-muted-foreground">
                        {item.source === "s3" ? "Amazon S3" : "SAP"}
                      </span>
                    </div>
                    <button onClick={() => removeSelectedItem(item.name, item.source)}
                      className="p-1 rounded-md hover:bg-muted text-muted-foreground hover:text-foreground transition-colors shrink-0">
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {selectedItems.length > 0 && !showPreview && (
            <div className="flex justify-end mt-4">
              <button
                onClick={() => setShowPreview(true)}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold shadow-md shadow-violet-200 transition-all"
              >
                <Eye className="h-4 w-4" /> Preview Data
              </button>
            </div>
          )}
        </div>

        {/* ── STAGE 2: Data Preview ── */}
        <div
          ref={previewRef}
          style={{
            maxHeight: showPreview ? "700px" : "0px",
            opacity: showPreview ? 1 : 0,
            overflow: "hidden",
            transition: "max-height 0.5s cubic-bezier(0.4,0,0.2,1), opacity 0.4s ease",
          }}
        >
          <div className="bg-card rounded-2xl border border-border p-6">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="text-lg font-semibold text-foreground">Data Preview</h2>
                <p className="text-xs text-muted-foreground">Original columns · Dataset · Feature-engineered columns</p>
              </div>
              <div className="flex items-center gap-3">
                <button onClick={() => setShowPreview(false)}
                  className="p-2 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground transition-colors">
                  <X className="h-4 w-4" />
                </button>
                {/* ── "Process Dataset" now navigates directly to /ProcessBatchView ── */}
                <button
                  onClick={() => navigate("/ProcessBatchView")}
                  disabled={selectedItems.length === 0}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold shadow-md shadow-violet-200 transition-all disabled:opacity-50"
                >
                  <CalendarClock className="h-4 w-4" />
                  Process Dataset <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
            <DataPreview fileName={selectedItems[0]?.name ?? "Dataset"} />
          </div>
        </div>

        {/* ── STAGE 3: Scheduled Batches Table ── */}
        <div
          id="batches"
          ref={batchesRef}
          style={{
            maxHeight: showBatches ? "1200px" : "0px",
            opacity: showBatches ? 1 : 0,
            overflow: "hidden",
            transition: "max-height 0.6s cubic-bezier(0.4,0,0.2,1), opacity 0.5s ease",
          }}
        >
          <div className="bg-card rounded-2xl border border-border p-6 space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-foreground">Scheduled Batches</h2>
                <p className="text-xs text-muted-foreground">Manage and monitor your batch processing jobs</p>
              </div>
            </div>

            {/* Filters */}
            <div className="flex items-end gap-3 flex-wrap">
              <div className="flex-1 min-w-[200px] relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search by batch ID or filename…" value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
              </div>
              <div>
                <label className="block text-xs font-medium text-muted-foreground mb-1">Start Date</label>
                <Input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className="w-[160px]" />
              </div>
              <div>
                <label className="block text-xs font-medium text-muted-foreground mb-1">End Date</label>
                <Input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} className="w-[160px]" />
              </div>
              <div>
                <label className="block text-xs font-medium text-muted-foreground mb-1">Status</label>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-[150px]"><SelectValue placeholder="All Statuses" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Statuses</SelectItem>
                    <SelectItem value="Created">Created</SelectItem>
                    <SelectItem value="Running">Running</SelectItem>
                    <SelectItem value="Completed">Completed</SelectItem>
                    <SelectItem value="Failed">Failed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button variant="outline" onClick={() => { setSearch(""); setStartDate(""); setEndDate(""); setStatusFilter("all"); }}>Clear</Button>
            </div>

            {/* Table */}
            <div className="rounded-xl border border-border overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/50">
                    <TableHead className="font-semibold">Batch ID</TableHead>
                    <TableHead className="font-semibold">File</TableHead>
                    <TableHead className="font-semibold">Source</TableHead>
                    <TableHead className="font-semibold">Created At</TableHead>
                    <TableHead className="font-semibold">Last Run</TableHead>
                    <TableHead className="font-semibold">Status</TableHead>
                    <TableHead className="font-semibold text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredJobs.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={7} className="text-center py-12 text-muted-foreground">No jobs found matching your filters.</TableCell>
                    </TableRow>
                  ) : (
                    filteredJobs.map((job) => {
                      const effectiveStatus = getEffectiveStatus(job);
                      const isNew = job.batchId === newBatchId;
                      return (
                        <TableRow key={job.batchId} className="hover:bg-muted/30 transition-colors"
                          style={{ backgroundColor: isNew ? "rgb(237 233 254)" : undefined, transition: "background-color 2s ease" }}>
                          <TableCell className="font-semibold text-foreground">{job.batchId}</TableCell>
                          <TableCell className="text-muted-foreground max-w-[180px] truncate text-sm">{job.fileName}</TableCell>
                          <TableCell>
                            <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${job.source === "s3" ? "bg-orange-100 text-orange-700" : "bg-blue-100 text-blue-700"}`}>
                              {job.source === "s3" ? "S3" : "SAP"}
                            </span>
                          </TableCell>
                          <TableCell className="text-muted-foreground text-sm">{job.createdAt}</TableCell>
                          <TableCell className="text-muted-foreground text-sm">{job.lastRun ?? "—"}</TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <span className={`w-2 h-2 rounded-full shrink-0 ${getStatusDot(effectiveStatus)}`} />
                              <Badge variant={getStatusVariant(effectiveStatus)} className="rounded-full px-3">{effectiveStatus}</Badge>
                            </div>
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex items-center justify-end gap-1.5">
                              <button onClick={() => handleRun(job.batchId)}
                                className="p-2 rounded-full bg-violet-100 text-violet-600 hover:bg-violet-200 transition-colors" title="Run">
                                {runningJobs.has(job.batchId) ? <Loader2 className="h-4 w-4 animate-spin" /> : <Play className="h-4 w-4" />}
                              </button>
                              <button onClick={() => setViewJob(job)}
                                className="p-2 rounded-full hover:bg-muted text-muted-foreground hover:text-foreground transition-colors" title="View">
                                <Eye className="h-4 w-4" />
                              </button>
                              <button onClick={() => { setEditJob(job); setEditFrequency(job.frequency); setEditTime(job.scheduleTime); }}
                                className="p-2 rounded-full hover:bg-muted text-muted-foreground hover:text-foreground transition-colors" title="Edit">
                                <Edit className="h-4 w-4" />
                              </button>
                            </div>
                          </TableCell>
                        </TableRow>
                      );
                    })
                  )}
                </TableBody>
              </Table>
            </div>
          </div>
        </div>
      </div>

      {/* ── Connection Dialog ── */}
      {activeSource && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm z-50">
          <div className="bg-card rounded-2xl shadow-2xl w-full max-w-[550px] border border-border">
            <div className="flex items-center justify-between px-6 pt-6 pb-4">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shadow-md ${activeSource === "s3" ? "bg-gradient-to-br from-orange-400 to-orange-500 shadow-orange-200" : "bg-gradient-to-br from-blue-500 to-blue-600 shadow-blue-200"}`}>
                  {activeSource === "s3" ? <Cloud className="h-5 w-5 text-white" /> : <Database className="h-5 w-5 text-white" />}
                </div>
                <div>
                  <h3 className="text-base font-semibold text-foreground">{activeSource === "s3" ? "Connect to Amazon S3" : "Connect to SAP"}</h3>
                  <p className="text-xs text-muted-foreground">Enter your credentials to proceed</p>
                </div>
              </div>
              <button onClick={resetDialog} className="p-1.5 rounded-lg hover:bg-muted text-muted-foreground transition-colors">
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="px-6 pb-6">
              {!connected ? (
                <div className="space-y-4">
                  {activeSource === "s3" ? (
                    <>
                      <div>
                        <label className="block text-xs font-medium text-foreground mb-1.5">AWS Access Key ID</label>
                        <PasswordInput placeholder="AKIAIOSFODNN7EXAMPLE" value={s3AccessKey} onChange={setS3AccessKey} />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-foreground mb-1.5">AWS Secret Access Key</label>
                        <PasswordInput placeholder="wJalrXUtnFEMI/K7MDENG/bPxRfi" value={s3SecretKey} onChange={setS3SecretKey} />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-foreground mb-1.5">Region</label>
                        <input value={s3Region} onChange={(e) => setS3Region(e.target.value)}
                          className="w-full px-3 py-2 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
                      </div>
                    </>
                  ) : (
                    <>
                      <div>
                        <label className="block text-xs font-medium text-foreground mb-1.5">API Endpoint</label>
                        <input placeholder="https://sap.company.com/api" value={sapApi} onChange={(e) => setSapApi(e.target.value)}
                          className="w-full px-3 py-2 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-foreground mb-1.5">Access Token</label>
                        <PasswordInput placeholder="Bearer token…" value={sapToken} onChange={setSapToken} />
                      </div>
                    </>
                  )}
                  <div className="flex justify-end gap-3 pt-2">
                    <button onClick={resetDialog} className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Cancel</button>
                    <button onClick={handleConnect}
                      className="px-5 py-2 rounded-lg bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold shadow-md shadow-violet-200 transition-all flex items-center gap-2">
                      {connecting ? <><Loader2 className="h-4 w-4 animate-spin" /> Connecting…</> : "Connect"}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-emerald-600 text-sm font-medium">
                    <CheckCircle2 className="h-4 w-4" />
                    Connected successfully
                    <span className="ml-auto text-xs text-muted-foreground font-mono">📁 mes-manufacturing-data</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground mb-3">Available Files</p>
                    <div className="space-y-2 max-h-60 overflow-y-auto">
                      {files.map((file) => (
                        <FileRow key={file.name} file={file} selected={selectedFile?.name === file.name} onSelect={() => setSelectedFile(file)} />
                      ))}
                    </div>
                  </div>
                  <div className="flex justify-end gap-3 pt-2">
                    <button onClick={resetDialog} className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Cancel</button>
                    <button onClick={handleSubmit} disabled={!selectedFile}
                      className="px-5 py-2 rounded-lg bg-violet-600 hover:bg-violet-700 disabled:opacity-50 text-white text-sm font-semibold shadow-md shadow-violet-200 transition-all flex items-center gap-2">
                      Submit <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ── Schedule Dialog ── */}
      <Dialog open={showScheduleDialog} onOpenChange={setShowScheduleDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold">Schedule Dataset</DialogTitle>
            <DialogDescription>Configure when your dataset batch job should run.</DialogDescription>
          </DialogHeader>
          <div className="space-y-5 pt-2">
            {selectedItems[0] && (
              <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-violet-50 border border-violet-200">
                <div className="w-8 h-8 rounded-lg bg-violet-100 flex items-center justify-center shrink-0">
                  <FileSpreadsheet className="h-4 w-4 text-violet-600" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-foreground truncate">{selectedItems[0].name}</p>
                  <p className="text-xs text-muted-foreground uppercase">{selectedItems[0].source === "s3" ? "Amazon S3" : "SAP"}</p>
                </div>
              </div>
            )}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-foreground">Batch ID</label>
              <Input placeholder="Enter batch ID" value={jobName} onChange={(e) => setJobName(e.target.value)} className="rounded-xl bg-muted/50" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-foreground">Trigger Type</label>
              <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-muted/50 border border-border">
                <div className="w-5 h-5 rounded-full border-2 border-violet-500 flex items-center justify-center">
                  <div className="w-2.5 h-2.5 rounded-full bg-violet-500" />
                </div>
                <Clock className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium text-foreground">Time-based Schedule</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-foreground">Frequency</label>
                <Select value={frequency} onValueChange={setFrequency}>
                  <SelectTrigger className="rounded-xl bg-muted/50"><SelectValue /></SelectTrigger>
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
                <Input type="time" value={scheduleTime} onChange={(e) => setScheduleTime(e.target.value)} className="rounded-xl bg-muted/50" />
              </div>
            </div>
            <div className="flex justify-end pt-2">
              <Button onClick={handleScheduleJob} className="bg-violet-600 hover:bg-violet-700 text-white rounded-xl px-6 font-semibold">
                Schedule Job
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* ── View Process Steps Dialog ── */}
      <Dialog open={!!viewJob} onOpenChange={(open) => !open && setViewJob(null)}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Process Steps — Batch {viewJob?.batchId}</DialogTitle>
            <DialogDescription>
              Status: <Badge variant={getStatusVariant(viewJobStatus)} className="rounded-full px-3 ml-1">{viewJobStatus}</Badge>
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-1 mt-2">
            {viewJobStatus === "Created" ? (
              <p className="text-muted-foreground text-sm text-center py-8">This batch has not been run yet. Click the Run button to start processing.</p>
            ) : (
              viewSteps && PROCESS_STEPS.map((step, i) => {
                const stepStatus = viewSteps[i];
                const isLast = i === PROCESS_STEPS.length - 1;
                return (
                  <div key={step.id} className="flex items-start gap-4">
                    <div className="flex flex-col items-center">
                      {getStepIcon(stepStatus)}
                      {!isLast && (
                        <div className={`w-0.5 h-8 ${stepStatus === "completed" ? "bg-emerald-300" : stepStatus === "running" ? "bg-blue-300" : stepStatus === "failed" ? "bg-destructive/30" : "bg-border"}`} />
                      )}
                    </div>
                    <div className={`flex-1 flex items-center justify-between pb-6 ${stepStatus === "not_started" ? "opacity-40" : ""}`}>
                      <span className={`font-medium text-sm ${stepStatus === "not_started" ? "text-muted-foreground" : "text-foreground"}`}>{step.label}</span>
                      <span className={`text-xs px-2.5 py-0.5 rounded-full border font-medium ${getStepBadgeClass(stepStatus)}`}>{getStepLabel(stepStatus)}</span>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* ── Edit Batch Modal ── */}
      {editJob && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-background rounded-2xl shadow-xl w-full max-w-md p-6 space-y-5 border border-border">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-xl font-semibold text-foreground">Edit Batch</h2>
                <p className="text-sm text-muted-foreground mt-0.5">Adjust frequency and timing for this batch.</p>
              </div>
              <button onClick={() => setEditJob(null)} className="p-1 rounded-full hover:bg-muted transition-colors">
                <X className="h-5 w-5 text-muted-foreground" />
              </button>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-muted-foreground">Batch ID</label>
              <Input value={editJob.batchId} disabled className="bg-muted" />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-muted-foreground">Trigger Type</label>
              <div className="flex items-center gap-2 px-3 py-2 rounded-lg border border-border bg-muted/40 text-sm text-foreground">
                <span className="text-base">⏱</span> Time-based Schedule
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-1 space-y-1">
                <label className="text-xs font-medium text-muted-foreground">Frequency</label>
                <Select value={editFrequency} onValueChange={setEditFrequency}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Hourly">Hourly</SelectItem>
                    <SelectItem value="Daily">Daily</SelectItem>
                    <SelectItem value="Weekly">Weekly</SelectItem>
                    <SelectItem value="Monthly">Monthly</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex-1 space-y-1">
                <label className="text-xs font-medium text-muted-foreground">Time</label>
                <Input type="time" value={editTime} onChange={(e) => setEditTime(e.target.value)} />
              </div>
            </div>
            <div className="pt-2">
              <Button className="w-full bg-violet-600 hover:bg-violet-700 text-white"
                onClick={() => {
                  setJobs((prev) => prev.map((j) => j.batchId === editJob.batchId ? { ...j, frequency: editFrequency, scheduleTime: editTime } : j));
                  setEditJob(null);
                  toast({ title: "Batch Updated", description: `Batch ${editJob.batchId} schedule updated.` });
                }}>
                Save Changes
              </Button>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}