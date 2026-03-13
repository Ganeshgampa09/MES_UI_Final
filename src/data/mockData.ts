
// import {
//   BatchRecord,
//   StageMetrics,
//   KPIData,
//   Alert,
//   WastageTrendPoint,
//   YieldByProductPoint,
//   PlannedVsActualPoint,
//   DurationEfficiencyPoint,
//   OperatorPerformance,
//   MachinePerformance,
//   ForecastPoint,
//   Recommendation,
//   ProcessStage,
//   ProductName,
//   ProductId,
//   OperatorName,
//   QualityStatus,
//   PipelineStatus,
// } from "./types";
 
// // Helper functions
// const randomBetween = (min: number, max: number) =>
//   Math.random() * (max - min) + min;
 
// const randomInt = (min: number, max: number) =>
//   Math.floor(randomBetween(min, max + 1));
 
// const randomFromArray = <T>(arr: T[]): T =>
//   arr[Math.floor(Math.random() * arr.length)];
 
// const products: { name: ProductName; id: ProductId }[] = [
//   { name: "Vitamin C 100mg", id: "VITAMIN_C_100MG" },
//   { name: "Omeprazole 20mg", id: "OMEPRAZOLE_20MG" },
//   { name: "Metformin 500mg", id: "METFORMIN_500MG" },
//   { name: "Amoxicillin 250mg", id: "AMOXICILLIN_250MG" },
//   { name: "Ibuprofen 200mg", id: "IBUPROFEN_200MG" },
//   { name: "Cetirizine 10mg", id: "CETIRIZINE_10MG" },
//   { name: "Paracetamol 500mg", id: "PARACETAMOL_500MG" },
// ];
 
// const stages: ProcessStage[] = ["Granulation", "Compression", "Coating", "Mixing", "Blending"];
 
// const operators: OperatorName[] = [
//   "Alice", "Bob", "Charlie", "David", "Eve", "Frank", "Grace", "Henry", "Isaac",
// ];
 
// const equipmentIds = ["G-01", "G-02", "G-03", "C-01", "C-02", "C-03", "CT-01", "CT-02", "CT-03", "CT-04", "M-01", "M-02", "B-01", "B-02"];
// const lineIds = ["G-", "C-", "CT", "M-", "B-"];
 
// // The 10 analytics batch IDs and their product mappings (defined early for use in generation)
// const ANALYTICS_BATCH_ID_LIST = Array.from({ length: 10 }, (_, i) => (4001 + i).toString());
// const BATCH_PRODUCT_MAPPING: Record<string, string[]> = {
//   "4001": ["Vitamin C 100mg", "Omeprazole 20mg", "Metformin 500mg"],
//   "4002": ["Amoxicillin 250mg", "Ibuprofen 200mg", "Cetirizine 10mg"],
//   "4003": ["Paracetamol 500mg", "Vitamin C 100mg", "Amoxicillin 250mg"],
//   "4004": ["Metformin 500mg", "Ibuprofen 200mg", "Paracetamol 500mg"],
//   "4005": ["Omeprazole 20mg", "Cetirizine 10mg", "Vitamin C 100mg"],
//   "4006": ["Amoxicillin 250mg", "Metformin 500mg", "Omeprazole 20mg"],
//   "4007": ["Ibuprofen 200mg", "Paracetamol 500mg", "Cetirizine 10mg"],
//   "4008": ["Vitamin C 100mg", "Metformin 500mg", "Amoxicillin 250mg"],
//   "4009": ["Omeprazole 20mg", "Ibuprofen 200mg", "Paracetamol 500mg"],
//   "4010": ["Cetirizine 10mg", "Vitamin C 100mg", "Metformin 500mg"],
// };
 
// // ─────────────────────────────────────────────────────────────
// // CSV-derived MES data (BatchID 4001–4175 from uploaded dataset)
// // Each entry represents one stage row from the CSV
// // ─────────────────────────────────────────────────────────────
// interface CsvRow {
//   batchId: string;
//   product: string;
//   stage: ProcessStage;
//   inputWeight: number;
//   outputWeight: number;
//   duration: number;
//   roomTemp: number;
//   humidity: number | null;
//   operator: OperatorName;
//   machineId: string;
//   deviationType: string;
//   date: string;
//   remarks: string;
// }
 
// const CSV_DATA: CsvRow[] = [
//   { batchId: "4001", product: "Vitamin C 100mg", stage: "Granulation", inputWeight: 190.6, outputWeight: 188.9, duration: 3.1, roomTemp: 24, humidity: null, operator: "Frank", machineId: "C-01", deviationType: "Capping", date: "9/23/2025", remarks: "Normal run" },
//   { batchId: "4001", product: "Vitamin C 100mg", stage: "Compression", inputWeight: 157.1, outputWeight: 156.3, duration: 5.4, roomTemp: 22.8, humidity: 53, operator: "Alice", machineId: "C-01", deviationType: "Weight variation", date: "9/20/2025", remarks: "Slight delay" },
//   { batchId: "4001", product: "Vitamin C 100mg", stage: "Coating", inputWeight: 169.5, outputWeight: 168.2, duration: 5, roomTemp: 25.5, humidity: 44, operator: "Alice", machineId: "CT-03", deviationType: "Uneven coating", date: "9/10/2025", remarks: "Deviated yield" },
//   { batchId: "4002", product: "Omeprazole 20mg", stage: "Granulation", inputWeight: 136.9, outputWeight: 135.5, duration: 4.8, roomTemp: 25.5, humidity: 50, operator: "Frank", machineId: "CT-01", deviationType: "Capping", date: "10/1/2025", remarks: "Deviated yield" },
//   { batchId: "4002", product: "Omeprazole 20mg", stage: "Compression", inputWeight: 197.9, outputWeight: 194.5, duration: 5.3, roomTemp: 25.2, humidity: 44, operator: "Bob", machineId: "C-03", deviationType: "Sticking", date: "9/17/2025", remarks: "Deviated yield" },
//   { batchId: "4002", product: "Omeprazole 20mg", stage: "Coating", inputWeight: 134.9, outputWeight: 130.7, duration: 3.7, roomTemp: 22.9, humidity: 53, operator: "Frank", machineId: "CT-03", deviationType: "Sticking", date: "9/27/2025", remarks: "Minor loss" },
//   { batchId: "4003", product: "Metformin 500mg", stage: "Granulation", inputWeight: 197.9, outputWeight: 194.5, duration: 3.1, roomTemp: 23.7, humidity: null, operator: "Alice", machineId: "G-02", deviationType: "Peeling", date: "9/30/2025", remarks: "Humidity issue" },
//   { batchId: "4003", product: "Metformin 500mg", stage: "Compression", inputWeight: 156.3, outputWeight: 155.4, duration: 4.7, roomTemp: 23.7, humidity: null, operator: "Henry", machineId: "CT-01", deviationType: "Weight variation", date: "9/30/2025", remarks: "Humidity issue" },
//   { batchId: "4003", product: "Metformin 500mg", stage: "Coating", inputWeight: 125, outputWeight: 122.5, duration: 4.1, roomTemp: 26, humidity: null, operator: "David", machineId: "G-01", deviationType: "Uneven coating", date: "9/20/2025", remarks: "Minor loss" },
//   { batchId: "4004", product: "Amoxicillin 250mg", stage: "Granulation", inputWeight: 168.4, outputWeight: 162.8, duration: 5.4, roomTemp: 23.3, humidity: 41, operator: "Bob", machineId: "C-03", deviationType: "Weight variation", date: "9/23/2025", remarks: "Within spec" },
//   { batchId: "4004", product: "Amoxicillin 250mg", stage: "Compression", inputWeight: 178.6, outputWeight: 176.6, duration: 3.3, roomTemp: 25.5, humidity: 40, operator: "David", machineId: "CT-01", deviationType: "Spillage", date: "9/17/2025", remarks: "Rework required" },
//   { batchId: "4004", product: "Amoxicillin 250mg", stage: "Coating", inputWeight: 126.7, outputWeight: 124.8, duration: 3.9, roomTemp: 24, humidity: 48, operator: "Isaac", machineId: "G-03", deviationType: "Spillage", date: "9/15/2025", remarks: "Humidity issue" },
//   { batchId: "4005", product: "Ibuprofen 200mg", stage: "Granulation", inputWeight: 187.3, outputWeight: 181.3, duration: 5.5, roomTemp: 22.2, humidity: null, operator: "Isaac", machineId: "G-03", deviationType: "Peeling", date: "9/12/2025", remarks: "Minor loss" },
//   { batchId: "4005", product: "Ibuprofen 200mg", stage: "Compression", inputWeight: 150.6, outputWeight: 149, duration: 5, roomTemp: 25.5, humidity: null, operator: "Alice", machineId: "C-01", deviationType: "Capping", date: "9/7/2025", remarks: "Within spec" },
//   { batchId: "4005", product: "Ibuprofen 200mg", stage: "Coating", inputWeight: 115.3, outputWeight: 114.3, duration: 3.5, roomTemp: 23.1, humidity: 52, operator: "Charlie", machineId: "C-03", deviationType: "Uneven coating", date: "9/27/2025", remarks: "Within spec" },
//   { batchId: "4006", product: "Cetirizine 10mg", stage: "Granulation", inputWeight: 165.3, outputWeight: 163.3, duration: 4.7, roomTemp: 25.3, humidity: null, operator: "Grace", machineId: "CT-02", deviationType: "None", date: "9/11/2025", remarks: "Normal run" },
//   { batchId: "4006", product: "Cetirizine 10mg", stage: "Compression", inputWeight: 124.4, outputWeight: 123.5, duration: 3.6, roomTemp: 24.2, humidity: 52, operator: "Isaac", machineId: "CT-03", deviationType: "Capping", date: "9/30/2025", remarks: "Slight delay" },
//   { batchId: "4006", product: "Cetirizine 10mg", stage: "Coating", inputWeight: 180.4, outputWeight: 176.7, duration: 5, roomTemp: 24.6, humidity: 45, operator: "Charlie", machineId: "G-01", deviationType: "Peeling", date: "9/28/2025", remarks: "Humidity issue" },
//   { batchId: "4007", product: "Paracetamol 500mg", stage: "Granulation", inputWeight: 198.1, outputWeight: 191.8, duration: 3.4, roomTemp: 24.4, humidity: 43, operator: "David", machineId: "CT-04", deviationType: "Sticking", date: "9/1/2025", remarks: "Deviated yield" },
//   { batchId: "4007", product: "Paracetamol 500mg", stage: "Compression", inputWeight: 171.9, outputWeight: 170.3, duration: 4, roomTemp: 25.5, humidity: 50, operator: "Henry", machineId: "G-03", deviationType: "None", date: "9/24/2025", remarks: "Rework required" },
//   { batchId: "4007", product: "Paracetamol 500mg", stage: "Coating", inputWeight: 128.5, outputWeight: 127, duration: 3.4, roomTemp: 23.8, humidity: 43, operator: "Frank", machineId: "G-01", deviationType: "Uneven coating", date: "9/20/2025", remarks: "Within spec" },
//   { batchId: "4008", product: "Ibuprofen 200mg", stage: "Granulation", inputWeight: 187, outputWeight: 183.3, duration: 4.1, roomTemp: 22.9, humidity: 50, operator: "Grace", machineId: "G-03", deviationType: "Capping", date: "9/18/2025", remarks: "Deviated yield" },
//   { batchId: "4008", product: "Ibuprofen 200mg", stage: "Compression", inputWeight: 147.2, outputWeight: 142.4, duration: 5.5, roomTemp: 24.3, humidity: 45, operator: "Alice", machineId: "CT-04", deviationType: "None", date: "9/12/2025", remarks: "Deviated yield" },
//   { batchId: "4008", product: "Ibuprofen 200mg", stage: "Coating", inputWeight: 172.1, outputWeight: 170.8, duration: 5.2, roomTemp: 25.8, humidity: null, operator: "Alice", machineId: "CT-01", deviationType: "Weight variation", date: "10/1/2025", remarks: "Within spec" },
//   { batchId: "4009", product: "Cetirizine 10mg", stage: "Granulation", inputWeight: 124.1, outputWeight: 122, duration: 3.9, roomTemp: 22.6, humidity: 54, operator: "Henry", machineId: "G-02", deviationType: "Weight variation", date: "9/3/2025", remarks: "Normal run" },
//   { batchId: "4009", product: "Cetirizine 10mg", stage: "Compression", inputWeight: 173, outputWeight: 168.8, duration: 4.4, roomTemp: 22.5, humidity: 46, operator: "Isaac", machineId: "G-01", deviationType: "Sticking", date: "9/11/2025", remarks: "Slight delay" },
//   { batchId: "4009", product: "Cetirizine 10mg", stage: "Coating", inputWeight: 171.4, outputWeight: 170.4, duration: 3.8, roomTemp: 23.3, humidity: null, operator: "Isaac", machineId: "G-01", deviationType: "Sticking", date: "9/17/2025", remarks: "Slight delay" },
//   { batchId: "4010", product: "Omeprazole 20mg", stage: "Granulation", inputWeight: 130.1, outputWeight: 126.9, duration: 3.6, roomTemp: 22.7, humidity: 41, operator: "Isaac", machineId: "CT-02", deviationType: "None", date: "9/10/2025", remarks: "Minor loss" },
//   { batchId: "4010", product: "Omeprazole 20mg", stage: "Compression", inputWeight: 130.7, outputWeight: 129, duration: 3.5, roomTemp: 25.9, humidity: null, operator: "Bob", machineId: "CT-04", deviationType: "Spillage", date: "9/16/2025", remarks: "Normal run" },
//   { batchId: "4010", product: "Omeprazole 20mg", stage: "Coating", inputWeight: 136.7, outputWeight: 135.2, duration: 3.3, roomTemp: 23.4, humidity: 41, operator: "David", machineId: "CT-01", deviationType: "None", date: "9/2/2025", remarks: "Humidity issue" },
// ];
 
