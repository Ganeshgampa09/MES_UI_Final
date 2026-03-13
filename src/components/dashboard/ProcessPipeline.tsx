
// import { useMemo } from "react";
// import { cn } from "@/lib/utils";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Badge } from "@/components/ui/badge";
// import { Progress } from "@/components/ui/progress";
// import { ArrowRight, AlertTriangle, CheckCircle2, Lock } from "lucide-react";
// import { PipelineStatus as PipelineStatusType } from "@/data/types";
// import { useNavigate } from "react-router-dom";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import { Button } from "@/components/ui/button";
// import { ANALYTICS_BATCH_IDS, BATCH_PRODUCT_MAP } from "@/data/mockData";

// interface ProcessPipelineProps {
//   stages: PipelineStatusType[];
//   selectedBatch: string;
//   selectedProduct: string;
//   onBatchChange: (batch: string) => void;
//   onProductChange: (product: string) => void;
// }

// const ALL_STAGES = ["Granulation", "Compression", "Coating", "Mixing", "Blending"] as const;

// const stageIcons: Record<string, string> = {
//   Granulation: "🔬",
//   Compression: "⚙️",
//   Coating: "🎨",
//   Mixing: "🧪",
//   Blending: "🔄",
// };

// type StepStatus = "completed" | "running" | "alert" | "pending";

// interface StepData {
//   stage: string;
//   status: StepStatus;
//   progress: number;
//   currentBatch: string | null;
//   actualOutput: number;
//   yieldPercentage: number;
// }

// function getFilteredSteps(batchId: string): StepData[] {
//   const hasAlert = parseInt(batchId) % 3 === 0;
//   return ALL_STAGES.map((stage, i) => {
//     if (i < 2) {
//       return {
//         stage,
//         status: "completed" as StepStatus,
//         progress: 100,
//         currentBatch: batchId,
//         actualOutput: +(150 + Math.random() * 50).toFixed(1),
//         yieldPercentage: +(97 + Math.random() * 2.5).toFixed(1),
//       };
//     }
//     if (i === 2) {
//       return {
//         stage,
//         status: hasAlert ? "alert" as StepStatus : "running" as StepStatus,
//         progress: +(40 + Math.random() * 45).toFixed(0) as unknown as number,
//         currentBatch: batchId,
//         actualOutput: +(100 + Math.random() * 60).toFixed(1),
//         yieldPercentage: hasAlert ? +(94 + Math.random() * 3).toFixed(1) : +(97 + Math.random() * 2).toFixed(1),
//       };
//     }
//     return {
//       stage,
//       status: "pending" as StepStatus,
//       progress: 0,
//       currentBatch: batchId,
//       actualOutput: 0,
//       yieldPercentage: 0,
//     };
//   });
// }

// export function ProcessPipeline({ stages, selectedBatch, selectedProduct, onBatchChange, onProductChange }: ProcessPipelineProps) {
//   const navigate = useNavigate();

//   const availableProducts = useMemo(
//     () => (selectedBatch ? BATCH_PRODUCT_MAP[selectedBatch] || [] : []),
//     [selectedBatch]
//   );

//   const hasSelection = selectedBatch !== "";

//   const displaySteps = useMemo<StepData[]>(() => {
//     if (!selectedBatch) {
//       return ALL_STAGES.map((stageName) => {
//         const found = stages.find((s) => s.stage === stageName);
//         if (found) {
//           return {
//             stage: found.stage,
//             status: found.status === "alert" ? "alert" : found.status === "running" ? "running" : "pending",
//             progress: found.progress,
//             currentBatch: found.currentBatch,
//             actualOutput: found.actualOutput,
//             yieldPercentage: found.yieldPercentage,
//           } as StepData;
//         }
//         return {
//           stage: stageName,
//           status: "pending" as StepStatus,
//           progress: 0,
//           currentBatch: null,
//           actualOutput: 0,
//           yieldPercentage: 0,
//         };
//       });
//     }
//     return getFilteredSteps(selectedBatch);
//   }, [selectedBatch, stages]);

//   return (
//     <Card>
//       <CardHeader>
//         <div className="flex items-center justify-between flex-wrap gap-3">
//           <CardTitle className="flex items-center gap-2 text-lg">
//             <span>Live Process Monitor</span>
//           </CardTitle>
//           <div className="flex items-center gap-3">
//             <Select
//               value={selectedBatch}
//               onValueChange={(v) => {
//                 onBatchChange(v);
//                 onProductChange("");
//               }}
//             >
//               <SelectTrigger className="w-[150px]">
//                 <SelectValue placeholder="Batch ID" />
//               </SelectTrigger>
//               <SelectContent>
//                 {ANALYTICS_BATCH_IDS.map((id) => (
//                   <SelectItem key={id} value={id}>
//                     Batch {id}
//                   </SelectItem>
//                 ))}
//               </SelectContent>
//             </Select>

