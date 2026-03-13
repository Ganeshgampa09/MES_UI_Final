// ─────────────────────────────────────────────────
// TYPES
// ─────────────────────────────────────────────────
export interface DeviationParameter {
  parameter: string;
  deviation_percent: number;
}

export interface BatchStep {
  stepId: string;
  stepName: string;
  order: number;
  actualOutputQty: number;
  yieldPercentage: number;
  plannedOutputQty: number;
  actualMaterialQty: number;
  plannedMaterialQty: number;
  plannedDurationMinutes: number;
  actualDurationMinutes: number;
  temperature: number;
  humidity: number;
  deviationStatus: "DEVIATED" | "NO_DEVIATION";
  deviations: DeviationParameter[];
}

export interface BatchData {
  batchId: string;
  product: string;
  startTime: string;
  steps: BatchStep[];
}

// ─────────────────────────────────────────────────
// STAGE ORDER
// ─────────────────────────────────────────────────
export const STAGE_ORDER: Record<string, number> = {
  Granulation: 1,
  Compression: 2,
  Coating: 3,
  Mixing: 4,
  Blending: 5,
  Completed: 6,
};

// ─────────────────────────────────────────────────
// DATASET — 15 representative batches
// ─────────────────────────────────────────────────
export const DATASET_BATCHES: Record<string, BatchData> = {
  "4001": {
    batchId: "4001",
    product: "Vitamin C 100mg",
    startTime: "2025-09-23 00:00",
    steps: [
      { stepId: "S1", stepName: "Granulation", order: 1, actualOutputQty: 188.9, yieldPercentage: 99.11, plannedOutputQty: 153.12, actualMaterialQty: 190.6, plannedMaterialQty: 156.22, plannedDurationMinutes: 250, actualDurationMinutes: 186, temperature: 24.0, humidity: 0, deviationStatus: "DEVIATED", deviations: [{ parameter: "process_duration", deviation_percent: -25.6 }, { parameter: "output_quantity", deviation_percent: 23.37 }, { parameter: "temperature", deviation_percent: -4.0 }] },
      { stepId: "S2", stepName: "Compression", order: 2, actualOutputQty: 156.3, yieldPercentage: 99.49, plannedOutputQty: 153.12, actualMaterialQty: 157.1, plannedMaterialQty: 156.22, plannedDurationMinutes: 258, actualDurationMinutes: 324, temperature: 22.8, humidity: 53, deviationStatus: "DEVIATED", deviations: [{ parameter: "process_duration", deviation_percent: 25.58 }, { parameter: "temperature", deviation_percent: -8.8 }, { parameter: "humidity", deviation_percent: 10.42 }] },
      { stepId: "S3", stepName: "Coating", order: 3, actualOutputQty: 168.2, yieldPercentage: 99.23, plannedOutputQty: 153.12, actualMaterialQty: 169.5, plannedMaterialQty: 156.22, plannedDurationMinutes: 256, actualDurationMinutes: 300, temperature: 25.5, humidity: 44, deviationStatus: "DEVIATED", deviations: [{ parameter: "process_duration", deviation_percent: 17.19 }, { parameter: "output_quantity", deviation_percent: 9.85 }, { parameter: "temperature", deviation_percent: -42.05 }, { parameter: "humidity", deviation_percent: -8.33 }] },
      { stepId: "S4", stepName: "Mixing", order: 4, actualOutputQty: 167.1, yieldPercentage: 99.35, plannedOutputQty: 166.5, actualMaterialQty: 168.2, plannedMaterialQty: 168.2, plannedDurationMinutes: 90, actualDurationMinutes: 85, temperature: 25.5, humidity: 45, deviationStatus: "NO_DEVIATION", deviations: [] },
      { stepId: "S5", stepName: "Blending", order: 5, actualOutputQty: 165.1, yieldPercentage: 98.8, plannedOutputQty: 165.4, actualMaterialQty: 167.1, plannedMaterialQty: 167.1, plannedDurationMinutes: 75, actualDurationMinutes: 81, temperature: 22.9, humidity: 53, deviationStatus: "NO_DEVIATION", deviations: [] },
    ],
  },
  "4002": {
    batchId: "4002",
    product: "Omeprazole 20mg",
    startTime: "2025-10-01 00:00",
    steps: [
      { stepId: "S1", stepName: "Granulation", order: 1, actualOutputQty: 135.5, yieldPercentage: 98.98, plannedOutputQty: 152.33, actualMaterialQty: 136.9, plannedMaterialQty: 155.44, plannedDurationMinutes: 250, actualDurationMinutes: 288, temperature: 25.5, humidity: 50, deviationStatus: "DEVIATED", deviations: [{ parameter: "process_duration", deviation_percent: 15.2 }, { parameter: "output_quantity", deviation_percent: -11.05 }] },
      { stepId: "S2", stepName: "Compression", order: 2, actualOutputQty: 194.5, yieldPercentage: 98.28, plannedOutputQty: 152.33, actualMaterialQty: 197.9, plannedMaterialQty: 155.44, plannedDurationMinutes: 258, actualDurationMinutes: 318, temperature: 25.2, humidity: 44, deviationStatus: "DEVIATED", deviations: [{ parameter: "process_duration", deviation_percent: 23.26 }, { parameter: "output_quantity", deviation_percent: 27.68 }, { parameter: "humidity", deviation_percent: -8.33 }] },
      { stepId: "S3", stepName: "Coating", order: 3, actualOutputQty: 130.7, yieldPercentage: 96.89, plannedOutputQty: 152.33, actualMaterialQty: 134.9, plannedMaterialQty: 155.44, plannedDurationMinutes: 256, actualDurationMinutes: 222, temperature: 22.9, humidity: 53, deviationStatus: "DEVIATED", deviations: [{ parameter: "process_duration", deviation_percent: -13.28 }, { parameter: "output_quantity", deviation_percent: -14.2 }, { parameter: "temperature", deviation_percent: -47.95 }, { parameter: "humidity", deviation_percent: 10.42 }] },
      { stepId: "S4", stepName: "Mixing", order: 4, actualOutputQty: 130.3, yieldPercentage: 99.69, plannedOutputQty: 129.4, actualMaterialQty: 130.7, plannedMaterialQty: 130.7, plannedDurationMinutes: 90, actualDurationMinutes: 86, temperature: 24.9, humidity: 42, deviationStatus: "NO_DEVIATION", deviations: [] },
      { stepId: "S5", stepName: "Blending", order: 5, actualOutputQty: 128.4, yieldPercentage: 98.54, plannedOutputQty: 129.0, actualMaterialQty: 130.3, plannedMaterialQty: 130.3, plannedDurationMinutes: 75, actualDurationMinutes: 73, temperature: 23.4, humidity: 51, deviationStatus: "NO_DEVIATION", deviations: [] },
    ],
  },
  "4003": {
    batchId: "4003",
    product: "Metformin 500mg",
    startTime: "2025-09-30 00:00",
    steps: [
      { stepId: "S1", stepName: "Granulation", order: 1, actualOutputQty: 194.5, yieldPercentage: 98.28, plannedOutputQty: 156.17, actualMaterialQty: 197.9, plannedMaterialQty: 159.46, plannedDurationMinutes: 250, actualDurationMinutes: 186, temperature: 23.7, humidity: 0, deviationStatus: "DEVIATED", deviations: [{ parameter: "process_duration", deviation_percent: -25.6 }, { parameter: "output_quantity", deviation_percent: 24.54 }, { parameter: "temperature", deviation_percent: -5.2 }] },
      { stepId: "S2", stepName: "Compression", order: 2, actualOutputQty: 155.4, yieldPercentage: 99.42, plannedOutputQty: 156.17, actualMaterialQty: 156.3, plannedMaterialQty: 159.46, plannedDurationMinutes: 258, actualDurationMinutes: 282, temperature: 23.7, humidity: 0, deviationStatus: "DEVIATED", deviations: [{ parameter: "process_duration", deviation_percent: 9.3 }, { parameter: "temperature", deviation_percent: -5.2 }] },
      { stepId: "S3", stepName: "Coating", order: 3, actualOutputQty: 122.5, yieldPercentage: 98.0, plannedOutputQty: 156.17, actualMaterialQty: 125.0, plannedMaterialQty: 159.46, plannedDurationMinutes: 256, actualDurationMinutes: 245, temperature: 26.0, humidity: 0, deviationStatus: "DEVIATED", deviations: [{ parameter: "output_quantity", deviation_percent: -21.56 }, { parameter: "temperature", deviation_percent: -40.91 }] },
      { stepId: "S4", stepName: "Mixing", order: 4, actualOutputQty: 120.7, yieldPercentage: 98.53, plannedOutputQty: 121.3, actualMaterialQty: 122.5, plannedMaterialQty: 122.5, plannedDurationMinutes: 90, actualDurationMinutes: 88, temperature: 25.4, humidity: 53, deviationStatus: "NO_DEVIATION", deviations: [] },
      { stepId: "S5", stepName: "Blending", order: 5, actualOutputQty: 119.7, yieldPercentage: 99.17, plannedOutputQty: 119.5, actualMaterialQty: 120.7, plannedMaterialQty: 120.7, plannedDurationMinutes: 75, actualDurationMinutes: 73, temperature: 24.3, humidity: 46, deviationStatus: "NO_DEVIATION", deviations: [] },
    ],
  },
  "4004": {
    batchId: "4004",
    product: "Amoxicillin 250mg",
    startTime: "2025-09-23 00:00",
    steps: [
      { stepId: "S1", stepName: "Granulation", order: 1, actualOutputQty: 162.8, yieldPercentage: 96.67, plannedOutputQty: 152.77, actualMaterialQty: 168.4, plannedMaterialQty: 156.22, plannedDurationMinutes: 250, actualDurationMinutes: 324, temperature: 23.3, humidity: 41, deviationStatus: "DEVIATED", deviations: [{ parameter: "process_duration", deviation_percent: 29.6 }, { parameter: "output_quantity", deviation_percent: 6.57 }, { parameter: "temperature", deviation_percent: -6.8 }, { parameter: "humidity", deviation_percent: -14.58 }] },
      { stepId: "S2", stepName: "Compression", order: 2, actualOutputQty: 176.6, yieldPercentage: 98.88, plannedOutputQty: 152.77, actualMaterialQty: 178.6, plannedMaterialQty: 156.22, plannedDurationMinutes: 258, actualDurationMinutes: 198, temperature: 25.5, humidity: 40, deviationStatus: "DEVIATED", deviations: [{ parameter: "process_duration", deviation_percent: -23.26 }, { parameter: "output_quantity", deviation_percent: 15.6 }, { parameter: "humidity", deviation_percent: -16.67 }] },
      { stepId: "S3", stepName: "Coating", order: 3, actualOutputQty: 124.8, yieldPercentage: 98.5, plannedOutputQty: 152.77, actualMaterialQty: 126.7, plannedMaterialQty: 156.22, plannedDurationMinutes: 256, actualDurationMinutes: 234, temperature: 24.0, humidity: 48, deviationStatus: "DEVIATED", deviations: [{ parameter: "process_duration", deviation_percent: -8.59 }, { parameter: "output_quantity", deviation_percent: -18.31 }, { parameter: "temperature", deviation_percent: -45.45 }] },
      { stepId: "S4", stepName: "Mixing", order: 4, actualOutputQty: 124.2, yieldPercentage: 99.52, plannedOutputQty: 123.6, actualMaterialQty: 124.8, plannedMaterialQty: 124.8, plannedDurationMinutes: 90, actualDurationMinutes: 85, temperature: 25.5, humidity: 44, deviationStatus: "NO_DEVIATION", deviations: [] },
      { stepId: "S5", stepName: "Blending", order: 5, actualOutputQty: 123.5, yieldPercentage: 99.44, plannedOutputQty: 123.0, actualMaterialQty: 124.2, plannedMaterialQty: 124.2, plannedDurationMinutes: 75, actualDurationMinutes: 75, temperature: 23.6, humidity: 45, deviationStatus: "NO_DEVIATION", deviations: [] },
    ],
  },
  "4005": {
    batchId: "4005",
    product: "Ibuprofen 200mg",
    startTime: "2025-09-12 00:00",
    steps: [
      { stepId: "S1", stepName: "Granulation", order: 1, actualOutputQty: 181.3, yieldPercentage: 96.8, plannedOutputQty: 150.53, actualMaterialQty: 187.3, plannedMaterialQty: 153.73, plannedDurationMinutes: 250, actualDurationMinutes: 330, temperature: 22.2, humidity: 0, deviationStatus: "DEVIATED", deviations: [{ parameter: "process_duration", deviation_percent: 32.0 }, { parameter: "output_quantity", deviation_percent: 20.44 }, { parameter: "temperature", deviation_percent: -11.2 }] },
      { stepId: "S2", stepName: "Compression", order: 2, actualOutputQty: 149.0, yieldPercentage: 98.94, plannedOutputQty: 150.53, actualMaterialQty: 150.6, plannedMaterialQty: 153.73, plannedDurationMinutes: 258, actualDurationMinutes: 300, temperature: 25.5, humidity: 0, deviationStatus: "DEVIATED", deviations: [{ parameter: "process_duration", deviation_percent: 16.28 }] },
      { stepId: "S3", stepName: "Coating", order: 3, actualOutputQty: 114.3, yieldPercentage: 99.13, plannedOutputQty: 150.53, actualMaterialQty: 115.3, plannedMaterialQty: 153.73, plannedDurationMinutes: 256, actualDurationMinutes: 210, temperature: 23.1, humidity: 52, deviationStatus: "DEVIATED", deviations: [{ parameter: "process_duration", deviation_percent: -17.97 }, { parameter: "output_quantity", deviation_percent: -24.07 }, { parameter: "temperature", deviation_percent: -47.5 }, { parameter: "humidity", deviation_percent: 8.33 }] },
      { stepId: "S4", stepName: "Mixing", order: 4, actualOutputQty: 114.0, yieldPercentage: 99.74, plannedOutputQty: 113.2, actualMaterialQty: 114.3, plannedMaterialQty: 114.3, plannedDurationMinutes: 90, actualDurationMinutes: 90, temperature: 22.9, humidity: 48, deviationStatus: "NO_DEVIATION", deviations: [] },
      { stepId: "S5", stepName: "Blending", order: 5, actualOutputQty: 112.4, yieldPercentage: 98.6, plannedOutputQty: 112.9, actualMaterialQty: 114.0, plannedMaterialQty: 114.0, plannedDurationMinutes: 75, actualDurationMinutes: 83, temperature: 23.9, humidity: 46, deviationStatus: "NO_DEVIATION", deviations: [] },
    ],
  },
  "4006": {
    batchId: "4006",
    product: "Cetirizine 10mg",
    startTime: "2025-09-11 00:00",
    steps: [
      { stepId: "S1", stepName: "Granulation", order: 1, actualOutputQty: 163.3, yieldPercentage: 98.79, plannedOutputQty: 154.65, actualMaterialQty: 165.3, plannedMaterialQty: 157.86, plannedDurationMinutes: 250, actualDurationMinutes: 282, temperature: 25.3, humidity: 0, deviationStatus: "NO_DEVIATION", deviations: [] },
      { stepId: "S2", stepName: "Compression", order: 2, actualOutputQty: 123.5, yieldPercentage: 99.28, plannedOutputQty: 154.65, actualMaterialQty: 124.4, plannedMaterialQty: 157.86, plannedDurationMinutes: 258, actualDurationMinutes: 216, temperature: 24.2, humidity: 52, deviationStatus: "DEVIATED", deviations: [{ parameter: "process_duration", deviation_percent: -16.28 }, { parameter: "output_quantity", deviation_percent: -20.14 }, { parameter: "temperature", deviation_percent: -3.2 }, { parameter: "humidity", deviation_percent: 8.33 }] },
      { stepId: "S3", stepName: "Coating", order: 3, actualOutputQty: 176.7, yieldPercentage: 97.95, plannedOutputQty: 154.65, actualMaterialQty: 180.4, plannedMaterialQty: 157.86, plannedDurationMinutes: 256, actualDurationMinutes: 300, temperature: 24.6, humidity: 45, deviationStatus: "DEVIATED", deviations: [{ parameter: "process_duration", deviation_percent: 17.19 }, { parameter: "output_quantity", deviation_percent: 14.26 }, { parameter: "temperature", deviation_percent: -44.09 }] },
      { stepId: "S4", stepName: "Mixing", order: 4, actualOutputQty: 175.9, yieldPercentage: 99.55, plannedOutputQty: 174.9, actualMaterialQty: 176.7, plannedMaterialQty: 176.7, plannedDurationMinutes: 90, actualDurationMinutes: 96, temperature: 24.3, humidity: 43, deviationStatus: "NO_DEVIATION", deviations: [] },
      { stepId: "S5", stepName: "Blending", order: 5, actualOutputQty: 175.5, yieldPercentage: 99.77, plannedOutputQty: 174.1, actualMaterialQty: 175.9, plannedMaterialQty: 175.9, plannedDurationMinutes: 75, actualDurationMinutes: 76, temperature: 22.8, humidity: 46, deviationStatus: "NO_DEVIATION", deviations: [] },
    ],
  },
  "4007": {
    batchId: "4007",
    product: "Paracetamol 500mg",
    startTime: "2025-09-01 00:00",
    steps: [
      { stepId: "S1", stepName: "Granulation", order: 1, actualOutputQty: 191.8, yieldPercentage: 96.82, plannedOutputQty: 152.28, actualMaterialQty: 198.1, plannedMaterialQty: 155.61, plannedDurationMinutes: 250, actualDurationMinutes: 204, temperature: 24.4, humidity: 43, deviationStatus: "DEVIATED", deviations: [{ parameter: "process_duration", deviation_percent: -18.4 }, { parameter: "output_quantity", deviation_percent: 25.95 }, { parameter: "humidity", deviation_percent: -10.42 }] },
      { stepId: "S2", stepName: "Compression", order: 2, actualOutputQty: 170.3, yieldPercentage: 99.07, plannedOutputQty: 152.28, actualMaterialQty: 171.9, plannedMaterialQty: 155.61, plannedDurationMinutes: 258, actualDurationMinutes: 240, temperature: 25.5, humidity: 50, deviationStatus: "NO_DEVIATION", deviations: [] },
      { stepId: "S3", stepName: "Coating", order: 3, actualOutputQty: 127.0, yieldPercentage: 98.83, plannedOutputQty: 152.28, actualMaterialQty: 128.5, plannedMaterialQty: 155.61, plannedDurationMinutes: 256, actualDurationMinutes: 204, temperature: 23.8, humidity: 43, deviationStatus: "DEVIATED", deviations: [{ parameter: "process_duration", deviation_percent: -20.31 }, { parameter: "output_quantity", deviation_percent: -16.6 }, { parameter: "temperature", deviation_percent: -45.91 }, { parameter: "humidity", deviation_percent: -10.42 }] },
      { stepId: "S4", stepName: "Mixing", order: 4, actualOutputQty: 126.5, yieldPercentage: 99.61, plannedOutputQty: 125.7, actualMaterialQty: 127.0, plannedMaterialQty: 127.0, plannedDurationMinutes: 90, actualDurationMinutes: 94, temperature: 26.0, humidity: 47, deviationStatus: "NO_DEVIATION", deviations: [] },
      { stepId: "S5", stepName: "Blending", order: 5, actualOutputQty: 125.6, yieldPercentage: 99.29, plannedOutputQty: 125.2, actualMaterialQty: 126.5, plannedMaterialQty: 126.5, plannedDurationMinutes: 75, actualDurationMinutes: 81, temperature: 22.8, humidity: 52, deviationStatus: "NO_DEVIATION", deviations: [] },
    ],
  },
  "4008": {
    batchId: "4008",
    product: "Ibuprofen 200mg",
    startTime: "2025-09-18 00:00",
    steps: [
      { stepId: "S1", stepName: "Granulation", order: 1, actualOutputQty: 183.3, yieldPercentage: 98.02, plannedOutputQty: 150.53, actualMaterialQty: 187.0, plannedMaterialQty: 153.73, plannedDurationMinutes: 250, actualDurationMinutes: 245, temperature: 22.9, humidity: 50, deviationStatus: "DEVIATED", deviations: [{ parameter: "output_quantity", deviation_percent: 21.77 }, { parameter: "temperature", deviation_percent: -8.4 }] },
      { stepId: "S2", stepName: "Compression", order: 2, actualOutputQty: 142.4, yieldPercentage: 96.74, plannedOutputQty: 150.53, actualMaterialQty: 147.2, plannedMaterialQty: 153.73, plannedDurationMinutes: 258, actualDurationMinutes: 330, temperature: 24.3, humidity: 45, deviationStatus: "NO_DEVIATION", deviations: [] },
      { stepId: "S3", stepName: "Coating", order: 3, actualOutputQty: 170.8, yieldPercentage: 99.24, plannedOutputQty: 150.53, actualMaterialQty: 172.1, plannedMaterialQty: 153.73, plannedDurationMinutes: 256, actualDurationMinutes: 312, temperature: 25.8, humidity: 0, deviationStatus: "DEVIATED", deviations: [{ parameter: "process_duration", deviation_percent: 21.88 }, { parameter: "output_quantity", deviation_percent: 13.47 }, { parameter: "temperature", deviation_percent: -41.36 }] },
      { stepId: "S4", stepName: "Mixing", order: 4, actualOutputQty: 168.7, yieldPercentage: 98.77, plannedOutputQty: 169.1, actualMaterialQty: 170.8, plannedMaterialQty: 170.8, plannedDurationMinutes: 90, actualDurationMinutes: 89, temperature: 26.4, humidity: 55, deviationStatus: "NO_DEVIATION", deviations: [] },
      { stepId: "S5", stepName: "Blending", order: 5, actualOutputQty: 166.7, yieldPercentage: 98.81, plannedOutputQty: 167.0, actualMaterialQty: 168.7, plannedMaterialQty: 168.7, plannedDurationMinutes: 75, actualDurationMinutes: 71, temperature: 24.0, humidity: 49, deviationStatus: "NO_DEVIATION", deviations: [] },
    ],
  },
  "4009": {
    batchId: "4009",
    product: "Cetirizine 10mg",
    startTime: "2025-09-03 00:00",
    steps: [
      { stepId: "S1", stepName: "Granulation", order: 1, actualOutputQty: 122.0, yieldPercentage: 98.31, plannedOutputQty: 154.65, actualMaterialQty: 124.1, plannedMaterialQty: 157.86, plannedDurationMinutes: 250, actualDurationMinutes: 234, temperature: 22.6, humidity: 54, deviationStatus: "DEVIATED", deviations: [{ parameter: "output_quantity", deviation_percent: -21.11 }, { parameter: "temperature", deviation_percent: -9.6 }, { parameter: "humidity", deviation_percent: 12.5 }] },
      { stepId: "S2", stepName: "Compression", order: 2, actualOutputQty: 168.8, yieldPercentage: 97.57, plannedOutputQty: 154.65, actualMaterialQty: 173.0, plannedMaterialQty: 157.86, plannedDurationMinutes: 258, actualDurationMinutes: 264, temperature: 22.5, humidity: 46, deviationStatus: "DEVIATED", deviations: [{ parameter: "output_quantity", deviation_percent: 9.15 }, { parameter: "temperature", deviation_percent: -10.0 }] },
      { stepId: "S3", stepName: "Coating", order: 3, actualOutputQty: 170.4, yieldPercentage: 99.42, plannedOutputQty: 154.65, actualMaterialQty: 171.4, plannedMaterialQty: 157.86, plannedDurationMinutes: 256, actualDurationMinutes: 228, temperature: 23.3, humidity: 0, deviationStatus: "DEVIATED", deviations: [{ parameter: "process_duration", deviation_percent: -10.94 }, { parameter: "output_quantity", deviation_percent: 10.18 }, { parameter: "temperature", deviation_percent: -47.05 }] },
      { stepId: "S4", stepName: "Mixing", order: 4, actualOutputQty: 169.3, yieldPercentage: 99.35, plannedOutputQty: 168.7, actualMaterialQty: 170.4, plannedMaterialQty: 170.4, plannedDurationMinutes: 90, actualDurationMinutes: 90, temperature: 23.2, humidity: 47, deviationStatus: "NO_DEVIATION", deviations: [] },
      { stepId: "S5", stepName: "Blending", order: 5, actualOutputQty: 167.2, yieldPercentage: 98.76, plannedOutputQty: 167.6, actualMaterialQty: 169.3, plannedMaterialQty: 169.3, plannedDurationMinutes: 75, actualDurationMinutes: 74, temperature: 25.3, humidity: 52, deviationStatus: "NO_DEVIATION", deviations: [] },
    ],
  },
  "4010": {
    batchId: "4010",
    product: "Omeprazole 20mg",
    startTime: "2025-09-10 00:00",
    steps: [
      { stepId: "S1", stepName: "Granulation", order: 1, actualOutputQty: 126.9, yieldPercentage: 97.54, plannedOutputQty: 152.33, actualMaterialQty: 130.1, plannedMaterialQty: 155.44, plannedDurationMinutes: 250, actualDurationMinutes: 216, temperature: 22.7, humidity: 41, deviationStatus: "NO_DEVIATION", deviations: [] },
      { stepId: "S2", stepName: "Compression", order: 2, actualOutputQty: 129.0, yieldPercentage: 98.7, plannedOutputQty: 152.33, actualMaterialQty: 130.7, plannedMaterialQty: 155.44, plannedDurationMinutes: 258, actualDurationMinutes: 210, temperature: 25.9, humidity: 0, deviationStatus: "DEVIATED", deviations: [{ parameter: "process_duration", deviation_percent: -18.6 }, { parameter: "output_quantity", deviation_percent: -15.32 }, { parameter: "temperature", deviation_percent: 3.6 }] },
      { stepId: "S3", stepName: "Coating", order: 3, actualOutputQty: 135.2, yieldPercentage: 98.9, plannedOutputQty: 152.33, actualMaterialQty: 136.7, plannedMaterialQty: 155.44, plannedDurationMinutes: 256, actualDurationMinutes: 198, temperature: 23.4, humidity: 41, deviationStatus: "NO_DEVIATION", deviations: [] },
      { stepId: "S4", stepName: "Mixing", order: 4, actualOutputQty: 134.3, yieldPercentage: 99.33, plannedOutputQty: 133.8, actualMaterialQty: 135.2, plannedMaterialQty: 135.2, plannedDurationMinutes: 90, actualDurationMinutes: 94, temperature: 25.0, humidity: 50, deviationStatus: "NO_DEVIATION", deviations: [] },
      { stepId: "S5", stepName: "Blending", order: 5, actualOutputQty: 133.6, yieldPercentage: 99.48, plannedOutputQty: 133.0, actualMaterialQty: 134.3, plannedMaterialQty: 134.3, plannedDurationMinutes: 75, actualDurationMinutes: 72, temperature: 24.3, humidity: 46, deviationStatus: "NO_DEVIATION", deviations: [] },
    ],
  },
  "4011": {
    batchId: "4011",
    product: "Amoxicillin 250mg",
    startTime: "2025-09-29 00:00",
    steps: [
      { stepId: "S1", stepName: "Granulation", order: 1, actualOutputQty: 115.9, yieldPercentage: 99.23, plannedOutputQty: 152.77, actualMaterialQty: 116.8, plannedMaterialQty: 156.22, plannedDurationMinutes: 250, actualDurationMinutes: 180, temperature: 23.2, humidity: 0, deviationStatus: "DEVIATED", deviations: [{ parameter: "process_duration", deviation_percent: -28.0 }, { parameter: "output_quantity", deviation_percent: -24.13 }, { parameter: "temperature", deviation_percent: -7.2 }] },
      { stepId: "S2", stepName: "Compression", order: 2, actualOutputQty: 191.6, yieldPercentage: 97.56, plannedOutputQty: 152.77, actualMaterialQty: 196.4, plannedMaterialQty: 156.22, plannedDurationMinutes: 258, actualDurationMinutes: 258, temperature: 24.2, humidity: 49, deviationStatus: "DEVIATED", deviations: [{ parameter: "output_quantity", deviation_percent: 25.42 }, { parameter: "temperature", deviation_percent: -3.2 }] },
      { stepId: "S3", stepName: "Coating", order: 3, actualOutputQty: 134.4, yieldPercentage: 98.9, plannedOutputQty: 152.77, actualMaterialQty: 135.9, plannedMaterialQty: 156.22, plannedDurationMinutes: 256, actualDurationMinutes: 270, temperature: 22.5, humidity: 47, deviationStatus: "DEVIATED", deviations: [{ parameter: "output_quantity", deviation_percent: -12.02 }, { parameter: "temperature", deviation_percent: -48.86 }] },
      { stepId: "S4", stepName: "Mixing", order: 4, actualOutputQty: 134.1, yieldPercentage: 99.78, plannedOutputQty: 133.1, actualMaterialQty: 134.4, plannedMaterialQty: 134.4, plannedDurationMinutes: 90, actualDurationMinutes: 95, temperature: 25.3, humidity: 45, deviationStatus: "NO_DEVIATION", deviations: [] },
      { stepId: "S5", stepName: "Blending", order: 5, actualOutputQty: 133.3, yieldPercentage: 99.4, plannedOutputQty: 132.8, actualMaterialQty: 134.1, plannedMaterialQty: 134.1, plannedDurationMinutes: 75, actualDurationMinutes: 83, temperature: 25.6, humidity: 42, deviationStatus: "NO_DEVIATION", deviations: [] },
    ],
  },
  "4012": {
    batchId: "4012",
    product: "Vitamin C 100mg",
    startTime: "2025-09-27 00:00",
    steps: [
      { stepId: "S1", stepName: "Granulation", order: 1, actualOutputQty: 184.4, yieldPercentage: 96.54, plannedOutputQty: 153.12, actualMaterialQty: 191.0, plannedMaterialQty: 156.22, plannedDurationMinutes: 250, actualDurationMinutes: 192, temperature: 25.1, humidity: 40, deviationStatus: "DEVIATED", deviations: [{ parameter: "process_duration", deviation_percent: -23.2 }, { parameter: "output_quantity", deviation_percent: 20.43 }, { parameter: "humidity", deviation_percent: -16.67 }] },
      { stepId: "S2", stepName: "Compression", order: 2, actualOutputQty: 153.6, yieldPercentage: 98.27, plannedOutputQty: 153.12, actualMaterialQty: 156.3, plannedMaterialQty: 156.22, plannedDurationMinutes: 258, actualDurationMinutes: 210, temperature: 23.8, humidity: 0, deviationStatus: "NO_DEVIATION", deviations: [] },
      { stepId: "S3", stepName: "Coating", order: 3, actualOutputQty: 181.8, yieldPercentage: 98.43, plannedOutputQty: 153.12, actualMaterialQty: 184.7, plannedMaterialQty: 156.22, plannedDurationMinutes: 256, actualDurationMinutes: 288, temperature: 23.2, humidity: 50, deviationStatus: "DEVIATED", deviations: [{ parameter: "process_duration", deviation_percent: 12.5 }, { parameter: "output_quantity", deviation_percent: 18.73 }, { parameter: "temperature", deviation_percent: -47.27 }] },
      { stepId: "S4", stepName: "Mixing", order: 4, actualOutputQty: 179.6, yieldPercentage: 98.79, plannedOutputQty: 180.0, actualMaterialQty: 181.8, plannedMaterialQty: 181.8, plannedDurationMinutes: 90, actualDurationMinutes: 85, temperature: 25.7, humidity: 48, deviationStatus: "NO_DEVIATION", deviations: [] },
      { stepId: "S5", stepName: "Blending", order: 5, actualOutputQty: 177.5, yieldPercentage: 98.83, plannedOutputQty: 177.8, actualMaterialQty: 179.6, plannedMaterialQty: 179.6, plannedDurationMinutes: 75, actualDurationMinutes: 78, temperature: 24.5, humidity: 44, deviationStatus: "NO_DEVIATION", deviations: [] },
    ],
  },
  "4013": {
    batchId: "4013",
    product: "Paracetamol 500mg",
    startTime: "2025-09-19 00:00",
    steps: [
      { stepId: "S1", stepName: "Granulation", order: 1, actualOutputQty: 177.5, yieldPercentage: 97.25, plannedOutputQty: 152.28, actualMaterialQty: 182.5, plannedMaterialQty: 155.61, plannedDurationMinutes: 250, actualDurationMinutes: 270, temperature: 24.8, humidity: 47, deviationStatus: "DEVIATED", deviations: [{ parameter: "output_quantity", deviation_percent: 16.57 }, { parameter: "temperature", deviation_percent: -0.8 }] },
      { stepId: "S2", stepName: "Compression", order: 2, actualOutputQty: 160.2, yieldPercentage: 98.65, plannedOutputQty: 152.28, actualMaterialQty: 162.4, plannedMaterialQty: 155.61, plannedDurationMinutes: 258, actualDurationMinutes: 276, temperature: 25.0, humidity: 44, deviationStatus: "NO_DEVIATION", deviations: [] },
      { stepId: "S3", stepName: "Coating", order: 3, actualOutputQty: 145.3, yieldPercentage: 99.11, plannedOutputQty: 152.28, actualMaterialQty: 146.6, plannedMaterialQty: 155.61, plannedDurationMinutes: 256, actualDurationMinutes: 240, temperature: 24.1, humidity: 48, deviationStatus: "NO_DEVIATION", deviations: [] },
      { stepId: "S4", stepName: "Mixing", order: 4, actualOutputQty: 144.8, yieldPercentage: 99.66, plannedOutputQty: 143.9, actualMaterialQty: 145.3, plannedMaterialQty: 145.3, plannedDurationMinutes: 90, actualDurationMinutes: 88, temperature: 25.2, humidity: 45, deviationStatus: "NO_DEVIATION", deviations: [] },
      { stepId: "S5", stepName: "Blending", order: 5, actualOutputQty: 143.9, yieldPercentage: 99.38, plannedOutputQty: 143.5, actualMaterialQty: 144.8, plannedMaterialQty: 144.8, plannedDurationMinutes: 75, actualDurationMinutes: 77, temperature: 23.5, humidity: 50, deviationStatus: "NO_DEVIATION", deviations: [] },
    ],
  },
  "4014": {
    batchId: "4014",
    product: "Metformin 500mg",
    startTime: "2025-09-15 00:00",
    steps: [
      { stepId: "S1", stepName: "Granulation", order: 1, actualOutputQty: 168.2, yieldPercentage: 97.88, plannedOutputQty: 156.17, actualMaterialQty: 171.8, plannedMaterialQty: 159.46, plannedDurationMinutes: 250, actualDurationMinutes: 228, temperature: 23.5, humidity: 52, deviationStatus: "DEVIATED", deviations: [{ parameter: "output_quantity", deviation_percent: 7.7 }, { parameter: "temperature", deviation_percent: -6.0 }, { parameter: "humidity", deviation_percent: 8.33 }] },
      { stepId: "S2", stepName: "Compression", order: 2, actualOutputQty: 148.9, yieldPercentage: 99.13, plannedOutputQty: 156.17, actualMaterialQty: 150.2, plannedMaterialQty: 159.46, plannedDurationMinutes: 258, actualDurationMinutes: 252, temperature: 24.8, humidity: 46, deviationStatus: "NO_DEVIATION", deviations: [] },
      { stepId: "S3", stepName: "Coating", order: 3, actualOutputQty: 139.5, yieldPercentage: 98.24, plannedOutputQty: 156.17, actualMaterialQty: 142.0, plannedMaterialQty: 159.46, plannedDurationMinutes: 256, actualDurationMinutes: 264, temperature: 25.2, humidity: 43, deviationStatus: "DEVIATED", deviations: [{ parameter: "output_quantity", deviation_percent: -10.68 }, { parameter: "temperature", deviation_percent: -43.18 }] },
      { stepId: "S4", stepName: "Mixing", order: 4, actualOutputQty: 138.8, yieldPercentage: 99.5, plannedOutputQty: 138.2, actualMaterialQty: 139.5, plannedMaterialQty: 139.5, plannedDurationMinutes: 90, actualDurationMinutes: 92, temperature: 25.0, humidity: 47, deviationStatus: "NO_DEVIATION", deviations: [] },
      { stepId: "S5", stepName: "Blending", order: 5, actualOutputQty: 137.9, yieldPercentage: 99.35, plannedOutputQty: 137.4, actualMaterialQty: 138.8, plannedMaterialQty: 138.8, plannedDurationMinutes: 75, actualDurationMinutes: 76, temperature: 24.1, humidity: 49, deviationStatus: "NO_DEVIATION", deviations: [] },
    ],
  },
  "4015": {
    batchId: "4015",
    product: "Ibuprofen 200mg",
    startTime: "2025-09-21 00:00",
    steps: [
      { stepId: "S1", stepName: "Granulation", order: 1, actualOutputQty: 161.8, yieldPercentage: 97.41, plannedOutputQty: 150.53, actualMaterialQty: 166.1, plannedMaterialQty: 153.73, plannedDurationMinutes: 250, actualDurationMinutes: 192, temperature: 22.3, humidity: 51, deviationStatus: "DEVIATED", deviations: [{ parameter: "process_duration", deviation_percent: -23.2 }, { parameter: "output_quantity", deviation_percent: 7.49 }, { parameter: "temperature", deviation_percent: -10.8 }] },
      { stepId: "S2", stepName: "Compression", order: 2, actualOutputQty: 187.4, yieldPercentage: 97.6, plannedOutputQty: 150.53, actualMaterialQty: 192.0, plannedMaterialQty: 153.73, plannedDurationMinutes: 258, actualDurationMinutes: 324, temperature: 23.9, humidity: 42, deviationStatus: "NO_DEVIATION", deviations: [] },
      { stepId: "S3", stepName: "Coating", order: 3, actualOutputQty: 113.1, yieldPercentage: 99.38, plannedOutputQty: 150.53, actualMaterialQty: 113.8, plannedMaterialQty: 153.73, plannedDurationMinutes: 256, actualDurationMinutes: 264, temperature: 22.3, humidity: 0, deviationStatus: "NO_DEVIATION", deviations: [] },
      { stepId: "S4", stepName: "Mixing", order: 4, actualOutputQty: 111.9, yieldPercentage: 98.94, plannedOutputQty: 112.0, actualMaterialQty: 113.1, plannedMaterialQty: 113.1, plannedDurationMinutes: 90, actualDurationMinutes: 87, temperature: 24.5, humidity: 43, deviationStatus: "NO_DEVIATION", deviations: [] },
      { stepId: "S5", stepName: "Blending", order: 5, actualOutputQty: 111.3, yieldPercentage: 99.46, plannedOutputQty: 110.8, actualMaterialQty: 111.9, plannedMaterialQty: 111.9, plannedDurationMinutes: 75, actualDurationMinutes: 83, temperature: 22.9, humidity: 52, deviationStatus: "NO_DEVIATION", deviations: [] },
    ],
  },
};