// // ─────────────────────────────────────────────────────────────
// // Derive yield % from CSV input/output weights
// // ─────────────────────────────────────────────────────────────
// function getYieldFromCsv(row: CsvRow): number {
//   return Number(((row.outputWeight / row.inputWeight) * 100).toFixed(2));
// }
 
// function getSeverityFromCsv(row: CsvRow, yieldPct: number): "critical" | "warning" | "info" {
//   if (row.remarks === "Deviated yield" || yieldPct < 97) return "critical";
//   if (row.remarks === "Rework required" || row.remarks === "Humidity issue" || yieldPct < 98.5) return "warning";
//   return "info";
// }
 
// function getQualityStatusFromCsv(row: CsvRow, yieldPct: number): QualityStatus {
//   if (row.remarks === "Deviated yield" || yieldPct < 97) return "WARNING";
//   if (row.remarks === "Rework required") return "WARNING";
//   return "GOOD";
// }
 
// // ─────────────────────────────────────────────────────────────
// // Generate batch records (existing logic unchanged)
// // ─────────────────────────────────────────────────────────────
// export const generateBatchRecords = (count: number = 500): BatchRecord[] => {
//   const records: BatchRecord[] = [];
//   const now = new Date();
 
//   for (const batchId of ANALYTICS_BATCH_ID_LIST) {
//     const batchProducts = BATCH_PRODUCT_MAPPING[batchId];
//     for (const productName of batchProducts) {
//       const product = products.find((p) => p.name === productName) || products[0];
//       const assignedOperators = [operators[randomInt(0, operators.length - 1)]];
//       if (Math.random() > 0.4) assignedOperators.push(operators[randomInt(0, operators.length - 1)]);
//       const uniqueOperators = [...new Set(assignedOperators)];
 
//       for (const stage of stages) {
//         const plannedMaterial = randomBetween(120, 200);
//         const plannedOutput = plannedMaterial * randomBetween(0.95, 0.99);
//         const actualMaterial = plannedMaterial * randomBetween(0.8, 1.3);
//         const yieldPercent = randomBetween(96, 99.9);
//         const actualOutput = actualMaterial * (yieldPercent / 100);
//         const plannedDuration = randomBetween(180, 330);
//         const actualDuration = plannedDuration * randomBetween(0.7, 1.4);
//         const deviationFlag = yieldPercent < 98 || actualDuration > plannedDuration * 1.15;
//         const qualityStatus: QualityStatus = deviationFlag && Math.random() > 0.3 ? "WARNING" : "GOOD";
//         const dayOffset = randomInt(0, 30);
//         const batchStart = new Date(now.getTime() - dayOffset * 24 * 60 * 60 * 1000);
//         const batchEnd = new Date(batchStart.getTime() + actualDuration * 60 * 1000);
 
//         records.push({
//           batchId,
//           product: product.name,
//           productId: product.id,
//           plantId: "PLANT_PHARMA_01",
//           equipmentId: randomFromArray(equipmentIds),
//           lineId: randomFromArray(lineIds),
//           operator: randomFromArray(uniqueOperators),
//           batchStartTime: batchStart,
//           batchEndTime: batchEnd,
//           processStepId: stages.indexOf(stage) + 1,
//           processStepName: stage,
//           stepSequenceNumber: stages.indexOf(stage) + 1,
//           stepStartTime: batchStart,
//           stepEndTime: batchEnd,
//           actualMaterialQty: Number(actualMaterial.toFixed(1)),
//           actualOutputQty: Number(actualOutput.toFixed(1)),
//           plannedMaterialQty: Number(plannedMaterial.toFixed(1)),
//           plannedOutputQty: Number(plannedOutput.toFixed(1)),
//           actualStepDurationMinutes: Number(actualDuration.toFixed(0)),
//           plannedStepDurationMinutes: Number(plannedDuration.toFixed(0)),
//           temperature: Number(randomBetween(22, 26).toFixed(1)),
//           humidity: Math.random() > 0.3 ? Number(randomBetween(40, 55).toFixed(0)) : null,
//           yieldPercentage: Number(yieldPercent.toFixed(2)),
//           deviationFlag,
//           qualityStatus,
//         });
//       }
//     }
//   }
 
//   const remaining = count - records.length;
//   for (let i = 0; i < remaining; i++) {
//     const product = randomFromArray(products);
//     const stage = randomFromArray(stages);
//     const plannedMaterial = randomBetween(120, 200);
//     const plannedOutput = plannedMaterial * randomBetween(0.95, 0.99);
//     const actualMaterial = plannedMaterial * randomBetween(0.8, 1.3);
//     const yieldPercent = randomBetween(96, 99.9);
//     const actualOutput = actualMaterial * (yieldPercent / 100);
//     const plannedDuration = randomBetween(180, 330);
//     const actualDuration = plannedDuration * randomBetween(0.7, 1.4);
//     const deviationFlag = yieldPercent < 98 || actualDuration > plannedDuration * 1.15;
//     const qualityStatus: QualityStatus = deviationFlag && Math.random() > 0.3 ? "WARNING" : "GOOD";
//     const dayOffset = randomInt(0, 30);
//     const batchStart = new Date(now.getTime() - dayOffset * 24 * 60 * 60 * 1000);
//     const batchEnd = new Date(batchStart.getTime() + actualDuration * 60 * 1000);
 
