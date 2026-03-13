import React, { useState, useEffect, useRef, useMemo } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { DashboardLayout } from "@/components/layout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import {
  Search,
  AlertTriangle,
  X,
  Lightbulb,
  Calendar,
  Eye,
  Play,
  Edit,
  CheckCircle,
  FlaskConical,
  TrendingUp,
  Clock,
  CalendarIcon,
  Thermometer,
  Droplets,
  XCircle,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { format, isSameDay, isWithinInterval, startOfDay, endOfDay, subDays } from "date-fns";
import { cn } from "@/lib/utils";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";

// ────────────────────────────────────────────────
// TYPES
// ────────────────────────────────────────────────
interface StepDeviation {
  batch_id: string;
  process_step_id: string;
  deviation_status: "DEVIATED" | "NO_DEVIATION";
  deviations: { parameter: string; deviation_percent: number }[];
}

interface BatchRecord {
  batchId: string;
  product: string;
  productId: string;
  processStepName: string;
  processStepId: string;
  stepSequenceNumber: number;
  actualOutputQty: number;
  yieldPercentage: number;
  batchStartTime: Date;
  operator?: string;
  equipmentId?: string;
  plannedMaterialQty?: number;
  actualMaterialQty: number;
  plannedOutputQty?: number;
  plannedStepDurationMinutes?: number;
  actualStepDurationMinutes: number;
  temperature: number;
  humidity: number | null;
  deviationFlag?: boolean;
  qualityStatus?: "GOOD" | "WARNING";
  batchStatus: "Scheduled" | "Processed";
}

// Previous Schedule types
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