//             {selectedBatch && availableProducts.length > 0 && (
//               <Select
//                 value={selectedProduct}
//                 onValueChange={(v) => onProductChange(v)}
//               >
//                 <SelectTrigger className="w-[180px]">
//                   <SelectValue placeholder="Product Name" />
//                 </SelectTrigger>
//                 <SelectContent>
//                   {availableProducts.map((name) => (
//                     <SelectItem key={name} value={name}>
//                       {name}
//                     </SelectItem>
//                   ))}
//                 </SelectContent>
//               </Select>
//             )}

//             {hasSelection && (
//               <Button
//                 variant="ghost"
//                 size="sm"
//                 onClick={() => {
//                   onBatchChange("");
//                   onProductChange("");
//                 }}
//                 className="text-muted-foreground"
//               >
//                 Clear
//               </Button>
//             )}

//             <Badge variant="outline" className="text-status-success border-status-success">
//               <span className="mr-1.5 h-2 w-2 rounded-full bg-status-success animate-pulse" />
//               Live
//             </Badge>
//           </div>
//         </div>
//       </CardHeader>
//       <CardContent>
//         <div className="flex items-center justify-between overflow-x-auto w-[880px] ">
//           {displaySteps.map((step, index) => (
//             <div key={step.stage} className="flex items-center gap-2 flex-1">
//               <StageCard
//                 step={step}
//                 onClick={() => {
//                   if (step.currentBatch && step.status !== "pending") {
//                     const isGoodBatch = step.status === "completed" || step.status === "running";
//                     navigate(`/batches/${step.currentBatch}`, {
//                       state: {
//                         product: "",
//                         isGoodBatch,
//                         currentStage: step.stage,
//                         from: "dashboard",
//                       },
//                     });
//                   }
//                 }}
//               />
//               {index < displaySteps.length - 1 && (
//                 <ArrowRight className="h-5 w-5 text-muted-foreground shrink-0" />
//               )}
//             </div>
//           ))}
//         </div>
//       </CardContent>
//     </Card>
//   );
// }

// function StageCard({ step, onClick }: { step: StepData; onClick?: () => void }) {
//   const statusConfig = {
//     completed: {
//       badge: "Completed",
//       badgeClass: "bg-status-success/10 text-status-success border-status-success/20",
//       borderClass: "border-status-success/30",
//     },
//     running: {
//       badge: "Running",
//       badgeClass: "bg-status-info/10 text-status-info border-status-info/20",
//       borderClass: "border-status-info/30",
//     },
//     pending: {
//       badge: "Pending",
//       badgeClass: "bg-muted text-muted-foreground border-muted-foreground/20",
//       borderClass: "border-muted-foreground/20",
//     },
//     alert: {
//       badge: "Alert",
//       badgeClass: "bg-status-warning/10 text-status-warning border-status-warning/20",
//       borderClass: "border-status-warning/30",
//     },
//   };

//   const config = statusConfig[step.status];

//   return (
//     <div
//       onClick={onClick}
//       className={cn(
//         "flex-1 rounded-lg border p-4 transition-colors",
//         config.borderClass,
//         step.status === "pending" && "opacity-60",
//         onClick && step.status !== "pending" && "cursor-pointer hover:shadow-md broder hover:border-primary/100"
//       )}
//     >
//       <div className="flex items-center justify-between mb-3">
//         <div className="flex items-center gap-2">
//           <span className="text-xl">{stageIcons[step.stage]}</span>
//           <span className="font-medium text-sm">{step.stage}</span>
//         </div>
//         <Badge variant="outline" className={cn("text-xs", config.badgeClass)}>
//           {step.status === "completed" && <CheckCircle2 className="h-3 w-3 mr-1" />}
//           {step.status === "pending" && <Lock className="h-3 w-3 mr-1" />}
//           {config.badge}
//         </Badge>
//       </div>

//       {step.currentBatch && step.status !== "pending" && (
//         <div className="space-y-3">
//           <div className="flex items-center justify-between text-sm">
//             <span className="text-muted-foreground">Batch</span>
//             <span className="font-mono font-medium">{step.currentBatch}</span>
//           </div>

//           <div className="space-y-1">
//             <div className="flex items-center justify-between text-sm">
//               <span className="text-muted-foreground">Progress</span>
//               <span className="font-medium">{step.progress}%</span>
//             </div>
//             <Progress value={step.progress} className="h-2" />
//           </div>