//     records.push({
//       batchId: `${4011 + i}`,
//       product: product.name,
//       productId: product.id,
//       plantId: "PLANT_PHARMA_01",
//       equipmentId: randomFromArray(equipmentIds),
//       lineId: randomFromArray(lineIds),
//       operator: randomFromArray(operators),
//       batchStartTime: batchStart,
//       batchEndTime: batchEnd,
//       processStepId: stages.indexOf(stage) + 1,
//       processStepName: stage,
//       stepSequenceNumber: stages.indexOf(stage) + 1,
//       stepStartTime: batchStart,
//       stepEndTime: batchEnd,
//       actualMaterialQty: Number(actualMaterial.toFixed(1)),
//       actualOutputQty: Number(actualOutput.toFixed(1)),
//       plannedMaterialQty: Number(plannedMaterial.toFixed(1)),
//       plannedOutputQty: Number(plannedOutput.toFixed(1)),
//       actualStepDurationMinutes: Number(actualDuration.toFixed(0)),
//       plannedStepDurationMinutes: Number(plannedDuration.toFixed(0)),
//       temperature: Number(randomBetween(22, 26).toFixed(1)),
//       humidity: Math.random() > 0.3 ? Number(randomBetween(40, 55).toFixed(0)) : null,
//       yieldPercentage: Number(yieldPercent.toFixed(2)),
//       deviationFlag,
//       qualityStatus,
//     });
//   }
 
//   return records.sort((a, b) => b.batchStartTime.getTime() - a.batchStartTime.getTime());
// };
 
// export const batchRecords = generateBatchRecords(500);
 
// // KPI Data
// export const getDefaultKPIData = (): KPIData => ({
//   totalBatchesToday: 0,
//   averageYield: 0,
//   yieldTrend: 0.3,
//   activeDeviations: 0,
//   deviationTrend: -2,
//   scheduleAdherence: 0,
//   scheduleTrend: 1.2,
//   qualityRate: 0,
//   qualityTrend: 0.5,
// });
 
// export const getStageMetrics = (batchId?: string, product?: string): StageMetrics[] => {
//   let relevantBatches = batchRecords;
//   if (batchId) relevantBatches = relevantBatches.filter((b) => b.batchId === batchId);
//   if (product) relevantBatches = relevantBatches.filter((b) => b.product === product);
 
//   return stages.map((stage) => {
//     const stageBatches = relevantBatches.filter((b) => b.processStepName === stage);
//     const avgYield = stageBatches.reduce((sum, b) => sum + b.yieldPercentage, 0) / (stageBatches.length || 1);
//     const avgActual = stageBatches.reduce((sum, b) => sum + b.actualStepDurationMinutes, 0) / (stageBatches.length || 1);
//     const avgPlanned = stageBatches.reduce((sum, b) => sum + b.plannedStepDurationMinutes, 0) / (stageBatches.length || 1);
//     const deviations = stageBatches.filter((b) => b.deviationFlag).length;
//     const goodCount = stageBatches.filter((b) => b.qualityStatus === "GOOD").length;
 
//     return {
//       stage,
//       totalBatches: stageBatches.length,
//       averageYield: Number(avgYield.toFixed(2)),
//       avgActualDuration: Number(avgActual.toFixed(0)),
//       avgPlannedDuration: Number(avgPlanned.toFixed(0)),
//       durationEfficiency: Number(((avgPlanned / (avgActual || 1)) * 100).toFixed(1)),
//       deviationCount: deviations,
//       qualityGoodRate: Number(((goodCount / (stageBatches.length || 1)) * 100).toFixed(1)),
//     };
//   });
// };
 
// // ─────────────────────────────────────────────────────────────
// // UPDATED: getActiveAlerts — now powered by CSV data
// // Each CSV row becomes one alert with batchId + product fields
// // ─────────────────────────────────────────────────────────────
// export const getActiveAlerts = (p0: string, p1: string): Alert[] => {
//   const now = new Date();
 
//   return CSV_DATA.map((row, index) => {
//     const yieldPct = getYieldFromCsv(row);
//     const severity = getSeverityFromCsv(row, yieldPct);
//     const qualityStatus = getQualityStatusFromCsv(row, yieldPct);
 
//     // Parse date from CSV (e.g. "9/23/2025")
//     const parsedDate = new Date(row.date);
//     const timestamp = isNaN(parsedDate.getTime()) ? new Date(now.getTime() - index * 3600000) : parsedDate;
 
//     // Resolved if remarks is "Normal run" or "Within spec"
//     const resolved = row.remarks === "Normal run" || row.remarks === "Within spec";
 
//     return {
//       id: `ALT${String(index + 1).padStart(4, "0")}`,
//       batchId: row.batchId,
//       product: row.product,               // ← new field from CSV
//       stage: row.stage,
//       severity,
//       timestamp,
//       resolved,
//       message: `${row.deviationType !== "None" ? row.deviationType : "Yield deviation"} in ${row.stage} — ${row.remarks} (Yield: ${yieldPct}%)`,
//       qualityStatus,
//     };
//   });
// };
 
// // Wastage Trend Data
// export const getWastageTrend = (p0: string, p1: string): WastageTrendPoint[] => {
//   const points: WastageTrendPoint[] = [];
//   const now = new Date();
 
//   for (let i = 13; i >= 0; i--) {
//     const date = new Date(now);
//     date.setDate(date.getDate() - i);
//     const dateStr = date.toISOString().split("T")[0];
 
//     points.push({
//       date: dateStr,
//       expected: 2.5,
//       actual: randomBetween(1.5, 4),
//       granulation: randomBetween(1.5, 3.5),
//       compression: randomBetween(2, 4),
//       coating: randomBetween(2.5, 5),
//     });
//   }
 
//   return points;
// };
 
// export const getYieldByProduct = (p0: string, p1: string): YieldByProductPoint[] => {
//   return products.map(({ name }) => {
//     const productBatches = batchRecords.filter((b) => b.product === name);
//     const avgYield = productBatches.reduce((sum, b) => sum + b.yieldPercentage, 0) / (productBatches.length || 1);
//     return {
//       product: name.split(" ")[0],
//       avgYield: Number(avgYield.toFixed(2)),
//       batchCount: productBatches.length,
//     };
//   });
// };
 
// export const getPlannedVsActual = (p0: string, p1: string): PlannedVsActualPoint[] => {
//   return stages.map((stage) => {
//     const stageBatches = batchRecords.filter((b) => b.processStepName === stage);
//     const avgPlannedOutput = stageBatches.reduce((s, b) => s + b.plannedOutputQty, 0) / (stageBatches.length || 1);
//     const avgActualOutput = stageBatches.reduce((s, b) => s + b.actualOutputQty, 0) / (stageBatches.length || 1);
//     const avgPlannedMaterial = stageBatches.reduce((s, b) => s + b.plannedMaterialQty, 0) / (stageBatches.length || 1);
//     const avgActualMaterial = stageBatches.reduce((s, b) => s + b.actualMaterialQty, 0) / (stageBatches.length || 1);
//     return {
//       stage,
//       plannedOutput: Number(avgPlannedOutput.toFixed(1)),
//       actualOutput: Number(avgActualOutput.toFixed(1)),
//       plannedMaterial: Number(avgPlannedMaterial.toFixed(1)),
//       actualMaterial: Number(avgActualMaterial.toFixed(1)),
//     };
//   });
// };
 
// export const getDurationEfficiency = (p0: string, p1: string): DurationEfficiencyPoint[] => {
//   return stages.map((stage) => {
//     const stageBatches = batchRecords.filter((b) => b.processStepName === stage);
//     const avgPlanned = stageBatches.reduce((s, b) => s + b.plannedStepDurationMinutes, 0) / (stageBatches.length || 1);
//     const avgActual = stageBatches.reduce((s, b) => s + b.actualStepDurationMinutes, 0) / (stageBatches.length || 1);
//     return {
//       stage,
//       plannedDuration: Number(avgPlanned.toFixed(0)),
//       actualDuration: Number(avgActual.toFixed(0)),
//       efficiency: Number(((avgPlanned / (avgActual || 1)) * 100).toFixed(1)),
//     };
//   });
// };
 
// export const getOperatorPerformance = (stage?: ProcessStage, batchId?: string, product?: string): OperatorPerformance[] => {
//   let baseBatches = batchRecords;
//   if (batchId) baseBatches = baseBatches.filter((b) => b.batchId === batchId);
//   if (product) baseBatches = baseBatches.filter((b) => b.product === product);
 
//   const relevantOperators = (batchId || product)
//     ? Array.from(new Set(baseBatches.map((b) => b.operator)))
//     : operators;
 
//   return relevantOperators.map((op) => {
//     let opBatches = baseBatches.filter((b) => b.operator === op);
//     if (stage) opBatches = opBatches.filter((b) => b.processStepName === stage);
//     const avgYield = opBatches.reduce((sum, b) => sum + b.yieldPercentage, 0) / (opBatches.length || 1);
//     const goodCount = opBatches.filter((b) => b.qualityStatus === "GOOD").length;
//     const deviations = opBatches.filter((b) => b.deviationFlag).length;
 
//     return {
//       operator: op,
//       totalBatches: opBatches.length,
//       averageYield: Number(avgYield.toFixed(2)),
//       qualityRate: Number(((goodCount / (opBatches.length || 1)) * 100).toFixed(1)),
//       deviationRate: Number(((deviations / (opBatches.length || 1)) * 100).toFixed(1)),
//     };
//   });
// };
 
// export const getMachinePerformance = (stage?: ProcessStage): MachinePerformance[] => {
//   return equipmentIds.map((eq) => {
//     let eqBatches = batchRecords.filter((b) => b.equipmentId === eq);
//     if (stage) eqBatches = eqBatches.filter((b) => b.processStepName === stage);
//     if (eqBatches.length === 0) {
//       return {
//         equipmentId: eq,
//         stage: (stage || "Granulation") as ProcessStage,
//         totalBatches: 0,
//         averageYield: 0,
//         qualityRate: 0,
//         avgDuration: 0,
//       };
//     }
//     const avgYield = eqBatches.reduce((sum, b) => sum + b.yieldPercentage, 0) / eqBatches.length;
//     const goodCount = eqBatches.filter((b) => b.qualityStatus === "GOOD").length;
//     const avgDur = eqBatches.reduce((s, b) => s + b.actualStepDurationMinutes, 0) / eqBatches.length;
 