// ────────────────────────────────────────────────
// STATIC DATA
// ────────────────────────────────────────────────
const staticBatches: BatchRecord[] = [
  {
    batchId: "4006",
    product: "Cetirizine 10mg",
    productId: "CETIRIZINE_10MG",
    processStepName: "Granulation",
    processStepId: "3",
    stepSequenceNumber: 3,
    actualOutputQty: 163.3,
    yieldPercentage: 98.79,
    batchStartTime: new Date("2025-10-11T04:42:00"),
    operator: "Grace",
    equipmentId: "CT-02",
    plannedMaterialQty: 157.856,
    actualMaterialQty: 165.3,
    plannedOutputQty: 154.645,
    plannedStepDurationMinutes: 250.97,
    actualStepDurationMinutes: 282,
    temperature: 25.3,
    humidity: null,
    deviationFlag: false,
    qualityStatus: "GOOD",
    batchStatus: "Scheduled",
  },
  {
    batchId: "4007",
    product: "Paracetamol 500mg",
    productId: "PARACETAMOL_500MG",
    processStepName: "Compression",
    processStepId: "2",
    stepSequenceNumber: 2,
    actualOutputQty: 170.3,
    yieldPercentage: 99.07,
    batchStartTime: new Date("2025-10-24T04:00:00"),
    operator: "Henry",
    equipmentId: "G-03",
    plannedMaterialQty: 155.615,
    actualMaterialQty: 171.9,
    plannedOutputQty: 152.276,
    plannedStepDurationMinutes: 258.96,
    actualStepDurationMinutes: 240,
    temperature: 25.5,
    humidity: 50,
    deviationFlag: false,
    qualityStatus: "GOOD",
    batchStatus: "Scheduled",
  },
  {
    batchId: "4010",
    product: "Omeprazole 20mg",
    productId: "OMEPRAZOLE_20MG",
    processStepName: "Coating",
    processStepId: "1",
    stepSequenceNumber: 1,
    actualOutputQty: 135.2,
    yieldPercentage: 98.9,
    batchStartTime: new Date("2025-10-02T03:18:00"),
    operator: "David",
    equipmentId: "CT-01",
    plannedMaterialQty: 155.439,
    actualMaterialQty: 136.7,
    plannedOutputQty: 152.331,
    plannedStepDurationMinutes: 256.35,
    actualStepDurationMinutes: 198,
    temperature: 23.4,
    humidity: 41,
    deviationFlag: false,
    qualityStatus: "GOOD",
    batchStatus: "Scheduled",
  },
  {
    batchId: "4020",
    product: "Metformin 500mg",
    productId: "METFORMIN_500MG",
    processStepName: "Coating",
    processStepId: "1",
    stepSequenceNumber: 1,
    actualOutputQty: 155.2,
    yieldPercentage: 99.3,
    batchStartTime: new Date("2025-10-20T06:00:00"),
    operator: "Alice",
    equipmentId: "CT-01",
    plannedMaterialQty: 158.0,
    actualMaterialQty: 156.3,
    plannedOutputQty: 154.8,
    plannedStepDurationMinutes: 250.0,
    actualStepDurationMinutes: 245,
    temperature: 23.5,
    humidity: 45,
    deviationFlag: false,
    qualityStatus: "GOOD",
    batchStatus: "Processed",
  },
  {
    batchId: "4022",
    product: "Amoxicillin",
    productId: "Amoxicillin",
    processStepName: "Mixing",
    processStepId: "4",
    stepSequenceNumber: 4,
    actualOutputQty: 175.9,
    yieldPercentage: 98.9,
    batchStartTime: new Date("2025-10-12T08:15:00"),
    operator: "Grace",
    equipmentId: "C-02",
    plannedMaterialQty: 170.0,
    actualMaterialQty: 177.8,
    plannedOutputQty: 166.6,
    plannedStepDurationMinutes: 90.0,
    actualStepDurationMinutes: 88,
    temperature: 24.8,
    humidity: 43,
    deviationFlag: false,
    qualityStatus: "GOOD",
    batchStatus: "Processed",
  },
  {
    batchId: "4001",
    product: "Vitamin C 100mg",
    productId: "VITAMIN_C_100MG",
    processStepName: "Granulation",
    processStepId: "3",
    stepSequenceNumber: 3,
    actualOutputQty: 188.9,
    yieldPercentage: 99.11,
    batchStartTime: new Date("2025-10-23T03:06:00"),
    operator: "Frank",
    equipmentId: "C-01",
    plannedMaterialQty: 156.221,
    actualMaterialQty: 190.6,
    plannedOutputQty: 153.123,
    plannedStepDurationMinutes: 250.97,
    actualStepDurationMinutes: 186,
    temperature: 24,
    humidity: null,
    deviationFlag: true,
    qualityStatus: "WARNING",
    batchStatus: "Processed",
  },
  {
    batchId: "4004",
    product: "Amoxicillin 250mg",
    productId: "AMOXICILLIN_250MG",
    processStepName: "Coating",
    processStepId: "1",
    stepSequenceNumber: 1,
    actualOutputQty: 124.8,
    yieldPercentage: 98.5,
    batchStartTime: new Date("2025-10-15T03:54:00"),
    operator: "Isaac",
    equipmentId: "G-03",
    plannedMaterialQty: 156.223,
    actualMaterialQty: 126.7,
    plannedOutputQty: 152.765,
    plannedStepDurationMinutes: 256.35,
    actualStepDurationMinutes: 234,
    temperature: 24,
    humidity: 48,
    deviationFlag: true,
    qualityStatus: "WARNING",
    batchStatus: "Processed",
  },
  {
    batchId: "4015",
    product: "Ibuprofen 200mg",
    productId: "IBUPROFEN_200MG",
    processStepName: "Completed",
    processStepId: "4",
    stepSequenceNumber: 4,
    actualOutputQty: 187.4,
    yieldPercentage: 97.6,
    batchStartTime: new Date("2025-10-05T05:24:00"),
    operator: "Charlie",
    equipmentId: "CT-03",
    plannedMaterialQty: 153.725,
    actualMaterialQty: 192,
    plannedOutputQty: 150.533,
    plannedStepDurationMinutes: 258.96,
    actualStepDurationMinutes: 324,
    temperature: 23.9,
    humidity: 42,
    deviationFlag: false,
    qualityStatus: "GOOD",
    batchStatus: "Scheduled",
  },
  
];