//           <div className="grid grid-cols-2 gap-2 pt-2 border-t">
//             <div className="text-center">
//               <div className="text-xs text-muted-foreground">Actual Output</div>
//               <div className="text-sm font-medium">{step.actualOutput} kg</div>
//             </div>
//             <div className="text-center">
//               <div className="text-xs text-muted-foreground">Yield</div>
//               <div className="text-sm font-medium text-status-success">{step.yieldPercentage}%</div>
//             </div>
//           </div>

//           {step.status === "alert" && (
//             <div className="flex items-center gap-2 rounded-md bg-status-warning/10 p-2 text-xs text-status-warning">
//               <AlertTriangle className="h-3.5 w-3.5" />
//               <span>Low yield detected</span>
//             </div>
//           )}
//         </div>
//       )}

//       {step.status === "pending" && (
//         <div className="flex items-center justify-center py-4 text-xs text-muted-foreground">
//           Not yet started
//         </div>
//       )}
//     </div>
//   );
// }





import { useMemo } from "react";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { ArrowRight, AlertTriangle, CheckCircle2, Lock } from "lucide-react";
import { PipelineStatus as PipelineStatusType } from "@/data/types";
import { useNavigate } from "react-router-dom";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { ALL_PRODUCT_NAMES, PRODUCT_BATCH_MAP } from "@/data/mockData";

interface ProcessPipelineProps {
  stages: PipelineStatusType[];
  selectedBatch: string;
  selectedProduct: string;
  onBatchChange: (batch: string) => void;
  onProductChange: (product: string) => void;
}

const ALL_STAGES = ["Granulation", "Compression", "Coating", "Mixing", "Blending"] as const;

const stageIcons: Record<string, string> = {
  Granulation: "🔬",
  Compression: "⚙️",
  Coating: "🎨",
  Mixing: "🧪",
  Blending: "🔄",
};

type StepStatus = "completed" | "running" | "alert" | "pending";

interface StepData {
  stage: string;
  status: StepStatus;
  progress: number;
  currentBatch: string | null;
  actualOutput: number;
  yieldPercentage: number;
}

function getFilteredSteps(batchId: string): StepData[] {
  const hasAlert = parseInt(batchId) % 3 === 0;
  return ALL_STAGES.map((stage, i) => {
    if (i < 2) {
      return {
        stage,
        status: "completed" as StepStatus,
        progress: 100,
        currentBatch: batchId,
        actualOutput: +(150 + Math.random() * 50).toFixed(1),
        yieldPercentage: +(97 + Math.random() * 2.5).toFixed(1),
      };
    }
    if (i === 2) {
      return {
        stage,
        status: hasAlert ? "alert" as StepStatus : "running" as StepStatus,
        progress: +(40 + Math.random() * 45).toFixed(0) as unknown as number,
        currentBatch: batchId,
        actualOutput: +(100 + Math.random() * 60).toFixed(1),
        yieldPercentage: hasAlert ? +(94 + Math.random() * 3).toFixed(1) : +(97 + Math.random() * 2).toFixed(1),
      };
    }
    return {
      stage,
      status: "pending" as StepStatus,
      progress: 0,
      currentBatch: batchId,
      actualOutput: 0,
      yieldPercentage: 0,
    };
  });
}