//     return {
//       equipmentId: eq,
//       stage: (stage || randomFromArray(stages)) as ProcessStage,
//       totalBatches: eqBatches.length,
//       averageYield: Number(avgYield.toFixed(2)),
//       qualityRate: Number(((goodCount / eqBatches.length) * 100).toFixed(1)),
//       avgDuration: Number(avgDur.toFixed(0)),
//     };
//   });
// };
 
// export const BATCH_IDS = Array.from({ length: 30 }, (_, i) => (4001 + i).toString());
// export const RECOMMENDATION_BATCHES = BATCH_IDS.slice(0, 10);
 
// export const RECOMMENDATION_PRODUCTS = [
//   "Vitamin C 100mg",
//   "Omeprazole 20mg",
//   "Metformin 500mg",
//   "Amoxicillin 250mg",
//   "Ibuprofen 200mg",
//   "Cetirizine 10mg",
//   "Paracetamol 500mg",
//   "Aspirin 75mg",
//   "Losartan 50mg",
//   "Atorvastatin 10mg",
// ];
 
// export const PROCESS_STEPS = [
//   { key: "S1", name: "Granulation" },
//   { key: "S2", name: "Compression" },
//   { key: "S3", name: "Coating" },
//   { key: "S4", name: "Mixing" },
//   { key: "S5", name: "Blending" },
// ];
 
// export interface RecommendationExtended extends Recommendation {
//   batchId: string;
//   product: string;
// }
 
// const allRecommendations: RecommendationExtended[] = [
//   { id: "r1", title: "Adjust Compression Pressure", description: "Reduce compression force by 5% to address yield drop in Equipment C-02", type: "corrective", priority: "high", affectedArea: "Compression Stage", estimatedImpact: "Improve yield by 1.2%", batchId: "4001", product: "Vitamin C 100mg" },
//   { id: "r2", title: "Increase Humidity Control", description: "Humidity levels in Coating area dropped below 40%. Adjust HVAC settings.", type: "environmental", priority: "high", affectedArea: "Coating Stage", estimatedImpact: "Prevent quality warnings", batchId: "4002", product: "Omeprazole 20mg" },
//   { id: "r3", title: "Recalibrate Mixing Speed", description: "Mixing RPM variance detected. Recalibrate mixer for consistent blend uniformity.", type: "optimization", priority: "medium", affectedArea: "Mixing Stage", estimatedImpact: "Reduce wastage by 0.8%", batchId: "4003", product: "Metformin 500mg" },
//   { id: "r4", title: "Schedule Granulator Maintenance", description: "Granulator G-01 showing increased vibration. Schedule preventive maintenance.", type: "maintenance", priority: "medium", affectedArea: "Granulation Stage", estimatedImpact: "Prevent unplanned downtime", batchId: "4004", product: "Amoxicillin 250mg" },
//   { id: "r5", title: "Optimize Coating Spray Rate", description: "Coating thickness inconsistency detected. Adjust spray nozzle parameters.", type: "optimization", priority: "low", affectedArea: "Coating Stage", estimatedImpact: "Improve coating uniformity", batchId: "4005", product: "Ibuprofen 200mg" },
//   { id: "r6", title: "Replace Blending Blades", description: "Blending blades showing wear patterns affecting material homogeneity.", type: "maintenance", priority: "medium", affectedArea: "Blending Stage", estimatedImpact: "Improve blend quality", batchId: "4006", product: "Cetirizine 10mg" },
//   { id: "r7", title: "Reduce Drying Temperature", description: "Granule moisture content trending high. Lower drying temp by 3°C.", type: "corrective", priority: "high", affectedArea: "Granulation Stage", estimatedImpact: "Meet moisture spec limits", batchId: "4007", product: "Paracetamol 500mg" },
//   { id: "r8", title: "Check Tablet Weight Variation", description: "Weight CV exceeding 2%. Inspect feed frame and die fill mechanism.", type: "corrective", priority: "medium", affectedArea: "Compression Stage", estimatedImpact: "Reduce rejection rate by 1.5%", batchId: "4008", product: "Aspirin 75mg" },
//   { id: "r9", title: "Monitor Room Temperature", description: "Production area temperature fluctuating. Stabilize HVAC system.", type: "environmental", priority: "low", affectedArea: "All Stages", estimatedImpact: "Maintain process consistency", batchId: "4009", product: "Losartan 50mg" },
//   { id: "r10", title: "Update Batch Records", description: "Electronic batch record system needs parameter update for new formulation.", type: "optimization", priority: "low", affectedArea: "Documentation", estimatedImpact: "Ensure compliance", batchId: "4010", product: "Atorvastatin 10mg" },
//   { id: "r11", title: "Clean Compression Tooling", description: "Punch face buildup detected on upper punches. Clean to prevent sticking.", type: "maintenance", priority: "high", affectedArea: "Compression Stage", estimatedImpact: "Eliminate tablet defects", batchId: "4001", product: "Omeprazole 20mg" },
//   { id: "r12", title: "Adjust Granulation Endpoint", description: "Over-granulation detected in recent batches. Reduce binder addition time.", type: "corrective", priority: "medium", affectedArea: "Granulation Stage", estimatedImpact: "Improve dissolution rate", batchId: "4003", product: "Vitamin C 100mg" },
// ];
 
// export function getRecommendations(batchId?: string, product?: string): RecommendationExtended[] {
//   let filtered = allRecommendations;
//   if (batchId) filtered = filtered.filter((r) => r.batchId === batchId);
//   if (product) filtered = filtered.filter((r) => r.product === product);
//   return filtered;
// }
 
// export function getWastageForecast(days: 7 | 14 | 30) {
//   const data = [];
//   const now = new Date();
//   for (let i = days; i >= 0; i--) {
//     const date = new Date(now);
//     date.setDate(date.getDate() - i);
//     const base = 2 + Math.random() * 3;
//     data.push({
//       date: date.toISOString().split("T")[0],
//       predicted: parseFloat(base.toFixed(2)),
//       upper: parseFloat((base + 0.5 + Math.random() * 0.8).toFixed(2)),
//       lower: parseFloat(Math.max(0, base - 0.5 - Math.random() * 0.8).toFixed(2)),
//     });
//   }
//   return data;
// }
 
// export function getFutureWastageForecast(days: 7 | 14 | 30) {
//   const data = [];
//   const now = new Date();
//   for (let i = 1; i <= days; i++) {
//     const date = new Date(now);
//     date.setDate(date.getDate() + i);
//     const base = 2.5 + Math.random() * 3;
//     data.push({
//       date: date.toISOString().split("T")[0],
//       predicted: parseFloat(base.toFixed(2)),
//       upper: parseFloat((base + 0.6 + Math.random() * 1).toFixed(2)),
//       lower: parseFloat(Math.max(0, base - 0.6 - Math.random() * 1).toFixed(2)),
//     });
//   }
//   return data;
// }
 
// export interface MaterialShortageRisk {
//   product: string;
//   riskLevel: "high" | "medium" | "low";
//   currentStock: number;
//   projectedDemand: number;
//   daysUntilShortage?: number;
//   recommendedBuffer: number;
// }
 
// export function getMaterialShortageRisk(): MaterialShortageRisk[] {
//   return [
//     { product: "Vitamin C 100mg", riskLevel: "high", currentStock: 1200, projectedDemand: 3500, daysUntilShortage: 5, recommendedBuffer: 800 },
//     { product: "Omeprazole 20mg", riskLevel: "high", currentStock: 800, projectedDemand: 2800, daysUntilShortage: 3, recommendedBuffer: 600 },
//     { product: "Metformin 500mg", riskLevel: "medium", currentStock: 4500, projectedDemand: 5200, daysUntilShortage: 12, recommendedBuffer: 400 },
//     { product: "Amoxicillin 250mg", riskLevel: "low", currentStock: 6000, projectedDemand: 3000, recommendedBuffer: 200 },
//     { product: "Ibuprofen 200mg", riskLevel: "medium", currentStock: 3200, projectedDemand: 4800, daysUntilShortage: 8, recommendedBuffer: 500 },
//     { product: "Cetirizine 10mg", riskLevel: "low", currentStock: 7500, projectedDemand: 2200, recommendedBuffer: 150 },
//   ];
// }
 
// export const getDeviationDistribution = (stage?: ProcessStage, p0?: string, p1?: string) => {
//   const relevantBatches = stage
//     ? batchRecords.filter((b) => b.processStepName === stage)
//     : batchRecords;
 
//   const yieldRanges = [
//     { name: "Excellent (>99%)", min: 99, max: 100 },
//     { name: "Good (98-99%)", min: 98, max: 99 },
//     { name: "Fair (97-98%)", min: 97, max: 98 },
//     { name: "Low (<97%)", min: 0, max: 97 },
//   ];
 
//   return yieldRanges.map(({ name, min, max }) => ({
//     name,
//     value: relevantBatches.filter((b) => b.yieldPercentage >= min && b.yieldPercentage < max).length,
//   }));
// };
 
// export const getPipelineStatus = (): PipelineStatus[] => [
//   {
//     stage: "Granulation",
//     currentBatch: "4042",
//     progress: 78,
//     status: "running",
//     actualMaterial: 190.6,
//     actualOutput: 188.9,
//     plannedMaterial: 156.2,
//     plannedOutput: 153.1,
//     yieldPercentage: 99.1,
//   },
//   {
//     stage: "Compression",
//     currentBatch: "4041",
//     progress: 45,
//     status: "running",
//     actualMaterial: 157.1,
//     actualOutput: 156.3,
//     plannedMaterial: 156.2,
//     plannedOutput: 153.1,
//     yieldPercentage: 99.5,
//   },
//   {
//     stage: "Coating",
//     currentBatch: "4040",
//     progress: 92,
//     status: "alert",
//     actualMaterial: 169.5,
//     actualOutput: 168.2,
//     plannedMaterial: 156.2,
//     plannedOutput: 153.1,
//     yieldPercentage: 96.9,
//   },
// ];
 