const staticDeviationData: Record<string, StepDeviation[]> = {
  "4006": [{ batch_id: "4006", process_step_id: "3", deviation_status: "NO_DEVIATION", deviations: [] }],
  "4007": [{ batch_id: "4007", process_step_id: "2", deviation_status: "NO_DEVIATION", deviations: [] }],
  "4010": [{ batch_id: "4010", process_step_id: "1", deviation_status: "NO_DEVIATION", deviations: [] }],
  "4001": [{ batch_id: "4001", process_step_id: "3", deviation_status: "DEVIATED", deviations: [] }],
  "4002": [{ batch_id: "4002", process_step_id: "2", deviation_status: "DEVIATED", deviations: [] }],
  "4004": [{ batch_id: "4004", process_step_id: "1", deviation_status: "DEVIATED", deviations: [] }],
  "4015": [{ batch_id: "4015", process_step_id: "4", deviation_status: "NO_DEVIATION", deviations: [] }],
  "4020": [{ batch_id: "4020", process_step_id: "1", deviation_status: "NO_DEVIATION", deviations: [] }],
  "4021": [{ batch_id: "4021", process_step_id: "5", deviation_status: "NO_DEVIATION", deviations: [] }],
  "4022": [{ batch_id: "4022", process_step_id: "4", deviation_status: "NO_DEVIATION", deviations: [] }],
  "4023": [{ batch_id: "4023", process_step_id: "2", deviation_status: "NO_DEVIATION", deviations: [] }],
};

async function fetchDeviationsForBatch(batchId: string): Promise<StepDeviation[]> {
  return Promise.resolve(staticDeviationData[batchId] || []);
}

// ────────────────────────────────────────────────
// GENERATE PREVIOUS SCHEDULES FOR A PRODUCT
// ────────────────────────────────────────────────
const STEP_NAMES = ["Granulation", "Compression", "Coating", "Mixing", "Blending"];