export function ProcessPipeline({ stages, selectedBatch, selectedProduct, onBatchChange, onProductChange }: ProcessPipelineProps) {
  const navigate = useNavigate();

  const availableBatches = useMemo(
    () => (selectedProduct ? PRODUCT_BATCH_MAP[selectedProduct] || [] : []),
    [selectedProduct]
  );

  const hasSelection = selectedProduct !== "";

  const displaySteps = useMemo<StepData[]>(() => {
    if (!selectedBatch) {
      return ALL_STAGES.map((stageName) => {
        const found = stages.find((s) => s.stage === stageName);
        if (found) {
          return {
            stage: found.stage,
            status: found.status === "alert" ? "alert" : found.status === "running" ? "running" : "pending",
            progress: found.progress,
            currentBatch: found.currentBatch,
            actualOutput: found.actualOutput,
            yieldPercentage: found.yieldPercentage,
          } as StepData;
        }
        return {
          stage: stageName,
          status: "pending" as StepStatus,
          progress: 0,
          currentBatch: null,
          actualOutput: 0,
          yieldPercentage: 0,
        };
      });
    }
    return getFilteredSteps(selectedBatch);
  }, [selectedBatch, stages]);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between flex-wrap gap-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <span>Live Process Monitor</span>
          </CardTitle>
          <div className="flex items-center gap-3">
            {/* Product dropdown — shown first */}
            <Select
              value={selectedProduct}
              onValueChange={(v) => {
                onProductChange(v);
                onBatchChange("");
              }}
            >
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Product Name" />
              </SelectTrigger>
              <SelectContent>
                {ALL_PRODUCT_NAMES.map((name) => (
                  <SelectItem key={name} value={name}>
                    {name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Batch ID dropdown — only after product is selected */}
            {selectedProduct && availableBatches.length > 0 && (
              <Select
                value={selectedBatch}
                onValueChange={(v) => onBatchChange(v)}
              >
                <SelectTrigger className="w-[150px]">
                  <SelectValue placeholder="Batch ID" />
                </SelectTrigger>
                <SelectContent>
                  {availableBatches.map((id) => (
                    <SelectItem key={id} value={id}>
                      Batch {id}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}

            {hasSelection && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  onProductChange("");
                  onBatchChange("");
                }}
                className="text-muted-foreground"
              >
                Clear
              </Button>
            )}

            <Badge variant="outline" className="text-status-success border-status-success">
              <span className="mr-1.5 h-2 w-2 rounded-full bg-status-success animate-pulse" />
              Live
            </Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between gap-2 overflow-x-auto w-[880px]">
          {displaySteps.map((step, index) => (
            <div key={step.stage} className="flex items-center gap-2 flex-1">
              <StageCard
                step={step}
                onClick={() => {
                  if (step.currentBatch && step.status !== "pending") {
                    const isGoodBatch = step.status === "completed" || step.status === "running";
                    navigate(`/batches/${step.currentBatch}`, {
                      state: {
                        product: "",
                        isGoodBatch,
                        currentStage: step.stage,
                        from: "dashboard",
                      },
                    });
                  }
                }}
              />
              {index < displaySteps.length - 1 && (
                <ArrowRight className="h-5 w-5 text-muted-foreground shrink-0" />
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function StageCard({ step, onClick }: { step: StepData; onClick?: () => void }) {
  const statusConfig = {
    completed: {
      badge: "Completed",
      badgeClass: "bg-status-success/10 text-status-success border-status-success/20",
      borderClass: "border-status-success/30",
    },
    running: {
      badge: "Running",
      badgeClass: "bg-status-info/10 text-status-info border-status-info/20",
      borderClass: "border-status-info/30",
    },
    pending: {
      badge: "Pending",
      badgeClass: "bg-muted text-muted-foreground border-muted-foreground/20",
      borderClass: "border-muted-foreground/20",
    },
    alert: {
      badge: "Alert",
      badgeClass: "bg-status-warning/10 text-status-warning border-status-warning/20",
      borderClass: "border-status-warning/30",
    },
  };

  const config = statusConfig[step.status];

  return (
    <div
      onClick={onClick}
      className={cn(
        "flex-1 rounded-lg border p-4 transition-colors",
        config.borderClass,
        step.status === "pending" && "opacity-60",
        onClick && step.status !== "pending" && "cursor-pointer hover:shadow-md hover:border-primary/100"
      )}
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-xl">{stageIcons[step.stage]}</span>
          <span className="font-medium text-sm">{step.stage}</span>
        </div>
        <Badge variant="outline" className={cn("text-xs", config.badgeClass)}>
          {step.status === "completed" && <CheckCircle2 className="h-3 w-3 mr-1" />}
          {step.status === "pending" && <Lock className="h-3 w-3 mr-1" />}
          {config.badge}
        </Badge>
      </div>

      {step.currentBatch && step.status !== "pending" && (
        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Batch</span>
            <span className="font-mono font-medium">{step.currentBatch}</span>
          </div>

          <div className="space-y-1">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Progress</span>
              <span className="font-medium">{step.progress}%</span>
            </div>
            <Progress value={step.progress} className="h-2" />
          </div>

          <div className="grid grid-cols-2 gap-2 pt-2 border-t">
            <div className="text-center">
              <div className="text-xs text-muted-foreground">Actual Output</div>
              <div className="text-sm font-medium">{step.actualOutput} kg</div>
            </div>
            <div className="text-center">
              <div className="text-xs text-muted-foreground">Yield</div>
              <div className="text-sm font-medium text-status-success">{step.yieldPercentage}%</div>
            </div>
          </div>

          {step.status === "alert" && (
            <div className="flex items-center gap-2 rounded-md bg-status-warning/10 p-2 text-xs text-status-warning">
              <AlertTriangle className="h-3.5 w-3.5" />
              <span>Low yield detected</span>
            </div>
          )}
        </div>
      )}

      {step.status === "pending" && (
        <div className="flex items-center justify-center py-4 text-xs text-muted-foreground">
          Not yet started
        </div>
      )}
    </div>
  );
}