// export const PRODUCT_NAMES = [
//   "Vitamin C 100mg",
//   "Omeprazole 20mg",
//   "Metformin 500mg",
//   "Amoxicillin 250mg",
//   "Ibuprofen 200mg",
//   "Cetirizine 10mg",
// ];
 
// export const FORECAST_BATCH_IDS = BATCH_IDS.slice(0, 10);
// export const BATCH_PRODUCT_MAP: Record<string, string[]> = BATCH_PRODUCT_MAPPING;
// export const ANALYTICS_BATCH_IDS = BATCH_IDS.slice(0, 10);
 
// /** @deprecated Use BATCH_PRODUCT_MAP instead */
// export const FORECAST_BATCH_PRODUCTS: Record<string, string[]> = {
//   "4001": ["Vitamin C 100mg", "Omeprazole 20mg", "Metformin 500mg"],
//   "4002": ["Amoxicillin 250mg", "Ibuprofen 200mg", "Cetirizine 10mg"],
//   "4003": ["Paracetamol 500mg", "Vitamin C 100mg", "Omeprazole 20mg"],
//   "4004": ["Metformin 500mg", "Amoxicillin 250mg", "Ibuprofen 200mg"],
//   "4005": ["Cetirizine 10mg", "Paracetamol 500mg", "Vitamin C 100mg"],
//   "4006": ["Omeprazole 20mg", "Metformin 500mg", "Amoxicillin 250mg"],
//   "4007": ["Ibuprofen 200mg", "Cetirizine 10mg", "Paracetamol 500mg"],
//   "4008": ["Vitamin C 100mg", "Amoxicillin 250mg", "Cetirizine 10mg"],
//   "4009": ["Omeprazole 20mg", "Ibuprofen 200mg", "Paracetamol 500mg"],
//   "4010": ["Metformin 500mg", "Vitamin C 100mg", "Amoxicillin 250mg"],
// };

// export const RECOMMENDATION_BATCH_PRODUCTS: Record<string, string[]> = BATCH_PRODUCT_MAPPING;
 
// export interface ForecastStepWastage {
//   key: string;
//   name: string;
//   wastage: number;
// }
 
// export interface ForecastDataPoint {
//   date: string;
//   predicted: number;
//   upper: number;
//   lower: number;
//   steps: ForecastStepWastage[];
// }
 
// function generateForecastSteps(index: number, baseWastage: number): ForecastStepWastage[] {
//   const step = PROCESS_STEPS[index % PROCESS_STEPS.length];
//   const multiStepIndices = [2, 4, 5, 7, 9, 11, 14, 18];
//   if (multiStepIndices.includes(index)) {
//     const numSteps = index % 3 === 0 ? 3 : 2;
//     const steps: ForecastStepWastage[] = [];
//     for (let s = 0; s < numSteps; s++) {
//       const st = PROCESS_STEPS[(index + s) % PROCESS_STEPS.length];
//       steps.push({ key: st.key, name: st.name, wastage: parseFloat((baseWastage * (0.6 + Math.random() * 0.8)).toFixed(2)) });
//     }
//     return steps;
//   }
//   return [{ key: step.key, name: step.name, wastage: parseFloat(baseWastage.toFixed(2)) }];
// }
 
// export function getWastageForecastEnhanced(days: 7 | 14 | 30): ForecastDataPoint[] {
//   const data: ForecastDataPoint[] = [];
//   const now = new Date();
//   for (let i = days; i >= 0; i--) {
//     const date = new Date(now);
//     date.setDate(date.getDate() - i);
//     const base = 2 + Math.random() * 3;
//     data.push({
//       date: date.toISOString().split("T")[0],
//       predicted: parseFloat(base.toFixed(2)),
//       upper: parseFloat((base + 0.5 + Math.random() * 0.8).toFixed(2)),
//       lower: parseFloat(Math.max(0, base - 0.5 - Math.random() * 0.8).toFixed(2)),
//       steps: generateForecastSteps(days - i, base),
//     });
//   }
//   return data;
// }
 
// export function getFutureWastageForecastEnhanced(days: 7 | 14 | 30): ForecastDataPoint[] {
//   const data: ForecastDataPoint[] = [];
//   const now = new Date();
//   for (let i = 1; i <= days; i++) {
//     const date = new Date(now);
//     date.setDate(date.getDate() + i);
//     const base = 2.5 + Math.random() * 3;
//     data.push({
//       date: date.toISOString().split("T")[0],
//       predicted: parseFloat(base.toFixed(2)),
//       upper: parseFloat((base + 0.6 + Math.random() * 1).toFixed(2)),
//       lower: parseFloat(Math.max(0, base - 0.6 - Math.random() * 1).toFixed(2)),
//       steps: generateForecastSteps(i, base),
//     });
//   }
//   return data;
// }
 




import {
  BatchRecord,
  StageMetrics,
  KPIData,
  Alert,
  WastageTrendPoint,
  YieldByProductPoint,
  PlannedVsActualPoint,
  DurationEfficiencyPoint,
  OperatorPerformance,
  MachinePerformance,
  ForecastPoint,
  Recommendation,
  ProcessStage,
  ProductName,
  ProductId,
  OperatorName,
  QualityStatus,
  PipelineStatus,
} from "./types";

// Helper functions
const randomBetween = (min: number, max: number) =>
  Math.random() * (max - min) + min;

const randomInt = (min: number, max: number) =>
  Math.floor(randomBetween(min, max + 1));

const randomFromArray = <T>(arr: T[]): T =>
  arr[Math.floor(Math.random() * arr.length)];

const products: { name: ProductName; id: ProductId }[] = [
  { name: "Vitamin C 100mg", id: "VITAMIN_C_100MG" },
  { name: "Omeprazole 20mg", id: "OMEPRAZOLE_20MG" },
  { name: "Metformin 500mg", id: "METFORMIN_500MG" },
  { name: "Amoxicillin 250mg", id: "AMOXICILLIN_250MG" },
  { name: "Ibuprofen 200mg", id: "IBUPROFEN_200MG" },
  { name: "Cetirizine 10mg", id: "CETIRIZINE_10MG" },
  { name: "Paracetamol 500mg", id: "PARACETAMOL_500MG" },
];

const stages: ProcessStage[] = ["Granulation", "Compression", "Coating", "Mixing", "Blending"];

const operators: OperatorName[] = [
  "Alice", "Bob", "Charlie", "David", "Eve", "Frank", "Grace", "Henry", "Isaac",
];

const equipmentIds = ["G-01", "G-02", "G-03", "C-01", "C-02", "C-03", "CT-01", "CT-02", "CT-03", "CT-04", "M-01", "M-02", "B-01", "B-02"];
const lineIds = ["G-", "C-", "CT", "M-", "B-"];

// The 10 analytics batch IDs and their product mappings (defined early for use in generation)
const ANALYTICS_BATCH_ID_LIST = Array.from({ length: 10 }, (_, i) => (4001 + i).toString());
const BATCH_PRODUCT_MAPPING: Record<string, string[]> = {
  "4001": ["Vitamin C 100mg", "Omeprazole 20mg", "Metformin 500mg"],
  "4002": ["Amoxicillin 250mg", "Ibuprofen 200mg", "Cetirizine 10mg"],
  "4003": ["Paracetamol 500mg", "Vitamin C 100mg", "Amoxicillin 250mg"],
  "4004": ["Metformin 500mg", "Ibuprofen 200mg", "Paracetamol 500mg"],
  "4005": ["Omeprazole 20mg", "Cetirizine 10mg", "Vitamin C 100mg"],
  "4006": ["Amoxicillin 250mg", "Metformin 500mg", "Omeprazole 20mg"],
  "4007": ["Ibuprofen 200mg", "Paracetamol 500mg", "Cetirizine 10mg"],
  "4008": ["Vitamin C 100mg", "Metformin 500mg", "Amoxicillin 250mg"],
  "4009": ["Omeprazole 20mg", "Ibuprofen 200mg", "Paracetamol 500mg"],
  "4010": ["Cetirizine 10mg", "Vitamin C 100mg", "Metformin 500mg"],
};

