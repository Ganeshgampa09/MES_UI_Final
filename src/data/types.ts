// export type ProcessStage = "Granulation" | "Compression" | "Coating" | "Mixing" | "Blending";

// export type QualityStatus = "GOOD" | "WARNING";

// export type ProductName =
//   | "Vitamin C 100mg"
//   | "Omeprazole 20mg"
//   | "Metformin 500mg"
//   | "Amoxicillin 250mg"
//   | "Ibuprofen 200mg"
//   | "Cetirizine 10mg"
//   | "Paracetamol 500mg";

// export type ProductId =
//   | "VITAMIN_C_100MG"
//   | "OMEPRAZOLE_20MG"
//   | "METFORMIN_500MG"
//   | "AMOXICILLIN_250MG"
//   | "IBUPROFEN_200MG"
//   | "CETIRIZINE_10MG"
//   | "PARACETAMOL_500MG";

// export type OperatorName = "Alice" | "Bob" | "Charlie" | "David" | "Eve" | "Frank" | "Grace" | "Henry" | "Isaac";

// export type EquipmentId = string;
// export type LineId = string;

// export interface BatchRecord {
//   batchId: string;
//   product: ProductName;
//   productId: ProductId;
//   plantId: string;
//   equipmentId: EquipmentId;
//   lineId: LineId;
//   operator: OperatorName;
//   batchStartTime: Date;
//   batchEndTime: Date;
//   processStepId: number;
//   processStepName: ProcessStage;
//   stepSequenceNumber: number;
//   stepStartTime: Date;
//   stepEndTime: Date;
//   actualMaterialQty: number;
//   actualOutputQty: number;
//   plannedMaterialQty: number;
//   plannedOutputQty: number;
//   actualStepDurationMinutes: number;
//   plannedStepDurationMinutes: number;
//   temperature: number;
//   humidity: number | null;
//   yieldPercentage: number;
//   deviationFlag: boolean;
//   qualityStatus: QualityStatus;
// }

// export interface StageMetrics {
//   stage: ProcessStage;
//   totalBatches: number;
//   averageYield: number;
//   avgActualDuration: number;
//   avgPlannedDuration: number;
//   durationEfficiency: number;
//   deviationCount: number;
//   qualityGoodRate: number;
// }

// export interface KPIData {
//   totalBatchesToday: number;
//   averageYield: number;
//   yieldTrend: number;
//   activeDeviations: number;
//   deviationTrend: number;
//   scheduleAdherence: number;
//   scheduleTrend: number;
//   qualityRate: number;
//   qualityTrend: number;
// }

// export interface Alert {
//   id: string;
//   batchId: string;
//   stage: ProcessStage;
//   severity: "critical" | "warning" | "info";
//   timestamp: Date;
//   resolved: boolean;
//   message: string;
//   qualityStatus: QualityStatus;
// }

// export interface WastageTrendPoint {
//   date: string;
//   expected: number;
//   actual: number;
//   granulation: number;
//   compression: number;
//   coating: number;
// }

// export interface YieldByProductPoint {
//   product: string;
//   avgYield: number;
//   batchCount: number;
// }

// export interface PlannedVsActualPoint {
//   stage: string;
//   plannedOutput: number;
//   actualOutput: number;
//   plannedMaterial: number;
//   actualMaterial: number;
// }

// export interface DurationEfficiencyPoint {
//   stage: string;
//   plannedDuration: number;
//   actualDuration: number;
//   efficiency: number;
// }

// export interface OperatorPerformance {
//   operator: OperatorName;
//   totalBatches: number;
//   averageYield: number;
//   qualityRate: number;
//   deviationRate: number;
// }

// export interface MachinePerformance {
//   equipmentId: EquipmentId;
//   stage: ProcessStage;
//   totalBatches: number;
//   averageYield: number;
//   qualityRate: number;
//   avgDuration: number;
// }

// export interface ForecastPoint {
//   date: string;
//   predicted: number;
//   lowerBound: number;
//   upperBound: number;
// }

// export interface MaterialShortageRisk {
//   product: ProductName;
//   currentStock: number;
//   projectedDemand: number;
//   riskLevel: "low" | "medium" | "high";
//   daysUntilShortage: number | null;
//   recommendedBuffer: number;
// }

// export interface Recommendation {
//   id: string;
//   type: "corrective" | "optimization" | "maintenance" | "environmental";
//   priority: "high" | "medium" | "low";
//   title: string;
//   description: string;
//   affectedArea: string;
//   estimatedImpact: string;
// }