function generatePreviousSchedules(productName: string): ScheduleRecord[] {
  const records: ScheduleRecord[] = [];
  let batchCounter = 4001;

  for (let daysAgo = 0; daysAgo < 30; daysAgo++) {
    const batchesPerDay = daysAgo % 3 === 0 ? 3 : 2;
    for (let b = 0; b < batchesPerDay; b++) {
      const bId = `B-${batchCounter}`;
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

// ────────────────────────────────────────────────
// DEVIATION CELL
// ────────────────────────────────────────────────
interface DeviationCellProps {
  batch: BatchRecord;
  onViewDetails: () => void;
}

function DeviationCell({ batch, onViewDetails }: DeviationCellProps) {
  const [apiStatus, setApiStatus] = useState<"DEVIATED" | "NO_DEVIATION" | "loading" | "error">("loading");
  const fetchedRef = useRef(false);
  const stepId = batch.processStepId || "";

  useEffect(() => {
    if (fetchedRef.current) return;
    fetchedRef.current = true;
    fetchDeviationsForBatch(batch.batchId)
      .then((data) => {
        const step = data.find((d) => d.process_step_id === stepId) ?? null;
        setApiStatus(step ? step.deviation_status : "NO_DEVIATION");
      })
      .catch(() => setApiStatus("error"));
  }, [batch.batchId, stepId]);

  const isDeviated = apiStatus === "DEVIATED";
  const isLoading = apiStatus === "loading";

  return (
    <button
      onClick={onViewDetails}
      className={cn(
        "inline-flex flex-col items-center justify-center gap-0.5 px-3 py-2 rounded-xl border text-xs font-semibold transition-all min-w-[80px]",
        isLoading
          ? "border-gray-200 bg-gray-50 text-gray-400 cursor-wait"
          : isDeviated
            ? "border-red-200 bg-red-50 text-red-600 hover:bg-red-100 hover:border-red-300 cursor-pointer"
            : apiStatus === "error"
              ? "border-gray-200 bg-gray-50 text-gray-400"
              : "border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 hover:border-emerald-300 cursor-pointer",
      )}
    >
      {isLoading ? (
        <>
          <span className="w-3 h-3 border-2 border-gray-300 border-t-gray-500 rounded-full animate-spin" />
          <span>Checking</span>
        </>
      ) : apiStatus === "error" ? (
        "N/A"
      ) : isDeviated ? (
        <>
          <Eye className="h-4 w-4" />
          <span>Devited</span>
        </>
      ) : (
        <>
          <Eye className="h-4 w-4" />
          <span>Success</span>
        </>
      )}
    </button>
  );
}

// ────────────────────────────────────────────────
// INSIGHTS DIALOG
// ────────────────────────────────────────────────
function BatchDetailView({ batch }: { batch: BatchRecord }) {
  const prediction = { current_cost: 1085.62, optimized_cost: 1043.62, expected_saving: 42.0 };
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        {[
          { label: "Product", value: batch.product },
          { label: "Stage", value: batch.processStepName },
          { label: "Output (kg)", value: String(batch.actualOutputQty ?? "—") },
          { label: "Yield", value: `${batch.yieldPercentage.toFixed(2)}%` },
        ].map((item) => (
          <div key={item.label} className="rounded-xl bg-gray-50 border border-gray-100 p-3">
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{item.label}</p>
            <p className="text-sm font-bold text-gray-900 mt-0.5">{item.value}</p>
          </div>
        ))}
      </div>
      <div className="rounded-xl bg-violet-50 border border-violet-100 p-4">
        <div className="flex items-center gap-2 mb-2">
          <Lightbulb className="w-4 h-4 text-violet-600" />
          <span className="text-xs font-bold text-violet-700 uppercase tracking-wider">AI Optimization Suggestion</span>
        </div>
        <p className="text-sm text-violet-800 leading-relaxed">
          Resolve the deviation and reprocess from this step. Estimated cost saving: up to $
          {prediction.expected_saving.toFixed(2)} per batch.
        </p>
        <div className="grid grid-cols-3 gap-2 mt-3">
          {[
            {
              label: "Current Cost",
              val: `$${prediction.current_cost.toFixed(2)}`,
              c: "text-gray-800",
              bg: "bg-white border-gray-200",
            },
            {
              label: "Optimized",
              val: `$${prediction.optimized_cost.toFixed(2)}`,
              c: "text-emerald-700",
              bg: "bg-emerald-50 border-emerald-200",
            },
            {
              label: "Saving",
              val: `-$${prediction.expected_saving.toFixed(2)}`,
              c: "text-teal-700",
              bg: "bg-teal-50 border-teal-200",
            },
          ].map((item) => (
            <div key={item.label} className={cn("rounded-lg border p-2.5", item.bg)}>
              <p className="text-[9px] font-bold text-gray-400 uppercase tracking-wider">{item.label}</p>
              <p className={cn("text-sm font-extrabold mt-0.5", item.c)}>{item.val}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ────────────────────────────────────────────────
// BATCH METRICS DIALOG (for previous schedules)
// ────────────────────────────────────────────────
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

// ────────────────────────────────────────────────
// INLINE PREVIOUS SCHEDULES TABLE
// ────────────────────────────────────────────────
function InlinePreviousSchedules({
  productName,
  onRunSchedule,
  onEditSchedule,
}: {
  productName: string;
  onRunSchedule: (record: ScheduleRecord) => void;
  onEditSchedule: (record: ScheduleRecord) => void;
}) {
  const schedules = useMemo(() => generatePreviousSchedules(productName), [productName]);
  const [detailRecord, setDetailRecord] = useState<ScheduleRecord | null>(null);

  return (
    <div className="bg-gray-50/80 border-t border-gray-100">
      <div className="px-6 py-3 flex items-center justify-between">
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
          Previous Schedules — {productName}
        </p>
        <Badge variant="outline" className="text-xs">{schedules.length} records</Badge>
      </div>
      <div className="overflow-x-auto max-h-[400px] overflow-y-auto">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/40">
              <TableHead className="text-xs py-2">Product Name</TableHead>
              <TableHead className="text-xs py-2">Batch ID</TableHead>
              <TableHead className="text-xs py-2">Scheduled Date</TableHead>
              <TableHead className="text-xs py-2 text-center">Status</TableHead>
              <TableHead className="text-xs py-2 text-center">Details</TableHead>
              <TableHead className="text-xs py-2 text-center">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {schedules.slice(0, 20).map((record) => (
              <TableRow key={record.batchId} className="hover:bg-muted/30">
                <TableCell className="text-sm font-medium py-2">{record.product}</TableCell>
                <TableCell className="text-sm py-2 font-mono">{record.batchId}</TableCell>
                <TableCell className="text-sm py-2">{format(record.scheduledDate, "MMM dd, yyyy hh:mm a")}</TableCell>
                <TableCell className="py-2 text-center">
                  {record.status === "Deviated" ? (
                    <Badge variant="destructive" className="text-xs gap-1">
                      <AlertTriangle className="h-3 w-3" /> Deviated
                    </Badge>
                  ) : (
                    <Badge className="bg-emerald-100 text-emerald-700 border border-emerald-300 text-xs gap-1">
                      <CheckCircle className="h-3 w-3" /> Completed
                    </Badge>
                  )}
                </TableCell>
                <TableCell className="py-2 text-center">
                  <Button variant="outline" size="sm" className="h-7 text-xs gap-1.5"
                    onClick={() => setDetailRecord(record)}>
                    <Eye className="h-3.5 w-3.5" /> More Details
                  </Button>
                </TableCell>
                <TableCell className="py-2 text-center">
                  <div className="flex items-center justify-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="h-7 text-xs gap-1"
                      onClick={() => onRunSchedule(record)}
                    >
                      <Play className="h-3 w-3" /> Run
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="h-7 text-xs gap-1"
                      onClick={() => onEditSchedule(record)}
                    >
                      <Edit className="h-3 w-3" /> Edit
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <BatchMetricsDialog
        record={detailRecord}
        open={!!detailRecord}
        onClose={() => setDetailRecord(null)}
      />
    </div>
  );
}

// ────────────────────────────────────────────────
// MAIN PAGE
// ────────────────────────────────────────────────
export default function BatchMonitoring() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const viewMode = searchParams.get("view") as "processed" | "scheduled" | null;

  const [batches, setBatches] = useState<BatchRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [deviationFilter, setDeviationFilter] = useState<"all" | "good" | "deviated"| "inprogress">("all");
  const [productFilter, setProductFilter] = useState("all");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [selectedBatch, setSelectedBatch] = useState<BatchRecord | null>(null);
  const [deviationStatuses, setDeviationStatuses] = useState<Record<string, string>>({});

  // Edit dialog state for batch action edit
  const [editBatchRecord, setEditBatchRecord] = useState<BatchRecord | null>(null);
  const [editNewBatchId, setEditNewBatchId] = useState("");

  // Edit dialog shared state
  const [editFrequency, setEditFrequency] = useState("Daily");
  const [editTime, setEditTime] = useState("09:00");

  // Determine page title and subtitle based on view mode
  const pageTitle = viewMode === "processed"
    ? "Processed Batches"
    : viewMode === "scheduled"
      ? "Scheduled Batches"
      : "All Batches";

  const pageSubtitle = viewMode === "processed"
    ? "View all processed batch records"
    : viewMode === "scheduled"
      ? "View all scheduled batch records"
      : "Track and analyze all batch records across production stages";

  useEffect(() => {
    setBatches(staticBatches);
    setLoading(false);
  }, []);

  useEffect(() => {
    if (loading || batches.length === 0) return;
    const loadStatuses = async () => {
      const promises = batches.map(async (batch) => {
        try {
          const data = await fetchDeviationsForBatch(batch.batchId);
          const step = data.find((d) => d.process_step_id === batch.processStepId);
          return [batch.batchId, step ? step.deviation_status : "NO_DEVIATION"] as const;
        } catch {
          return [batch.batchId, "NO_DEVIATION"] as const;
        }
      });
      const results = await Promise.all(promises);
      setDeviationStatuses(Object.fromEntries(results));
    };
    loadStatuses();
  }, [loading, batches]);

  const handleViewDeviationDetails = (batchId: string, product: string) => {
    const steps = batches.filter((b) => b.batchId === batchId);
    const batchRecord = batches.find((b) => b.batchId === batchId);
    const isGoodBatch = batchRecord?.deviationFlag === false;
    const currentStage = batchRecord?.processStepName ?? "";
    navigate(`/batches/${batchId}`, { state: { product, steps, isGoodBatch, currentStage } });
  };

  const filteredBatches = batches.filter((batch) => {
    // Apply view mode filter
    if (viewMode === "processed" && batch.batchStatus !== "Processed") return false;
    if (viewMode === "scheduled" && batch.batchStatus !== "Scheduled") return false;

    if (searchQuery && !batch.batchId.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    if (productFilter !== "all" && batch.product !== productFilter) return false;
    if (startDate) {
      const start = startOfDay(new Date(startDate));
      if (endDate) {
        const end = endOfDay(new Date(endDate));
        if (!isWithinInterval(batch.batchStartTime, { start, end })) return false;
      } else {
        if (!isSameDay(batch.batchStartTime, start)) return false;
      }
    }
    const status = deviationStatuses[batch.batchId] ?? "NO_DEVIATION";
if (deviationFilter === "good") return status === "NO_DEVIATION" && batch.batchStatus !== "Scheduled";
if (deviationFilter === "deviated") return status === "DEVIATED";
if (deviationFilter === "inprogress") {
  const isDeviated = status === "DEVIATED" || batch.deviationFlag;
  return batch.batchStatus === "Scheduled" && !isDeviated;
}
return true;

  });

  const resetFilters = () => {
    setSearchQuery("");
    setDeviationFilter("all");
    setProductFilter("all");
    setStartDate("");
    setEndDate("");
  };

  const hasActiveFilters =
    searchQuery ||
    deviationFilter !== "all" ||
    productFilter !== "all" ||
    startDate ||
    endDate;
  const goodCount = Object.values(deviationStatuses).filter((s) => s === "NO_DEVIATION").length;
  const deviatedCount = Object.values(deviationStatuses).filter((s) => s === "DEVIATED").length;
  const uniqueProducts = [...new Set(batches.map((b) => b.product))];

  const LIST_COLS = ["BATCH ID", "PRODUCT", "CURRENT STAGE", "STATUS", "TIMESTAMP", "BATCH TYPE", "ACTION"];




  // Handle run from batch record action
  const handleRunBatch = (batch: BatchRecord) => {
    if (batch.batchStatus === "Scheduled") {
      toast.error("The batch is already running", {
        description: `Batch ${batch.batchId} is already in progress. Try it with a new batch ID.`,
      });
      return;
    }
    const newBatch: BatchRecord = {
      ...batch,
      processStepName: "Granulation",
      processStepId: "3",
      stepSequenceNumber: 3,
      batchStartTime: new Date(),
      deviationFlag: false,
      qualityStatus: "GOOD",
      batchStatus: "Scheduled",
    };
    setBatches((prev) => [newBatch, ...prev]);
    setDeviationStatuses((prev) => ({
      ...prev,
      [newBatch.batchId]: "NO_DEVIATION",
    }));
    toast.success("Batch is scheduled", {
      description: `Batch ${batch.batchId} has been scheduled successfully.`,
    });
  };

  // Handle edit from batch record action
  const handleEditBatch = (batch: BatchRecord) => {
    setEditBatchRecord(batch);
    setEditNewBatchId("");
    setEditFrequency("Daily");
    setEditTime("09:00");
  };

  return (
    <DashboardLayout>
      <div className="min-h-full bg-gray-50/50">
        <div className="p-6 space-y-6">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div>
              <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">{pageTitle}</h1>
              <p className="text-sm text-gray-500 mt-0.5">{pageSubtitle}</p>
            </div>
          </div>

          {/* FILTERS */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
            <div className="flex flex-wrap gap-3 items-center">
              <div className="relative flex-1 min-w-[180px]">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="Search batch ID..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 border-gray-200 text-sm h-9"
                  disabled={loading}
                />
              </div>
              <Select value={deviationFilter} onValueChange={(v) => setDeviationFilter(v as any)} disabled={loading}>
                <SelectTrigger className="w-[148px] h-9 border-gray-200 text-sm">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Records</SelectItem>
                  <SelectItem value="good">Success</SelectItem>
                  <SelectItem value="deviated">Deviated</SelectItem>
                  <SelectItem value="inprogress">In Progress</SelectItem>
                </SelectContent>
              </Select>

              <Select value={productFilter} onValueChange={setProductFilter} disabled={loading}>
                <SelectTrigger className="w-[148px] h-9 border-gray-200 text-sm">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Products</SelectItem>
                  {uniqueProducts.map((p) => (
                    <SelectItem key={p} value={p}>
                      {p}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5 h-9">
                <Calendar className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  disabled={loading}
                  className="text-xs bg-transparent border-none outline-none text-gray-700 cursor-pointer w-[110px]"
                />
                <span className="text-gray-300 text-xs">→</span>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  disabled={loading || !startDate}
                  min={startDate}
                  className={cn(
                    "text-xs bg-transparent border-none outline-none cursor-pointer w-[110px]",
                    !startDate ? "text-gray-300 cursor-not-allowed" : "text-gray-700",
                  )}
                />
                {(startDate || endDate) && (
                  <button
                    onClick={() => {
                      setStartDate("");
                      setEndDate("");
                    }}
                    className="text-gray-400 hover:text-gray-700 transition-colors ml-1"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
              {hasActiveFilters && (
                <button
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1.5 px-3 h-9 rounded-lg border border-gray-200 text-xs font-semibold text-gray-600 hover:bg-gray-50 transition-colors"
                >
                  <X className="w-3 h-3" /> Clear filters
                </button>
              )}
            </div>
            {startDate && !endDate && (
              <p className="text-[11px] text-amber-600 mt-2 flex items-center gap-1.5">
                <Calendar className="w-3 h-3" /> Showing records for {format(new Date(startDate), "dd MMM yyyy")} only.
              </p>
            )}
            {startDate && endDate && (
              <p className="text-[11px] text-blue-600 mt-2 flex items-center gap-1.5">
                <Calendar className="w-3 h-3" /> Showing records from {format(new Date(startDate), "dd MMM yyyy")} to{" "}
                {format(new Date(endDate), "dd MMM yyyy")}
              </p>
            )}
          </div>

          {/* TABLE */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <h2 className="text-base font-bold text-gray-900">Batch Records</h2>
                {!loading && (
                  <span className="text-xs font-semibold text-gray-400 bg-gray-100 rounded-full px-2.5 py-0.5">
                    {filteredBatches.length}
                  </span>
                )}
              </div>
              {!loading && (
                <div className="flex items-center gap-4 text-xs font-semibold">
                  <div className="flex items-center gap-1.5 text-yellow-600">
                    <span className="w-2 h-2 rounded-full bg-yellow-500" /> In-Progess: 4
                  </div>
                  <div className="flex items-center gap-1.5 text-emerald-700">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" /> Success: 2
                  </div>
                  <div className="flex items-center gap-1.5 text-red-600">
                    <span className="w-2 h-2 rounded-full bg-red-500" /> Deviated: {deviatedCount}
                  </div>
                  
                </div>
              )}
            </div>

            {loading ? (
              <div className="flex items-center justify-center gap-3 py-20 text-gray-400">
                <span className="w-5 h-5 border-2 border-gray-200 border-t-violet-500 rounded-full animate-spin" />
                Loading batch records…
              </div>
            ) : error ? (
              <div className="flex items-center justify-center gap-2 py-20 text-red-500 text-sm">
                <AlertTriangle className="w-4 h-4" /> Error: {error}
              </div>
            ) : filteredBatches.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 text-gray-400 gap-2">
                <Search className="w-8 h-8" />
                <p className="text-sm font-medium">No records match the current filters.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse min-w-[900px]">
                  <thead>
                    <tr className="border-b border-gray-100">
                      {LIST_COLS.map((col) => (
                        <th
                          key={col}
                          className="px-4 py-3 text-left text-[10px] font-bold tracking-widest text-gray-400 uppercase first:pl-6"
                        >
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {filteredBatches.slice(0, 50).map((batch, idx) => (
                      <React.Fragment key={`${batch.batchId}-${idx}`}>
                        <tr className="hover:bg-gray-50/70 transition-colors">
                          <td className="px-4 py-3.5 pl-6 font-mono font-bold text-gray-900 text-xs">{batch.batchId}</td>
                          <td className="px-4 py-3.5 text-gray-600 text-sm">{batch.product}</td>
                          <td className="px-4 py-3.5">
                            <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-gray-100 text-gray-700 text-xs font-semibold">
                              {batch.processStepName}
                            </span>
                          </td>
                          <td className="px-4 py-3.5">
                            {(() => {
                              const devStatus = deviationStatuses[batch.batchId];
                              const isDeviated = devStatus === "DEVIATED" || batch.deviationFlag;
                              const isInProgress = batch.batchStatus === "Scheduled" && !isDeviated;
                              if (isDeviated) {
                                return (
                                  <Badge variant="destructive" className="text-xs gap-1">
                                    <AlertTriangle className="h-3 w-3" /> Deviated
                                  </Badge>
                                );
                              }
                              if (isInProgress) {
                                return (
                                  <Badge className="bg-amber-100 text-amber-700 border border-amber-300 text-xs gap-1">
                                    <Clock className="h-3 w-3" /> In Progress
                                  </Badge>
                                );
                              }
                              return (
                                <Badge className="bg-emerald-100 text-emerald-700 border border-emerald-300 text-xs gap-1">
                                  <CheckCircle className="h-3 w-3" /> Success
                                </Badge>
                              );
                            })()}
                          </td>
                          <td className="px-4 py-3.5 text-gray-500 text-xs whitespace-nowrap">
                            {format(batch.batchStartTime, "MMM d, HH:mm")}
                          </td>
                          <td className="px-4 py-3.5 text-xs text-muted-foreground">
                            {batch.batchStatus === "Scheduled" ? "Scheduled" : "Default"}
                          </td>
                          <td className="px-4 py-3.5">
                            <div className="flex items-center gap-0 -space-x-1">
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8 text-emerald-600 hover:bg-emerald-50 hover:text-emerald-700"
                                title="Run"
                                onClick={() => handleRunBatch(batch)}
                              >
                                <Play className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8 text-blue-600 hover:bg-blue-50 hover:text-blue-700"
                                title="View"
                                onClick={() => handleViewDeviationDetails(batch.batchId, batch.product)}
                              >
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8 text-violet-600 hover:bg-violet-50 hover:text-violet-700"
                                title="Edit"
                                onClick={() => handleEditBatch(batch)}
                              >
                                <Edit className="h-4 w-4" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      </React.Fragment>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Insights Dialog */}
      <Dialog open={!!selectedBatch} onOpenChange={() => setSelectedBatch(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="font-mono">Batch {selectedBatch?.batchId}</DialogTitle>
          </DialogHeader>
          {selectedBatch && <BatchDetailView batch={selectedBatch} />}
        </DialogContent>
      </Dialog>

      {/* Edit Dialog for Batch Action */}
      <Dialog
        open={!!editBatchRecord}
        onOpenChange={(open) => {
          if (!open) setEditBatchRecord(null);
        }}
      >
        <DialogContent className="max-w-md">
          {editBatchRecord && (
            <>
              <DialogHeader>
                <DialogTitle>Edit Batch</DialogTitle>
                <DialogDescription>
                  {editBatchRecord.product} — Enter a new batch ID and set frequency to schedule.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-2 mt-1">
                <div className="space-y-1">
                  <label className="text-xs font-medium text-muted-foreground">Current Batch ID</label>
                  <Input value={editBatchRecord.batchId} disabled className="bg-muted" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-muted-foreground">New Batch ID</label>
                  <Input
                    value={editNewBatchId}
                    onChange={(e) => setEditNewBatchId(e.target.value)}
                    placeholder="Enter new batch ID"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-muted-foreground">Product</label>
                  <Input value={editBatchRecord.product} disabled className="bg-muted" />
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
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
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
                <div className="flex gap-3 pt-1">
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => setEditBatchRecord(null)}
                  >
                    Cancel
                  </Button>
                  <Button
                    className="flex-1"
                    onClick={() => {
                      const newId = editNewBatchId.trim() || editBatchRecord.batchId;
                      const oldBatchId = editBatchRecord.batchId;
                      const oldProduct = editBatchRecord.product;
                      const newBatch: BatchRecord = {
                        ...editBatchRecord,
                        batchId: newId,
                        processStepName: "Granulation",
                        processStepId: "3",
                        stepSequenceNumber: 3,
                        batchStartTime: new Date(),
                        deviationFlag: false,
                        qualityStatus: "GOOD",
                        batchStatus: "Scheduled",
                      };
                      // Store old batch in localStorage for previous schedules (In Progress)
                      try {
                        const existing = JSON.parse(localStorage.getItem("movedBatches") || "[]");
                        existing.push({
                          batchId: oldBatchId,
                          product: oldProduct,
                          scheduledDate: new Date().toISOString(),
                          status: "In Progress",
                        });
                        localStorage.setItem("movedBatches", JSON.stringify(existing));
                      } catch {}
                      // Remove old batch from list, add new scheduled one
                      setBatches((prev) => [newBatch, ...prev.filter((b) => b.batchId !== oldBatchId)]);
                      setDeviationStatuses((prev) => {
                        const next = { ...prev, [newId]: "NO_DEVIATION" };
                        delete next[oldBatchId];
                        return next;
                      });
                      toast.success("Batch saved and scheduled", {
                        description: `Batch ${newId} scheduled. Previous batch ${oldBatchId} moved to previous schedules.`,
                      });
                      setEditBatchRecord(null);
                    }}
                  >
                    Save and Run
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}