// Generate batch records matching MES dataset structure
export const generateBatchRecords = (count: number = 500): BatchRecord[] => {
  const records: BatchRecord[] = [];
  const now = new Date();

  // First, generate structured records for analytics batch IDs
  // Each of the 10 batches gets records across all 5 stages for each of its 3 products
  // = 10 * 3 * 5 = 150 structured records
  for (const batchId of ANALYTICS_BATCH_ID_LIST) {
    const batchProducts = BATCH_PRODUCT_MAPPING[batchId];
    for (const productName of batchProducts) {
      const product = products.find((p) => p.name === productName) || products[0];
      // Assign 1-2 operators per batch+product combination for realistic filtering
      const assignedOperators = [operators[randomInt(0, operators.length - 1)]];
      if (Math.random() > 0.4) assignedOperators.push(operators[randomInt(0, operators.length - 1)]);
      const uniqueOperators = [...new Set(assignedOperators)];

      for (const stage of stages) {
        const plannedMaterial = randomBetween(120, 200);
        const plannedOutput = plannedMaterial * randomBetween(0.95, 0.99);
        const actualMaterial = plannedMaterial * randomBetween(0.8, 1.3);
        const yieldPercent = randomBetween(96, 99.9);
        const actualOutput = actualMaterial * (yieldPercent / 100);
        const plannedDuration = randomBetween(180, 330);
        const actualDuration = plannedDuration * randomBetween(0.7, 1.4);
        const deviationFlag = yieldPercent < 98 || actualDuration > plannedDuration * 1.15;
        const qualityStatus: QualityStatus = deviationFlag && Math.random() > 0.3 ? "WARNING" : "GOOD";
        const dayOffset = randomInt(0, 30);
        const batchStart = new Date(now.getTime() - dayOffset * 24 * 60 * 60 * 1000);
        const batchEnd = new Date(batchStart.getTime() + actualDuration * 60 * 1000);

        records.push({
          batchId,
          product: product.name,
          productId: product.id,
          plantId: "PLANT_PHARMA_01",
          equipmentId: randomFromArray(equipmentIds),
          lineId: randomFromArray(lineIds),
          operator: randomFromArray(uniqueOperators),
          batchStartTime: batchStart,
          batchEndTime: batchEnd,
          processStepId: stages.indexOf(stage) + 1,
          processStepName: stage,
          stepSequenceNumber: stages.indexOf(stage) + 1,
          stepStartTime: batchStart,
          stepEndTime: batchEnd,
          actualMaterialQty: Number(actualMaterial.toFixed(1)),
          actualOutputQty: Number(actualOutput.toFixed(1)),
          plannedMaterialQty: Number(plannedMaterial.toFixed(1)),
          plannedOutputQty: Number(plannedOutput.toFixed(1)),
          actualStepDurationMinutes: Number(actualDuration.toFixed(0)),
          plannedStepDurationMinutes: Number(plannedDuration.toFixed(0)),
          temperature: Number(randomBetween(22, 26).toFixed(1)),
          humidity: Math.random() > 0.3 ? Number(randomBetween(40, 55).toFixed(0)) : null,
          yieldPercentage: Number(yieldPercent.toFixed(2)),
          deviationFlag,
          qualityStatus,
        });
      }
    }
  }

  // Fill remaining records with random batch IDs (for general/unfiltered views)
  const remaining = count - records.length;
  for (let i = 0; i < remaining; i++) {
    const product = randomFromArray(products);
    const stage = randomFromArray(stages);
    const plannedMaterial = randomBetween(120, 200);
    const plannedOutput = plannedMaterial * randomBetween(0.95, 0.99);
    const actualMaterial = plannedMaterial * randomBetween(0.8, 1.3);
    const yieldPercent = randomBetween(96, 99.9);
    const actualOutput = actualMaterial * (yieldPercent / 100);
    const plannedDuration = randomBetween(180, 330);
    const actualDuration = plannedDuration * randomBetween(0.7, 1.4);
    const deviationFlag = yieldPercent < 98 || actualDuration > plannedDuration * 1.15;
    const qualityStatus: QualityStatus = deviationFlag && Math.random() > 0.3 ? "WARNING" : "GOOD";
    const dayOffset = randomInt(0, 30);
    const batchStart = new Date(now.getTime() - dayOffset * 24 * 60 * 60 * 1000);
    const batchEnd = new Date(batchStart.getTime() + actualDuration * 60 * 1000);

    records.push({
      batchId: `${4011 + i}`,
      product: product.name,
      productId: product.id,
      plantId: "PLANT_PHARMA_01",
      equipmentId: randomFromArray(equipmentIds),
      lineId: randomFromArray(lineIds),
      operator: randomFromArray(operators),
      batchStartTime: batchStart,
      batchEndTime: batchEnd,
      processStepId: stages.indexOf(stage) + 1,
      processStepName: stage,
      stepSequenceNumber: stages.indexOf(stage) + 1,
      stepStartTime: batchStart,
      stepEndTime: batchEnd,
      actualMaterialQty: Number(actualMaterial.toFixed(1)),
      actualOutputQty: Number(actualOutput.toFixed(1)),
      plannedMaterialQty: Number(plannedMaterial.toFixed(1)),
      plannedOutputQty: Number(plannedOutput.toFixed(1)),
      actualStepDurationMinutes: Number(actualDuration.toFixed(0)),
      plannedStepDurationMinutes: Number(plannedDuration.toFixed(0)),
      temperature: Number(randomBetween(22, 26).toFixed(1)),
      humidity: Math.random() > 0.3 ? Number(randomBetween(40, 55).toFixed(0)) : null,
      yieldPercentage: Number(yieldPercent.toFixed(2)),
      deviationFlag,
      qualityStatus,
    });
  }

  return records.sort((a, b) => b.batchStartTime.getTime() - a.batchStartTime.getTime());
};

export const batchRecords = generateBatchRecords(500);

// KPI Data
export const getDefaultKPIData = (): KPIData => ({
  totalBatchesToday: 0,
  averageYield: 0,
  yieldTrend: 0.3,
  activeDeviations: 0,
  deviationTrend: -2,
  scheduleAdherence: 0,
  scheduleTrend: 1.2,
  qualityRate: 0,
  qualityTrend: 0.5,
});

// Stage Metrics — supports optional filtering by batchId / product
export const getStageMetrics = (batchId?: string, product?: string): StageMetrics[] => {
  let relevantBatches = batchRecords;
  if (batchId) relevantBatches = relevantBatches.filter((b) => b.batchId === batchId);
  if (product) relevantBatches = relevantBatches.filter((b) => b.product === product);

  return stages.map((stage) => {
    const stageBatches = relevantBatches.filter((b) => b.processStepName === stage);
    const avgYield = stageBatches.reduce((sum, b) => sum + b.yieldPercentage, 0) / (stageBatches.length || 1);
    const avgActual = stageBatches.reduce((sum, b) => sum + b.actualStepDurationMinutes, 0) / (stageBatches.length || 1);
    const avgPlanned = stageBatches.reduce((sum, b) => sum + b.plannedStepDurationMinutes, 0) / (stageBatches.length || 1);
    const deviations = stageBatches.filter((b) => b.deviationFlag).length;
    const goodCount = stageBatches.filter((b) => b.qualityStatus === "GOOD").length;

    return {
      stage,
      totalBatches: stageBatches.length,
      averageYield: Number(avgYield.toFixed(2)),
      avgActualDuration: Number(avgActual.toFixed(0)),
      avgPlannedDuration: Number(avgPlanned.toFixed(0)),
      durationEfficiency: Number(((avgPlanned / (avgActual || 1)) * 100).toFixed(1)),
      deviationCount: deviations,
      qualityGoodRate: Number(((goodCount / (stageBatches.length || 1)) * 100).toFixed(1)),
    };
  });
};

// Active Alerts — supports optional batchId / product filtering
export const getActiveAlerts = (batchId?: string, product?: string): Alert[] => {
  let baseBatches = batchRecords.filter((b) => b.deviationFlag);
  if (batchId) baseBatches = baseBatches.filter((b) => b.batchId === batchId);
  if (product) baseBatches = baseBatches.filter((b) => b.product === product);
  const deviatedBatches = baseBatches.slice(0, 10);

  return deviatedBatches.map((batch, index) => ({
    id: `ALT${String(index + 1).padStart(4, "0")}`,
    batchId: batch.batchId,
    stage: batch.processStepName,
    severity:
      batch.yieldPercentage < 97 ? "critical" : batch.yieldPercentage < 98 ? "warning" : "info",
    timestamp: batch.batchStartTime,
    resolved: index > 5,
    message: `Yield ${batch.yieldPercentage}% in ${batch.processStepName} - ${batch.qualityStatus} status`,
    qualityStatus: batch.qualityStatus,
  }));
};

// Wastage Trend Data (last 14 days) — supports optional batchId / product filtering
export const getWastageTrend = (batchId?: string, product?: string): WastageTrendPoint[] => {
  let relevantBatches = batchRecords;
  if (batchId) relevantBatches = relevantBatches.filter((b) => b.batchId === batchId);
  if (product) relevantBatches = relevantBatches.filter((b) => b.product === product);

  const points: WastageTrendPoint[] = [];
  const now = new Date();

  for (let i = 13; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split("T")[0];

    // If filtered, compute wastage from batch data for that day
    const dayBatches = relevantBatches.filter((b) => {
      const bDate = b.batchStartTime.toISOString().split("T")[0];
      return bDate === dateStr;
    });

    if (batchId || product) {
      const wastage = dayBatches.length > 0
        ? dayBatches.reduce((sum, b) => sum + (100 - b.yieldPercentage), 0) / dayBatches.length
        : 0;
      const granBatches = dayBatches.filter((b) => b.processStepName === "Granulation");
      const compBatches = dayBatches.filter((b) => b.processStepName === "Compression");
      const coatBatches = dayBatches.filter((b) => b.processStepName === "Coating");

      points.push({
        date: dateStr,
        expected: 2.5,
        actual: Number(wastage.toFixed(2)),
        granulation: granBatches.length > 0 ? Number((granBatches.reduce((s, b) => s + (100 - b.yieldPercentage), 0) / granBatches.length).toFixed(2)) : 0,
        compression: compBatches.length > 0 ? Number((compBatches.reduce((s, b) => s + (100 - b.yieldPercentage), 0) / compBatches.length).toFixed(2)) : 0,
        coating: coatBatches.length > 0 ? Number((coatBatches.reduce((s, b) => s + (100 - b.yieldPercentage), 0) / coatBatches.length).toFixed(2)) : 0,
      });
    } else {
      points.push({
        date: dateStr,
        expected: 2.5,
        actual: randomBetween(1.5, 4),
        granulation: randomBetween(1.5, 3.5),
        compression: randomBetween(2, 4),
        coating: randomBetween(2.5, 5),
      });
    }
  }

  return points;
};

// Yield by Product — supports optional batchId / product filtering
export const getYieldByProduct = (batchId?: string, product?: string): YieldByProductPoint[] => {
  let relevantBatches = batchRecords;
  if (batchId) relevantBatches = relevantBatches.filter((b) => b.batchId === batchId);
  if (product) relevantBatches = relevantBatches.filter((b) => b.product === product);

  const productNames = product
    ? [product]
    : [...new Set(relevantBatches.map((b) => b.product))];

  return productNames.map((name) => {
    const productBatches = relevantBatches.filter((b) => b.product === name);
    const avgYield = productBatches.reduce((sum, b) => sum + b.yieldPercentage, 0) / (productBatches.length || 1);
    return {
      product: name.split(" ")[0],
      avgYield: Number(avgYield.toFixed(2)),
      batchCount: productBatches.length,
    };
  });
};