// export interface PipelineStatus {
//   stage: ProcessStage;
//   currentBatch: string | null;
//   progress: number;
//   status: "running" | "idle" | "alert";
//   actualMaterial: number;
//   actualOutput: number;
//   plannedMaterial: number;
//   plannedOutput: number;
//   yieldPercentage: number;
// }





export type ProcessStage = "Granulation" | "Compression" | "Coating" | "Mixing" | "Blending";
 
export type QualityStatus = "GOOD" | "WARNING";
 
export type ProductName =
  | "Vitamin C 100mg"
  | "Omeprazole 20mg"
  | "Metformin 500mg"
  | "Amoxicillin 250mg"
  | "Ibuprofen 200mg"
  | "Cetirizine 10mg"
  | "Paracetamol 500mg";
 
export type ProductId =
  | "VITAMIN_C_100MG"
  | "OMEPRAZOLE_20MG"
  | "METFORMIN_500MG"
  | "AMOXICILLIN_250MG"
  | "IBUPROFEN_200MG"
  | "CETIRIZINE_10MG"
  | "PARACETAMOL_500MG";
 
export type OperatorName = "Alice" | "Bob" | "Charlie" | "David" | "Eve" | "Frank" | "Grace" | "Henry" | "Isaac";
 
export type EquipmentId = string;
export type LineId = string;
 
export interface BatchRecord {
  batchId: string;
  product: ProductName;
  productId: ProductId;
  plantId: string;
  equipmentId: EquipmentId;
  lineId: LineId;
  operator: OperatorName;
  batchStartTime: Date;
  batchEndTime: Date;
  processStepId: number;
  processStepName: ProcessStage;
  stepSequenceNumber: number;
  stepStartTime: Date;
  stepEndTime: Date;
  actualMaterialQty: number;
  actualOutputQty: number;
  plannedMaterialQty: number;
  plannedOutputQty: number;
  actualStepDurationMinutes: number;
  plannedStepDurationMinutes: number;
  temperature: number;
  humidity: number | null;
  yieldPercentage: number;
  deviationFlag: boolean;
  qualityStatus: QualityStatus;
}
 
export interface StageMetrics {
  stage: ProcessStage;
  totalBatches: number;
  averageYield: number;
  avgActualDuration: number;
  avgPlannedDuration: number;
  durationEfficiency: number;
  deviationCount: number;
  qualityGoodRate: number;
}
 
export interface KPIData {
  totalBatchesToday: number;
  averageYield: number;
  yieldTrend: number;
  activeDeviations: number;
  deviationTrend: number;
  scheduleAdherence: number;
  scheduleTrend: number;
  qualityRate: number;
  qualityTrend: number;
}
 
export interface Alert {
  id: string;
  batchId: string;
   product?: string;  
  stage: ProcessStage;
  severity: "critical" | "warning" | "info";
  timestamp: Date;
  resolved: boolean;
  message: string;
  qualityStatus: QualityStatus;
}
 
export interface WastageTrendPoint {
  date: string;
  expected: number;
  actual: number;
  granulation: number;
  compression: number;
  coating: number;
}
 
export interface YieldByProductPoint {
  product: string;
  avgYield: number;
  batchCount: number;
}
 
export interface PlannedVsActualPoint {
  stage: string;
  plannedOutput: number;
  actualOutput: number;
  plannedMaterial: number;
  actualMaterial: number;
}
 
export interface DurationEfficiencyPoint {
  stage: string;
  plannedDuration: number;
  actualDuration: number;
  efficiency: number;
}
 
export interface OperatorPerformance {
  operator: OperatorName;
  totalBatches: number;
  averageYield: number;
  qualityRate: number;
  deviationRate: number;
}
 
export interface MachinePerformance {
  equipmentId: EquipmentId;
  stage: ProcessStage;
  totalBatches: number;
  averageYield: number;
  qualityRate: number;
  avgDuration: number;
}
 
export interface ForecastPoint {
  date: string;
  predicted: number;
  lowerBound: number;
  upperBound: number;
}
 
export interface MaterialShortageRisk {
  product: ProductName;
  currentStock: number;
  projectedDemand: number;
  riskLevel: "low" | "medium" | "high";
  daysUntilShortage: number | null;
  recommendedBuffer: number;
}
 
export interface Recommendation {
  id: string;
  type: "corrective" | "optimization" | "maintenance" | "environmental";
  priority: "high" | "medium" | "low";
  title: string;
  description: string;
  affectedArea: string;
  estimatedImpact: string;
}
 
export interface PipelineStatus {
  stage: ProcessStage;
  currentBatch: string | null;
  progress: number;
  status: "running" | "idle" | "alert";
  actualMaterial: number;
  actualOutput: number;
  plannedMaterial: number;
  plannedOutput: number;
  yieldPercentage: number;
}
 
 