export const ALL_BATCH_IDS = Object.keys(DATASET_BATCHES).sort((a, b) => parseInt(a) - parseInt(b));

// ─────────────────────────────────────────────────
// GOOD BATCH TEMPLATE (all 5 steps green)
// ─────────────────────────────────────────────────
export function buildGoodBatch(batchId: string, product: string, startTime: string): BatchData {
  const STEP_NAMES = ["Granulation", "Compression", "Coating", "Mixing", "Blending"];
  const PLANNED_OUT = [500, 495, 490, 485, 480];
  const PLANNED_DUR = [120, 90, 200, 90, 75];
  const PLANNED_TEMP = [25.0, 25.0, 44.0, 25.0, 24.0];
  return {
    batchId,
    product,
    startTime,
    steps: STEP_NAMES.map((name, i) => ({
      stepId: `S${i + 1}`,
      stepName: name,
      order: i + 1,
      actualOutputQty: PLANNED_OUT[i] - Math.round(Math.random() * 5),
      yieldPercentage: parseFloat((98.5 + Math.random() * 1.4).toFixed(2)),
      plannedOutputQty: PLANNED_OUT[i],
      actualMaterialQty: PLANNED_OUT[i] + 5,
      plannedMaterialQty: PLANNED_OUT[i] + 5,
      plannedDurationMinutes: PLANNED_DUR[i],
      actualDurationMinutes: PLANNED_DUR[i] + Math.round(Math.random() * 6 - 3),
      temperature: PLANNED_TEMP[i],
      humidity: 47,
      deviationStatus: "NO_DEVIATION" as const,
      deviations: [],
    })),
  };
}

export function getBatchData(batchId: string, forceGood?: boolean, product?: string, startTime?: string): BatchData {
  if (forceGood) {
    const base = DATASET_BATCHES[batchId];
    if (base) {
      return {
        ...base,
        steps: base.steps.map((s) => ({
          ...s,
          deviationStatus: "NO_DEVIATION" as const,
          deviations: [],
        })),
      };
    }
    return buildGoodBatch(batchId, product ?? "Unknown Product", startTime ?? "2025-01-01 00:00");
  }
  if (DATASET_BATCHES[batchId]) return DATASET_BATCHES[batchId];
  return buildGoodBatch(batchId, product ?? "Unknown Product", startTime ?? "2025-01-01 00:00");
}