// Planned vs Actual by Stage — supports optional batchId / product filtering
export const getPlannedVsActual = (batchId?: string, product?: string): PlannedVsActualPoint[] => {
  let relevantBatches = batchRecords;
  if (batchId) relevantBatches = relevantBatches.filter((b) => b.batchId === batchId);
  if (product) relevantBatches = relevantBatches.filter((b) => b.product === product);

  return stages.map((stage) => {
    const stageBatches = relevantBatches.filter((b) => b.processStepName === stage);
    const avgPlannedOutput = stageBatches.reduce((s, b) => s + b.plannedOutputQty, 0) / (stageBatches.length || 1);
    const avgActualOutput = stageBatches.reduce((s, b) => s + b.actualOutputQty, 0) / (stageBatches.length || 1);
    const avgPlannedMaterial = stageBatches.reduce((s, b) => s + b.plannedMaterialQty, 0) / (stageBatches.length || 1);
    const avgActualMaterial = stageBatches.reduce((s, b) => s + b.actualMaterialQty, 0) / (stageBatches.length || 1);
    return {
      stage,
      plannedOutput: Number(avgPlannedOutput.toFixed(1)),
      actualOutput: Number(avgActualOutput.toFixed(1)),
      plannedMaterial: Number(avgPlannedMaterial.toFixed(1)),
      actualMaterial: Number(avgActualMaterial.toFixed(1)),
    };
  });
};

// Duration Efficiency by Stage — supports optional batchId / product filtering
export const getDurationEfficiency = (batchId?: string, product?: string): DurationEfficiencyPoint[] => {
  let relevantBatches = batchRecords;
  if (batchId) relevantBatches = relevantBatches.filter((b) => b.batchId === batchId);
  if (product) relevantBatches = relevantBatches.filter((b) => b.product === product);

  return stages.map((stage) => {
    const stageBatches = relevantBatches.filter((b) => b.processStepName === stage);
    const avgPlanned = stageBatches.reduce((s, b) => s + b.plannedStepDurationMinutes, 0) / (stageBatches.length || 1);
    const avgActual = stageBatches.reduce((s, b) => s + b.actualStepDurationMinutes, 0) / (stageBatches.length || 1);
    return {
      stage,
      plannedDuration: Number(avgPlanned.toFixed(0)),
      actualDuration: Number(avgActual.toFixed(0)),
      efficiency: Number(((avgPlanned / (avgActual || 1)) * 100).toFixed(1)),
    };
  });
};

// Operator Performance — supports optional stage, batchId, product filters
export const getOperatorPerformance = (stage?: ProcessStage, batchId?: string, product?: string): OperatorPerformance[] => {
  let baseBatches = batchRecords;
  if (batchId) baseBatches = baseBatches.filter((b) => b.batchId === batchId);
  if (product) baseBatches = baseBatches.filter((b) => b.product === product);

  // When filtered by batch/product, only show operators who worked on those batches
  const relevantOperators = (batchId || product)
    ? Array.from(new Set(baseBatches.map((b) => b.operator)))
    : operators;

  return relevantOperators.map((op) => {
    let opBatches = baseBatches.filter((b) => b.operator === op);
    if (stage) opBatches = opBatches.filter((b) => b.processStepName === stage);
    const avgYield = opBatches.reduce((sum, b) => sum + b.yieldPercentage, 0) / (opBatches.length || 1);
    const goodCount = opBatches.filter((b) => b.qualityStatus === "GOOD").length;
    const deviations = opBatches.filter((b) => b.deviationFlag).length;

    return {
      operator: op,
      totalBatches: opBatches.length,
      averageYield: Number(avgYield.toFixed(2)),
      qualityRate: Number(((goodCount / (opBatches.length || 1)) * 100).toFixed(1)),
      deviationRate: Number(((deviations / (opBatches.length || 1)) * 100).toFixed(1)),
    };
  });
};

// Machine Performance — supports optional stage filter
export const getMachinePerformance = (stage?: ProcessStage): MachinePerformance[] => {
  return equipmentIds.map((eq) => {
    let eqBatches = batchRecords.filter((b) => b.equipmentId === eq);
    if (stage) eqBatches = eqBatches.filter((b) => b.processStepName === stage);
    if (eqBatches.length === 0) {
      return {
        equipmentId: eq,
        stage: (stage || "Granulation") as ProcessStage,
        totalBatches: 0,
        averageYield: 0,
        qualityRate: 0,
        avgDuration: 0,
      };
    }
    const avgYield = eqBatches.reduce((sum, b) => sum + b.yieldPercentage, 0) / eqBatches.length;
    const goodCount = eqBatches.filter((b) => b.qualityStatus === "GOOD").length;
    const avgDur = eqBatches.reduce((s, b) => s + b.actualStepDurationMinutes, 0) / eqBatches.length;

    return {
      equipmentId: eq,
      stage: (stage || randomFromArray(stages)) as ProcessStage,
      totalBatches: eqBatches.length,
      averageYield: Number(avgYield.toFixed(2)),
      qualityRate: Number(((goodCount / eqBatches.length) * 100).toFixed(1)),
      avgDuration: Number(avgDur.toFixed(0)),
    };
  });
};

// ────────────────────────────────────────────────
// Recommendation filtering support
// ────────────────────────────────────────────────

export const BATCH_IDS = Array.from({ length: 30 }, (_, i) => (4001 + i).toString());

export const RECOMMENDATION_BATCHES = BATCH_IDS.slice(0, 10);

export const RECOMMENDATION_PRODUCTS = [
  "Vitamin C 100mg",
  "Omeprazole 20mg",
  "Metformin 500mg",
  "Amoxicillin 250mg",
  "Ibuprofen 200mg",
  "Cetirizine 10mg",
  "Paracetamol 500mg",
  "Aspirin 75mg",
  "Losartan 50mg",
  "Atorvastatin 10mg",
];

export const PROCESS_STEPS = [
  { key: "S1", name: "Granulation" },
  { key: "S2", name: "Compression" },
  { key: "S3", name: "Coating" },
  { key: "S4", name: "Mixing" },
  { key: "S5", name: "Blending" },
];

export interface RecommendationExtended extends Recommendation {
  batchId: string;
  product: string;
}

const allRecommendations: RecommendationExtended[] = [
  { id: "r1", title: "Adjust Compression Pressure", description: "Reduce compression force by 5% to address yield drop in Equipment C-02", type: "corrective", priority: "high", affectedArea: "Compression Stage", estimatedImpact: "Improve yield by 1.2%", batchId: "4001", product: "Vitamin C 100mg" },
  { id: "r2", title: "Increase Humidity Control", description: "Humidity levels in Coating area dropped below 40%. Adjust HVAC settings.", type: "environmental", priority: "high", affectedArea: "Coating Stage", estimatedImpact: "Prevent quality warnings", batchId: "4002", product: "Omeprazole 20mg" },
  { id: "r3", title: "Recalibrate Mixing Speed", description: "Mixing RPM variance detected. Recalibrate mixer for consistent blend uniformity.", type: "optimization", priority: "medium", affectedArea: "Mixing Stage", estimatedImpact: "Reduce wastage by 0.8%", batchId: "4003", product: "Metformin 500mg" },
  { id: "r4", title: "Schedule Granulator Maintenance", description: "Granulator G-01 showing increased vibration. Schedule preventive maintenance.", type: "maintenance", priority: "medium", affectedArea: "Granulation Stage", estimatedImpact: "Prevent unplanned downtime", batchId: "4004", product: "Amoxicillin 250mg" },
  { id: "r5", title: "Optimize Coating Spray Rate", description: "Coating thickness inconsistency detected. Adjust spray nozzle parameters.", type: "optimization", priority: "low", affectedArea: "Coating Stage", estimatedImpact: "Improve coating uniformity", batchId: "4005", product: "Ibuprofen 200mg" },
  { id: "r6", title: "Replace Blending Blades", description: "Blending blades showing wear patterns affecting material homogeneity.", type: "maintenance", priority: "medium", affectedArea: "Blending Stage", estimatedImpact: "Improve blend quality", batchId: "4006", product: "Cetirizine 10mg" },
  { id: "r7", title: "Reduce Drying Temperature", description: "Granule moisture content trending high. Lower drying temp by 3°C.", type: "corrective", priority: "high", affectedArea: "Granulation Stage", estimatedImpact: "Meet moisture spec limits", batchId: "4007", product: "Paracetamol 500mg" },
  { id: "r8", title: "Check Tablet Weight Variation", description: "Weight CV exceeding 2%. Inspect feed frame and die fill mechanism.", type: "corrective", priority: "medium", affectedArea: "Compression Stage", estimatedImpact: "Reduce rejection rate by 1.5%", batchId: "4008", product: "Aspirin 75mg" },
  { id: "r9", title: "Monitor Room Temperature", description: "Production area temperature fluctuating. Stabilize HVAC system.", type: "environmental", priority: "low", affectedArea: "All Stages", estimatedImpact: "Maintain process consistency", batchId: "4009", product: "Losartan 50mg" },
  { id: "r10", title: "Update Batch Records", description: "Electronic batch record system needs parameter update for new formulation.", type: "optimization", priority: "low", affectedArea: "Documentation", estimatedImpact: "Ensure compliance", batchId: "4010", product: "Atorvastatin 10mg" },
  { id: "r11", title: "Clean Compression Tooling", description: "Punch face buildup detected on upper punches. Clean to prevent sticking.", type: "maintenance", priority: "high", affectedArea: "Compression Stage", estimatedImpact: "Eliminate tablet defects", batchId: "4001", product: "Omeprazole 20mg" },
  { id: "r12", title: "Adjust Granulation Endpoint", description: "Over-granulation detected in recent batches. Reduce binder addition time.", type: "corrective", priority: "medium", affectedArea: "Granulation Stage", estimatedImpact: "Improve dissolution rate", batchId: "4003", product: "Vitamin C 100mg" },
];

