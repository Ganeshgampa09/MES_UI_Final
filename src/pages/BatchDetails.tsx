import { useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { DashboardLayout } from "@/components/layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import {
  AlertTriangle,
  CheckCircle,
  ArrowLeft,
  Lightbulb,
  DollarSign,
  TrendingDown,
  FlaskConical,
  Zap,
  ChevronDown,
  ChevronUp,
  AlertCircle,
  Lock,
  X,
  Clock,
  Info,
  Search,
  Bell,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  type DeviationParameter,
  type BatchStep,
  type BatchData,
  DATASET_BATCHES,
  ALL_BATCH_IDS,
  STAGE_ORDER,
  getBatchData,
} from "@/data/batchDetailsData";

// ─────────────────────────────────────────────────
// STEP CARD
// ─────────────────────────────────────────────────
function StepCard({
  step,
  previousStep,
  isLast,
  isHaltStep,
  goldenStep,
  onClearGolden,
}: {
  step: BatchStep;
  previousStep: BatchStep | null;
  isLast: boolean;
  isHaltStep: boolean;
  goldenStep: BatchStep | null;
  onClearGolden: () => void;
}) {
  const [expanded, setExpanded] = useState(step.deviationStatus === "DEVIATED");
  const [alertsOpen, setAlertsOpen] = useState(false);
  const isDeviated = step.deviationStatus === "DEVIATED";
  const prevDeviated = previousStep?.deviationStatus === "DEVIATED";
  const showRootCause = isDeviated && prevDeviated;
  const showComparison = goldenStep !== null;

  const CompareRow = ({
    label,
    current,
    planned,
    golden,
  }: {
    label: string;
    current: string | number;
    planned: string | number;
    golden: string | number;
  }) => {
    const diffCurrent = !isNaN(+current) && !isNaN(+golden) && Math.abs(+current - +golden) > 0.01;
    return (
      <TableRow className={diffCurrent ? "bg-amber-50/60" : ""}>
        <TableCell className="text-sm text-muted-foreground py-2.5">{label}</TableCell>
        <TableCell className={cn("text-sm font-semibold text-center py-2.5", diffCurrent ? "text-amber-700" : "")}>
          {current}
        </TableCell>
        <TableCell className="text-sm font-semibold text-center text-emerald-600 py-2.5">{planned}</TableCell>
        <TableCell className="text-sm font-semibold text-center text-emerald-700 py-2.5">{golden}</TableCell>
      </TableRow>
    );
  };

  return (
    <div className="relative flex gap-4">
      {/* timeline node */}
      <div className="flex flex-col items-center">
        <div
          className={cn(
            "flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 font-bold text-sm z-10",
            isDeviated
              ? "border-amber-500 bg-amber-50 text-amber-700"
              : "border-emerald-500 bg-emerald-50 text-emerald-700",
          )}
        >
          {step.order}
        </div>
        {!isLast && (
          <div
            className={cn(
              "w-0.5 flex-1 mt-1",
              isHaltStep ? "bg-red-300" : isDeviated ? "bg-amber-200" : "bg-emerald-200",
            )}
          />
        )}
      </div>

      {/* card */}
      <div className="flex-1 pb-6">
        <Card
          className={cn(
            "border transition-all",
            isDeviated ? "border-amber-200 shadow-amber-50 shadow-md" : "border-border",
          )}
        >
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-base">
                  {step.stepId} — {step.stepName}
                </CardTitle>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Output: {step.actualOutputQty} kg &nbsp;|&nbsp;
                  <span
                    className={cn(
                      "font-semibold",
                      step.yieldPercentage < 97
                        ? "text-red-600"
                        : step.yieldPercentage < 98
                          ? "text-amber-600"
                          : "text-emerald-600",
                    )}
                  >
                    Yield {step.yieldPercentage.toFixed(2)}%
                  </span>
                </p>
              </div>
              <div className="flex items-center gap-2">
                {isDeviated ? (
                  <>
                    <Badge className="bg-amber-100 text-amber-800 border border-amber-300 gap-1">
                      <AlertTriangle className="h-3 w-3" />
                      Deviated
                    </Badge>
                    <Button
                      variant="outline"
                      size="sm"
                      className="gap-1 h-7 text-xs border-red-300 text-red-700 hover:bg-red-50"
                      onClick={(e) => {
                        e.stopPropagation();
                        setAlertsOpen(true);
                      }}
                    >
                      <Bell className="h-3 w-3" />
                      Alerts
                    </Button>
                  </>
                ) : (
                  <Badge className="bg-emerald-100 text-emerald-800 border border-emerald-300 gap-1">
                    <CheckCircle className="h-3 w-3" />
                    Completed
                  </Badge>
                )}
                <Button variant="ghost" size="sm" onClick={() => setExpanded(!expanded)} className="h-7 w-7 p-0">
                  {expanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                </Button>

                {/* Alerts Dialog */}
                <Dialog open={alertsOpen} onOpenChange={setAlertsOpen}>
                  <DialogContent className="max-w-lg">
                    <DialogHeader>
                      <DialogTitle className="flex items-center gap-2">
                        <AlertTriangle className="h-5 w-5 text-red-500" />
                        Active Alerts — {step.stepId}
                      </DialogTitle>
                    </DialogHeader>
                    <div className="space-y-3 max-h-[60vh] overflow-y-auto">
                      {(() => {
                        const severity = step.deviations.some((d) => Math.abs(d.deviation_percent) > 5)
                          ? "critical"
                          : "info";
                        const severityStyles =
                          severity === "critical"
                            ? {
                                bg: "bg-red-50 border-red-200",
                                icon: <AlertTriangle className="h-5 w-5 text-red-500" />,
                                badgeCls: "bg-destructive text-destructive-foreground",
                              }
                            : {
                                bg: "bg-purple-50 border-purple-200",
                                icon: <Info className="h-5 w-5 text-purple-500" />,
                                badgeCls: "bg-purple-500 text-white",
                              };
                        return (
                          <div className={cn("rounded-xl border p-5", severityStyles.bg)}>
                            <div className="flex items-start gap-4">
                              <div className="mt-0.5 shrink-0">{severityStyles.icon}</div>
                              <div className="flex-1 min-w-0">
                                <p className="font-medium text-sm">
                                  {step.deviations.length > 0
                                    ? step.deviations[0].parameter.replace(/_/g, " ")
                                    : "Deviation"}{" "}
                                  in {step.stepName} — Deviated yield (Yield: {step.yieldPercentage.toFixed(2)}%)
                                </p>
                                <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1.5 flex-wrap">
                                  <span>{step.stepId}</span>
                                  <span>•</span>
                                  <span>{step.stepName}</span>
                                  <span>•</span>
                                  <span>
                                    {step.deviations.some((d) => Math.abs(d.deviation_percent) > 5)
                                      ? "WARNING"
                                      : "GOOD"}
                                  </span>
                                </div>
                                {step.deviations.map((dev) => (
                                  <div key={dev.parameter} className="flex items-center gap-2 mt-2">
                                    <Badge
                                      variant="outline"
                                      className={cn(
                                        "text-xs",
                                        Math.abs(dev.deviation_percent) > 5
                                          ? "border-red-300 text-red-600"
                                          : "border-amber-300 text-amber-600",
                                      )}
                                    >
                                      {dev.parameter.replace(/_/g, " ")}: {dev.deviation_percent > 0 ? "+" : ""}
                                      {dev.deviation_percent.toFixed(2)}%
                                    </Badge>
                                  </div>
                                ))}
                                <div className="flex items-center gap-1 text-xs text-muted-foreground mt-2">
                                  <Clock className="h-3 w-3" />
                                  <span>Detected during batch execution</span>
                                </div>
                              </div>
                              <Badge className={cn("text-xs shrink-0", severityStyles.badgeCls)}>{severity}</Badge>
                            </div>
                          </div>
                        );
                      })()}
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
          </CardHeader>

          {expanded && (
            <CardContent className="space-y-4 pt-0">
              {/* root-cause alert */}
              {/* {showRootCause && !showComparison && (
                <div className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3">
                  <AlertCircle className="h-4 w-4 text-red-600 mt-0.5 shrink-0"/>
                  <div>
                    <p className="text-sm font-semibold text-red-700">
                      Possible Root Cause from {previousStep!.stepId} ({previousStep!.stepName})
                    </p>
                    <p className="text-xs text-red-600 mt-0.5">
                      The deviation may have originated from the previous step — specifically:{" "}
                      <span className="font-medium">
                        {previousStep!.deviations.length > 0
                          ? previousStep!.deviations.map((d) => d.parameter.replace(/_/g, " ")).join(", ")
                          : "process parameters"}
                      </span>.
                      Review {previousStep!.stepName} parameters before reprocessing.
                    </p>
                  </div>
                </div>
              )} */}

              {/* ── COMPARISON MODE ── */}
              {showComparison ? (
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-xs font-semibold uppercase text-muted-foreground tracking-wide">
                      Comparison with Golden Batch
                    </p>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-7 w-7 p-0 text-muted-foreground hover:text-foreground"
                      onClick={onClearGolden}
                      title="Remove comparison"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="rounded-md border overflow-hidden">
                    <Table>
                      <TableHeader>
                        <TableRow className="bg-muted/40">
                          <TableHead className="text-xs py-2">Parameter</TableHead>
                          <TableHead className="text-xs py-2 text-center">Current</TableHead>
                          <TableHead className="text-xs py-2 text-center">Planned</TableHead>
                          <TableHead className="text-xs py-2 text-center text-emerald-700">Golden</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        <CompareRow
                          label="Output (kg)"
                          current={step.actualOutputQty}
                          planned={step.plannedOutputQty}
                          golden={goldenStep!.actualOutputQty}
                        />
                        <CompareRow
                          label="Yield %"
                          current={step.yieldPercentage.toFixed(2)}
                          planned={((step.plannedOutputQty / step.plannedMaterialQty) * 100).toFixed(2)}
                          golden={goldenStep!.yieldPercentage.toFixed(2)}
                        />
                        <CompareRow
                          label="Duration (min)"
                          current={step.actualDurationMinutes}
                          planned={step.plannedDurationMinutes}
                          golden={goldenStep!.actualDurationMinutes}
                        />
                        <CompareRow
                          label="Temperature (°C)"
                          current={step.temperature}
                          planned={25.0}
                          golden={goldenStep!.temperature}
                        />
                        <CompareRow
                          label="Humidity (%)"
                          current={step.humidity}
                          planned={45}
                          golden={goldenStep!.humidity}
                        />
                      </TableBody>
                    </Table>
                  </div>
                </div>
              ) : (
                /* ── NORMAL MODE ── */
                <>
                  {/* DEVIATED PARAMETERS — only for deviated steps */}
                  {isDeviated && (
                    <div>
                      <p className="text-xs font-semibold uppercase text-muted-foreground mb-2 tracking-wide">
                        Deviated Parameters
                      </p>
                      <div className="rounded-md border overflow-hidden">
                        <Table>
                          <TableHeader>
                            <TableRow className="bg-muted/40">
                              <TableHead className="text-xs py-2">Parameter</TableHead>
                              <TableHead className="text-xs py-2">Deviation %</TableHead>
                              {/* <TableHead className="text-xs py-2">Direction</TableHead> */}
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {step.deviations.length > 0 ? (
                              step.deviations.map((dev) => (
                                <TableRow key={dev.parameter}>
                                  <TableCell className="capitalize text-sm font-medium py-2">
                                    {dev.parameter.replace(/_/g, " ")}
                                  </TableCell>
                                  <TableCell
                                    className={cn(
                                      "font-mono font-semibold text-sm py-2",
                                      dev.deviation_percent < 0 ? "text-blue-600" : "text-red-600",
                                    )}
                                  >
                                    {dev.deviation_percent > 0 ? "+" : ""}
                                    {dev.deviation_percent.toFixed(2)}%
                                  </TableCell>
                                  <TableCell className="py-2">
                                    {/* <Badge variant="outline" className={cn(
                                      "text-xs rounded-full",
                                      dev.deviation_percent < 0
                                        ? "border-blue-300 text-blue-600"
                                        : "border-red-300 text-red-600",
                                    )}>
                                      {dev.deviation_percent < 0 ? "Below" : "Above"} target
                                    </Badge> */}
                                  </TableCell>
                                </TableRow>
                              ))
                            ) : (
                              <TableRow>
                                <TableCell className="capitalize text-sm font-medium py-2">
                                  Process Parameters
                                </TableCell>
                                <TableCell className="font-mono font-semibold text-sm py-2 text-red-600">
                                  +6.50%
                                </TableCell>
                                <TableCell className="py-2">
                                  <Badge variant="outline" className="text-xs rounded-full border-red-300 text-red-600">
                                    Above target
                                  </Badge>
                                </TableCell>
                              </TableRow>
                            )}
                          </TableBody>
                        </Table>
                      </div>
                    </div>
                  )}

                  {/* STEP METRICS — always shown */}
                  <div>
                    <p className="text-xs font-semibold uppercase text-muted-foreground mb-2 tracking-wide">
                      Step Metrics
                    </p>
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                      {[
                        // { label: "Planned Output",   value: `${step.plannedOutputQty} kg` },
                        { label: "Output", value: `${step.actualOutputQty} kg` },
                        // { label: "Planned Duration", value: `${step.plannedDurationMinutes} min` },
                        { label: "Duration", value: `${step.actualDurationMinutes} min` },
                        { label: "Temperature", value: `${step.temperature}°C` },
                        { label: "Humidity", value: `${step.humidity}%` },
                        // { label: "Planned Material", value: `${step.plannedMaterialQty} kg` },
                        { label: " Material", value: `${step.actualMaterialQty} kg` },
                      ].map((item) => (
                        <div key={item.label} className="rounded-md border bg-muted/20 px-3 py-2">
                          <p className="text-xs text-muted-foreground">{item.label}</p>
                          <p className="text-sm font-semibold mt-0.5">{item.value}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </CardContent>
          )}
        </Card>

        {/* halt banner */}
        {isHaltStep && (
          <div className="mt-3 flex items-center gap-3 rounded-lg border border-red-300 bg-red-50 px-4 py-3">
            <div className="rounded-full bg-red-100 p-1.5">
              <Lock className="h-4 w-4 text-red-600" />
            </div>
            <div className="flex justify-between w-[800px] ">
              <div>
                <p className="text-sm font-semibold text-red-700">
                  Process devaited at {step.stepId} — {step.stepName}
                </p>
                <p className="text-xs text-red-500 mt-0.5">Select Stop or Continue button for further steps </p>
              </div>
              <div className="gap-4 flex">
                <Button> Stop</Button>
                <Button>Continue</Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────
// LOCKED STEP CARD
// ─────────────────────────────────────────────────
function LockedStepCard({ step, isLast }: { step: BatchStep; isLast: boolean }) {
  return (
    <div className="relative flex gap-4">
      <div className="flex flex-col items-center">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-dashed border-muted-foreground/30 bg-muted/30 text-muted-foreground/40 font-bold text-sm z-10">
          {step.order}
        </div>
        {!isLast && <div className="w-0.5 flex-1 mt-1 bg-muted/30" />}
      </div>
      <div className="flex-1 pb-6">
        <Card className="border border-dashed border-muted-foreground/20 bg-muted/10 opacity-50">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-base text-muted-foreground/60">
                  {step.stepId} — {step.stepName}
                </CardTitle>
                <p className="text-xs text-muted-foreground/40 mt-0.5">Not executed</p>
              </div>
              {/* <Badge variant="outline" className="border-dashed border-muted-foreground/30 text-muted-foreground/50 gap-1">
                <Lock className="h-3 w-3"/>Locked
              </Badge> */}
            </div>
          </CardHeader>
        </Card>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────
// IN-PROGRESS STEP CARD
// ─────────────────────────────────────────────────
function InProgressStepCard({ step, isLast }: { step: BatchStep; isLast: boolean }) {
  return (
    <div className="relative flex gap-4">
      <div className="flex flex-col items-center">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-blue-400 bg-blue-50 text-blue-600 font-bold text-sm z-10 animate-pulse">
          {step.order}
        </div>
        {!isLast && <div className="w-0.5 flex-1 mt-1 bg-blue-200" />}
      </div>
      <div className="flex-1 pb-6">
        <Card className="border border-blue-200 bg-blue-50/30">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-base">
                  {step.stepId} — {step.stepName}
                </CardTitle>
                <p className="text-xs text-muted-foreground mt-0.5">Currently in progress…</p>
              </div>
              <Badge className="bg-blue-100 text-blue-700 border border-blue-300 gap-1">
                <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                In Progress
              </Badge>
            </div>
          </CardHeader>
        </Card>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────
// MAIN PAGE
// ─────────────────────────────────────────────────
export default function BatchDetail() {
  const { batchId } = useParams<{ batchId: string }>();
  const navigate = useNavigate();
  const location = useLocation();

  // ── Read flags passed from BatchMonitoring ──
  const isGoodBatchFromNav: boolean = location.state?.isGoodBatch ?? false;
  const currentStage: string = location.state?.currentStage ?? "";
  const currentStageOrder = STAGE_ORDER[currentStage] ?? 0;

  const [showGoldenSelect, setShowGoldenSelect] = useState(false);
  const [selectedGoldenId, setSelectedGoldenId] = useState("");
  const [showPrevSchedules, setShowPrevSchedules] = useState(false);

  const batchData = getBatchData(
    batchId ?? "UNKNOWN",
    isGoodBatchFromNav,
    location.state?.product,
    location.state?.startTime,
  );

  const goldenBatch: BatchData | null = selectedGoldenId ? getBatchData(selectedGoldenId) : null;
  const totalSteps = batchData.steps.length;

  // For deviated batches, find the step matching currentStage
  const deviatedStageIndex =
    !isGoodBatchFromNav && currentStageOrder > 0
      ? batchData.steps.findIndex((s) => STAGE_ORDER[s.stepName] === currentStageOrder)
      : batchData.steps.findIndex((s) => s.deviationStatus === "DEVIATED");

  const hasDeviation = !isGoodBatchFromNav && deviatedStageIndex !== -1;

  // For success batches: completed = steps up to currentStage, next = in-progress
  // For deviated batches: completed = steps before deviatedStageIndex
  const completedSteps = isGoodBatchFromNav
    ? currentStage === "Completed" || currentStageOrder >= 6
      ? totalSteps
      : currentStageOrder
    : hasDeviation
      ? deviatedStageIndex
      : totalSteps;

  const overallYield = hasDeviation
    ? batchData.steps[deviatedStageIndex].yieldPercentage
    : batchData.steps[totalSteps - 1].yieldPercentage;

  const haltedStepName = hasDeviation ? batchData.steps[deviatedStageIndex].stepName : null;

  function getGoldenStep(step: BatchStep): BatchStep | null {
    if (!goldenBatch) return null;
    return goldenBatch.steps.find((gs) => gs.stepName === step.stepName) ?? goldenBatch.steps[step.order - 1] ?? null;
  }
  function clearGolden() {
    setSelectedGoldenId("");
    setShowGoldenSelect(false);
  }

  // Determine step role based on currentStage
  function getStepRole(index: number): "completed" | "deviated" | "locked" {
    const stepOrder = STAGE_ORDER[batchData.steps[index].stepName] ?? index + 1;

    if (isGoodBatchFromNav) {
      // SUCCESS BATCH
      if (currentStage === "Completed" || currentStageOrder >= 6) return "completed";
      if (stepOrder < currentStageOrder) return "completed";
      if (stepOrder === currentStageOrder) return "completed";
      // if (stepOrder === currentStageOrder + 1) return "inprogress";
      return "locked";
    } else {
      // DEVIATED BATCH
      if (index < deviatedStageIndex) return "completed";
      if (index === deviatedStageIndex) return "deviated";
      return "locked";
    }
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* back */}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate(location.state?.from === "dashboard" ? "/dashboard" : "/All Batches")}
          className="gap-2 text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />{" "}
          {location.state?.from === "dashboard" ? "Back to Dashboard" : "Back to Batches"}
        </Button>

        {/* header */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight flex items-center gap-3">
              <FlaskConical className="h-6 w-6 text-primary" />
              Batch {batchData.batchId}
            </h1>
            <p className="text-muted-foreground mt-1">
              {batchData.product} &nbsp;·&nbsp; Started {batchData.startTime}
            </p>
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            <Button variant="outline" size="sm" className="gap-2" onClick={() => navigate("/previous-schedules", { state: { sourceProduct: batchData.product, sourceBatchId: batchData.batchId } })}>
              <Clock className="h-4 w-4" />
              Previous Schedules
            </Button>

            {!showGoldenSelect ? (
              <Button
                variant="outline"
                size="sm"
                className="gap-2 border-amber-300 text-amber-700 hover:bg-amber-50"
                onClick={() => setShowGoldenSelect(true)}
              >
                <Lightbulb className="h-4 w-4 text-amber-500" />
                Compare with Golden Batch
              </Button>
            ) : (
              <div className="flex items-center gap-2">
                <Select value={selectedGoldenId} onValueChange={setSelectedGoldenId}>
                  <SelectTrigger className="w-[200px] border-amber-300 text-amber-700">
                    <SelectValue placeholder="Select batch ID..." />
                  </SelectTrigger>
                  <SelectContent className="max-h-60">
                    {ALL_BATCH_IDS.filter((id) => id !== batchId).map((id) => (
                      <SelectItem key={id} value={id}>
                        {id} — {DATASET_BATCHES[id]?.product ?? "Unknown"}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-muted-foreground" onClick={clearGolden}>
                  <X className="h-4 w-4" />
                </Button>
              </div>
            )}
          </div>
        </div>

        {/* summary cards */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <Card>
            <CardContent className="p-4 text-center">
              <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Total Steps</p>
              <p className="text-3xl font-bold">{totalSteps}</p>
            </CardContent>
          </Card>

          <Card className="border-emerald-200">
            <CardContent className="p-4 text-center">
              <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Completed steps</p>
              <p className="text-3xl font-bold text-emerald-600">{completedSteps}</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 text-center">
              <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
                {hasDeviation ? "Yield" : "Final Yield"}
              </p>
              <p
                className={cn(
                  "text-3xl font-bold",
                  overallYield < 97 ? "text-red-600" : overallYield < 98 ? "text-amber-600" : "text-emerald-600",
                )}
              >
                {overallYield.toFixed(1)}%
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">LAST RUN</p>
              <p className="text-2xl ">Mar 11 2026</p>
            </CardContent>
          </Card>
        </div>

        {/* AI suggestion — for both deviated and success batches */}
        <Card className={cn("border-blue-200", hasDeviation ? "bg-blue-50/40" : "bg-emerald-50/40 border-emerald-200")}>
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              <div className="rounded-full bg-amber-100 p-2 shrink-0">
                <Lightbulb className="h-5 w-5 text-amber-500" />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-sm">AI Optimization Suggestion</p>
                {hasDeviation ? (
                  <p className="text-sm text-muted-foreground mt-1">
                    Process deviated at{" "}
                    <span className="font-medium">
                      {batchData.steps[deviatedStageIndex].stepId} — {batchData.steps[deviatedStageIndex].stepName}
                    </span>
                    . Reduce the temperature to 4 deg, humidity to 5% in granulation stage and increase the RPM of
                    machine(CT-02) in granulation . Estimated cost saving by correcting root causes early:{" "}
                    <span className="font-semibold text-emerald-700">up to $42.00 per batch</span>.
                  </p>
                ) : (
                  <p className="text-sm text-muted-foreground mt-1">
                    Batch is progressing well. Consider optimizing{" "}
                    <span className="font-medium">drying temperature by 2°C</span> and{" "}
                    <span className="font-medium">reducing granulation mixing time by 3 min</span> to improve throughput
                    without impacting yield. Estimated cost saving:{" "}
                    <span className="font-semibold text-emerald-700">up to $18.50 per batch</span>.
                  </p>
                )}
                <div className="mt-3 flex flex-wrap gap-3">
                  {(hasDeviation
                    ? [
                        { icon: DollarSign, label: "Current Cost", value: "$1,085.62", color: "text-foreground" },
                        { icon: TrendingDown, label: "Optimized Cost", value: "$1,043.62", color: "text-emerald-600" },
                        { icon: Zap, label: "You Save", value: "-$42.00", color: "text-emerald-700" },
                      ]
                    : [
                        { icon: DollarSign, label: "Current Cost", value: "$1,024.30", color: "text-foreground" },
                        { icon: TrendingDown, label: "Optimized Cost", value: "$1,005.80", color: "text-emerald-600" },
                        { icon: Zap, label: "You Save", value: "-$18.50", color: "text-emerald-700" },
                      ]
                  ).map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center gap-1.5 rounded-md border bg-background px-3 py-2"
                    >
                      <item.icon className="h-3.5 w-3.5 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">{item.label}:</span>
                      <span className={cn("text-sm font-bold", item.color)}>{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {goldenBatch && (
          <Card className="border-emerald-200 bg-emerald-50/30">
            <CardContent className="p-3 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-emerald-600 shrink-0" />
                <p className="text-sm text-emerald-800">
                  Comparing with <span className="font-semibold">Batch {goldenBatch.batchId}</span> (
                  {goldenBatch.product})
                </p>
              </div>
              <Button
                variant="ghost"
                size="sm"
                className="h-7 text-xs text-muted-foreground gap-1"
                onClick={clearGolden}
              >
                <X className="h-3.5 w-3.5" />
                Clear all
              </Button>
            </CardContent>
          </Card>
        )}

        {/* process steps */}
        <div>
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">Process Steps</h2>

          <div>
            {batchData.steps.map((step, index) => {
              const isLast = index === batchData.steps.length - 1;
              const role = getStepRole(index);

              if (role === "locked") return <LockedStepCard key={step.stepId} step={step} isLast={isLast} />;
              // if (role === "inprogress") return <InProgressStepCard key={step.stepId} step={step} isLast={isLast}/>;

              // completed or deviated → use StepCard
              const isHaltStep = role === "deviated";
              // Force step to show as NO_DEVIATION for completed steps in deviated batches
              const displayStep =
                role === "completed" && !isGoodBatchFromNav
                  ? { ...step, deviationStatus: "NO_DEVIATION" as const, deviations: [] }
                  : step;

              return (
                <StepCard
                  key={step.stepId}
                  step={displayStep}
                  previousStep={index > 0 ? batchData.steps[index - 1] : null}
                  isLast={isLast}
                  isHaltStep={isHaltStep}
                  goldenStep={getGoldenStep(step)}
                  onClearGolden={clearGolden}
                />
              );
            })}
          </div>
        </div>

        {/* Previous Schedules Dialog */}
        <Dialog open={showPrevSchedules} onOpenChange={setShowPrevSchedules}>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-muted-foreground" />
                Previous Schedules
              </DialogTitle>
            </DialogHeader>
            <div className="rounded-md border overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/40">
                    <TableHead className="text-xs py-2">Batch ID</TableHead>
                    <TableHead className="text-xs py-2">Product</TableHead>
                    <TableHead className="text-xs py-2">Scheduled Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {[
                    { id: batchData.batchId, product: batchData.product, date: "2025-06-01 09:00 AM" },
                    { id: batchData.batchId, product: batchData.product, date: "2025-05-15 10:30 AM" },
                    { id: batchData.batchId, product: batchData.product, date: "2025-04-28 08:00 AM" },
                    { id: batchData.batchId, product: batchData.product, date: "2025-04-10 11:00 AM" },
                    { id: batchData.batchId, product: batchData.product, date: "2025-03-22 09:30 AM" },
                  ].map((row, idx) => (
                    <TableRow key={idx}>
                      <TableCell className="text-sm font-medium py-2">{row.id}</TableCell>
                      <TableCell className="text-sm py-2">{row.product}</TableCell>
                      <TableCell className="text-sm py-2">{row.date}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
}