export function getRecommendations(batchId?: string, product?: string): RecommendationExtended[] {
  let filtered = allRecommendations;
  if (batchId) filtered = filtered.filter((r) => r.batchId === batchId);
  if (product) filtered = filtered.filter((r) => r.product === product);
  return filtered;
}

// ────────────────────────────────────────────────
// Forecasting functions
// ────────────────────────────────────────────────

export function getWastageForecast(days: 7 | 14 | 30) {
  const data = [];
  const now = new Date();
  for (let i = days; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    const base = 2 + Math.random() * 3;
    data.push({
      date: date.toISOString().split("T")[0],
      predicted: parseFloat(base.toFixed(2)),
      upper: parseFloat((base + 0.5 + Math.random() * 0.8).toFixed(2)),
      lower: parseFloat(Math.max(0, base - 0.5 - Math.random() * 0.8).toFixed(2)),
    });
  }
  return data;
}

export function getFutureWastageForecast(days: 7 | 14 | 30) {
  const data = [];
  const now = new Date();
  for (let i = 1; i <= days; i++) {
    const date = new Date(now);
    date.setDate(date.getDate() + i);
    const base = 2.5 + Math.random() * 3;
    data.push({
      date: date.toISOString().split("T")[0],
      predicted: parseFloat(base.toFixed(2)),
      upper: parseFloat((base + 0.6 + Math.random() * 1).toFixed(2)),
      lower: parseFloat(Math.max(0, base - 0.6 - Math.random() * 1).toFixed(2)),
    });
  }
  return data;
}

export interface MaterialShortageRisk {
  product: string;
  riskLevel: "high" | "medium" | "low";
  currentStock: number;
  projectedDemand: number;
  daysUntilShortage?: number;
  recommendedBuffer: number;
}

export function getMaterialShortageRisk(): MaterialShortageRisk[] {
  return [
    { product: "Vitamin C 100mg", riskLevel: "high", currentStock: 1200, projectedDemand: 3500, daysUntilShortage: 5, recommendedBuffer: 800 },
    { product: "Omeprazole 20mg", riskLevel: "high", currentStock: 800, projectedDemand: 2800, daysUntilShortage: 3, recommendedBuffer: 600 },
    { product: "Metformin 500mg", riskLevel: "medium", currentStock: 4500, projectedDemand: 5200, daysUntilShortage: 12, recommendedBuffer: 400 },
    { product: "Amoxicillin 250mg", riskLevel: "low", currentStock: 6000, projectedDemand: 3000, recommendedBuffer: 200 },
    { product: "Ibuprofen 200mg", riskLevel: "medium", currentStock: 3200, projectedDemand: 4800, daysUntilShortage: 8, recommendedBuffer: 500 },
    { product: "Cetirizine 10mg", riskLevel: "low", currentStock: 7500, projectedDemand: 2200, recommendedBuffer: 150 },
  ];
}

// Deviation distribution for charts — supports optional batchId / product / stage filtering
export const getDeviationDistribution = (stage?: ProcessStage, batchId?: string, product?: string) => {
  let relevantBatches = batchRecords;
  if (batchId) relevantBatches = relevantBatches.filter((b) => b.batchId === batchId);
  if (product) relevantBatches = relevantBatches.filter((b) => b.product === product);
  if (stage) relevantBatches = relevantBatches.filter((b) => b.processStepName === stage);

  const yieldRanges = [
    { name: "Excellent (>99%)", min: 99, max: 100 },
    { name: "Good (98-99%)", min: 98, max: 99 },
    { name: "Fair (97-98%)", min: 97, max: 98 },
    { name: "Low (<97%)", min: 0, max: 97 },
  ];

  return yieldRanges.map(({ name, min, max }) => ({
    name,
    value: relevantBatches.filter((b) => b.yieldPercentage >= min && b.yieldPercentage < max).length,
  }));
};

// Current Pipeline Status
export const getPipelineStatus = (): PipelineStatus[] => [
  {
    stage: "Granulation",
    currentBatch: "4042",
    progress: 78,
    status: "running",
    actualMaterial: 190.6,
    actualOutput: 188.9,
    plannedMaterial: 156.2,
    plannedOutput: 153.1,
    yieldPercentage: 99.1,
  },
  {
    stage: "Compression",
    currentBatch: "4041",
    progress: 45,
    status: "running",
    actualMaterial: 157.1,
    actualOutput: 156.3,
    plannedMaterial: 156.2,
    plannedOutput: 153.1,
    yieldPercentage: 99.5,
  },
  {
    stage: "Coating",
    currentBatch: "4040",
    progress: 92,
    status: "alert",
    actualMaterial: 169.5,
    actualOutput: 168.2,
    plannedMaterial: 156.2,
    plannedOutput: 153.1,
    yieldPercentage: 96.9,
  },
];

export const PRODUCT_NAMES = [
  "Vitamin C 100mg",
  "Omeprazole 20mg",
  "Metformin 500mg",
  "Amoxicillin 250mg",
  "Ibuprofen 200mg",
  "Cetirizine 10mg",
];

// Forecast-specific: 10 batch IDs, each mapped to 3 products
export const FORECAST_BATCH_IDS = BATCH_IDS.slice(0, 10);

// Shared batch-to-products mapping (used by both Analytics and Forecasting)
export const BATCH_PRODUCT_MAP: Record<string, string[]> = BATCH_PRODUCT_MAPPING;

export const ANALYTICS_BATCH_IDS = BATCH_IDS.slice(0, 10);

// Reverse mapping: Product → Batch IDs
export const PRODUCT_BATCH_MAP: Record<string, string[]> = (() => {
  const map: Record<string, string[]> = {};
  for (const [batchId, prods] of Object.entries(BATCH_PRODUCT_MAPPING)) {
    for (const prod of prods) {
      if (!map[prod]) map[prod] = [];
      map[prod].push(batchId);
    }
  }
  return map;
})();

// All unique product names from the mapping
export const ALL_PRODUCT_NAMES: string[] = Object.keys(PRODUCT_BATCH_MAP);

/** @deprecated Use BATCH_PRODUCT_MAP instead */
export const FORECAST_BATCH_PRODUCTS: Record<string, string[]> = {
  "4001": ["Vitamin C 100mg", "Omeprazole 20mg", "Metformin 500mg"],
  "4002": ["Amoxicillin 250mg", "Ibuprofen 200mg", "Cetirizine 10mg"],
  "4003": ["Paracetamol 500mg", "Vitamin C 100mg", "Omeprazole 20mg"],
  "4004": ["Metformin 500mg", "Amoxicillin 250mg", "Ibuprofen 200mg"],
  "4005": ["Cetirizine 10mg", "Paracetamol 500mg", "Vitamin C 100mg"],
  "4006": ["Omeprazole 20mg", "Metformin 500mg", "Amoxicillin 250mg"],
  "4007": ["Ibuprofen 200mg", "Cetirizine 10mg", "Paracetamol 500mg"],
  "4008": ["Vitamin C 100mg", "Amoxicillin 250mg", "Cetirizine 10mg"],
  "4009": ["Omeprazole 20mg", "Ibuprofen 200mg", "Paracetamol 500mg"],
  "4010": ["Metformin 500mg", "Vitamin C 100mg", "Amoxicillin 250mg"],
};

// Generate forecast data with multi-step wastage info for some dates
export interface ForecastStepWastage {
  key: string;
  name: string;
  wastage: number;
}

export interface ForecastDataPoint {
  date: string;
  predicted: number;
  upper: number;
  lower: number;
  steps: ForecastStepWastage[];
}

function generateForecastSteps(index: number, baseWastage: number): ForecastStepWastage[] {
  // For ~5-10 dates, show 2-3 steps; others show 1 step
  const step = PROCESS_STEPS[index % PROCESS_STEPS.length];
  const multiStepIndices = [2, 4, 5, 7, 9, 11, 14, 18];
  if (multiStepIndices.includes(index)) {
    const numSteps = index % 3 === 0 ? 3 : 2;
    const steps: ForecastStepWastage[] = [];
    for (let s = 0; s < numSteps; s++) {
      const st = PROCESS_STEPS[(index + s) % PROCESS_STEPS.length];
      steps.push({ key: st.key, name: st.name, wastage: parseFloat((baseWastage * (0.6 + Math.random() * 0.8)).toFixed(2)) });
    }
    return steps;
  }
  return [{ key: step.key, name: step.name, wastage: parseFloat(baseWastage.toFixed(2)) }];
}

export function getWastageForecastEnhanced(days: 7 | 14 | 30): ForecastDataPoint[] {
  const data: ForecastDataPoint[] = [];
  const now = new Date();
  for (let i = days; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    const base = 2 + Math.random() * 3;
    data.push({
      date: date.toISOString().split("T")[0],
      predicted: parseFloat(base.toFixed(2)),
      upper: parseFloat((base + 0.5 + Math.random() * 0.8).toFixed(2)),
      lower: parseFloat(Math.max(0, base - 0.5 - Math.random() * 0.8).toFixed(2)),
      steps: generateForecastSteps(days - i, base),
    });
  }
  return data;
}

export function getFutureWastageForecastEnhanced(days: 7 | 14 | 30): ForecastDataPoint[] {
  const data: ForecastDataPoint[] = [];
  const now = new Date();
  for (let i = 1; i <= days; i++) {
    const date = new Date(now);
    date.setDate(date.getDate() + i);
    const base = 2.5 + Math.random() * 3;
    data.push({
      date: date.toISOString().split("T")[0],
      predicted: parseFloat(base.toFixed(2)),
      upper: parseFloat((base + 0.6 + Math.random() * 1).toFixed(2)),
      lower: parseFloat(Math.max(0, base - 0.6 - Math.random() * 1).toFixed(2)),
      steps: generateForecastSteps(i, base),
    });
  }
  return data;
}
