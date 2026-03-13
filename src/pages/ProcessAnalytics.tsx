
// import { useState, useMemo } from "react";
// import { DashboardLayout } from "@/components/layout";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import {
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   ResponsiveContainer,
//   PieChart,
//   Pie,
//   Cell,
//   Legend,
// } from "recharts";
// import {
//   getStageMetrics,
//   getOperatorPerformance,
//   getMachinePerformance,
//   getDeviationDistribution,
//   ANALYTICS_BATCH_IDS,
//   BATCH_PRODUCT_MAP,
// } from "@/data/mockData";
// import { ProcessStage } from "@/data/types";
// import { cn } from "@/lib/utils";

// const DONUT_COLORS = [
//   "#8b5cf6",
//   "#16a34a",
//   "#f59e0b",
//   "#ef4444",
// ];

// export default function ProcessAnalytics() {
//   const [selectedBatch, setSelectedBatch] = useState<string>("");
//   const [selectedProduct, setSelectedProduct] = useState<string>("");
//   const [selectedStage, setSelectedStage] = useState<ProcessStage>("Granulation");

//   const hasSelection = selectedBatch !== "" || selectedProduct !== "";

//   // Products available only after a batch is selected
//   const availableProducts = useMemo(
//     () => (selectedBatch ? BATCH_PRODUCT_MAP[selectedBatch] || [] : []),
//     [selectedBatch]
//   );

//   const stageMetrics = useMemo(
//     () => getStageMetrics(selectedBatch || undefined, selectedProduct || undefined),
//     [selectedBatch, selectedProduct]
//   );

//   const operatorPerformance = useMemo(
//     () =>
//       getOperatorPerformance(
//         selectedStage,
//         selectedBatch || undefined,
//         selectedProduct || undefined
//       ),
//     [selectedStage, selectedBatch, selectedProduct]
//   );

//   const machinePerformance = useMemo(
//     () => getMachinePerformance(selectedStage),
//     [selectedStage]
//   );

//   const deviationData = useMemo(
//     () => getDeviationDistribution(selectedStage),
//     [selectedStage]
//   );

//   return (
//     <DashboardLayout>
//       <div className="space-y-6 overflow-hidden">
//         {/* Header with filters */}
//         <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
//           <div>
//             <h1 className="text-2xl font-bold tracking-tight text-foreground">
//               Process Analytics
//             </h1>
//             <p className="text-sm text-muted-foreground">
//               Detailed performance metrics by stage, operator, and equipment
//             </p>
//           </div>
//           <div className="flex flex-wrap items-center gap-3">
//             {/* Batch ID dropdown */}
//             <Select
//               value={selectedBatch}
//               onValueChange={(v) => {
//                 setSelectedBatch(v);
//                 setSelectedProduct("");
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

//             {/* Product dropdown — only after batch is selected */}
//             {selectedBatch && availableProducts.length > 0 && (
//               <Select
//                 value={selectedProduct}
//                 onValueChange={(v) => setSelectedProduct(v)}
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
//                   setSelectedBatch("");
//                   setSelectedProduct("");
//                 }}
//                 className="text-muted-foreground"
//               >
//                 Clear
//               </Button>
//             )}
//           </div>
//         </div>

//         {/* Stage Overview Cards */}
//         <div className="overflow-x-auto p-2 w-[950px] ">
//           <div className="flex gap-4" style={{ minWidth: "max-content" }}>
//             {stageMetrics.map((stage) => (
//               <Card
//                 key={stage.stage}
//                 className={cn(
//                   "min-w-[240px] cursor-pointer transition-all hover:shadow-md",
//                   selectedStage === stage.stage && "ring-2 ring-primary"
//                 )}
//                 onClick={() => setSelectedStage(stage.stage)}
//               >
//                 <CardHeader className="pb-2">
//                   <CardTitle className="text-base">{stage.stage}</CardTitle>
//                 </CardHeader>
//                 <CardContent>
//                   <div className="grid grid-cols-2 gap-y-3">
//                     <div>
//                       <p className="text-2xl font-bold text-foreground">
//                         {stage.totalBatches}
//                       </p>
//                       <p className="text-xs text-muted-foreground">Total Batches</p>
//                     </div>
//                     <div>
//                       <p
//                         className={cn(
//                           "text-2xl font-bold",
//                           stage.averageYield >= 98
//                             ? "text-status-success"
//                             : "text-status-warning"
//                         )}
//                       >
//                         {stage.averageYield}%
//                       </p>
//                       <p className="text-xs text-muted-foreground">Avg Yield</p>
//                     </div>
//                     <div>
//                       <p
//                         className={cn(
//                           "text-lg font-semibold",
//                           stage.qualityGoodRate >= 50
//                             ? "text-status-success"
//                             : "text-status-warning"
//                         )}
//                       >
//                         {stage.qualityGoodRate}%
//                       </p>
//                       <p className="text-xs text-muted-foreground">Quality Rate</p>
//                     </div>
//                     <div>
//                       <p
//                         className={cn(
//                           "text-lg font-semibold",
//                           stage.deviationCount > 30
//                             ? "text-status-critical"
//                             : "text-status-warning"
//                         )}
//                       >
//                         {stage.deviationCount}
//                       </p>
//                       <p className="text-xs text-muted-foreground">Deviations</p>
//                     </div>
//                   </div>
//                 </CardContent>
//               </Card>
//             ))}
//           </div>
//         </div>

//         {/* Detailed Analytics Tabs */}
//         <Tabs defaultValue="yield">
//           <TabsList>
//             <TabsTrigger value="yield">Yield Distribution</TabsTrigger>
//             <TabsTrigger value="operator">Operator Performance</TabsTrigger>
//             <TabsTrigger value="equipment">Equipment Performance</TabsTrigger>
//           </TabsList>

//           <TabsContent value="yield">
//             <Card>
//               <CardHeader>
//                 <CardTitle className="text-base">
//                   Yield Distribution - {selectedStage}
//                 </CardTitle>
//               </CardHeader>
//               <CardContent>
//                 <div className="h-[400px]">
//                   <ResponsiveContainer width="100%" height="100%">
//                     <PieChart>
//                       <Pie
//                         data={deviationData}
//                         cx="50%"
//                         cy="50%"
//                         innerRadius={90}
//                         outerRadius={150}
//                         paddingAngle={3}
//                         dataKey="value"
//                         label={({ name, percent }) =>
//                           `${name} (${(percent * 100).toFixed(0)}%)`
//                         }
//                         labelLine={{ stroke: "#999", strokeWidth: 1 }}
//                       >
//                         {deviationData.map((_entry, index) => (
//                           <Cell
//                             key={`cell-${index}`}
//                             fill={DONUT_COLORS[index % DONUT_COLORS.length]}
//                           />
//                         ))}
//                       </Pie>
//                       <Tooltip
//                         formatter={(value: number, name: string) => [value, name]}
//                         contentStyle={{
//                           borderRadius: "8px",
//                           border: "1px solid hsl(var(--border))",
//                         }}
//                       />
//                       <Legend
//                         formatter={(value, entry) => (
//                           <span style={{ color: entry.color }}>{value}</span>
//                         )}
//                       />
//                     </PieChart>
//                   </ResponsiveContainer>
//                 </div>
//               </CardContent>
//             </Card>
//           </TabsContent>

//           <TabsContent value="operator">
//             <Card>
//               <CardHeader>
//                 <CardTitle className="text-base">
//                   Operator Yield Rankings - {selectedStage}
//                 </CardTitle>
//               </CardHeader>
//               <CardContent>
//                 <div className="h-[350px]">
//                   <ResponsiveContainer width="100%" height="100%">
//                     <BarChart data={operatorPerformance} layout="vertical">
//                       <CartesianGrid
//                         strokeDasharray="3 3"
//                         stroke="hsl(var(--border))"
//                       />
//                       <XAxis
//                         type="number"
//                         domain={[95, 100]}
//                         tickFormatter={(v) => `${v}%`}
//                       />
//                       <YAxis dataKey="operator" type="category" width={60} />
//                       <Tooltip
//                         formatter={(value: number) => [`${value}%`, "Avg Yield"]}
//                       />
//                       <Bar
//                         dataKey="averageYield"
//                         fill="hsl(var(--primary))"
//                         radius={[0, 4, 4, 0]}
//                       />
//                     </BarChart>
//                   </ResponsiveContainer>
//                 </div>
//               </CardContent>
//             </Card>
//           </TabsContent>

//           <TabsContent value="equipment">
//             <Card>
//               <CardHeader>
//                 <CardTitle className="text-base">
//                   Equipment Performance - {selectedStage}
//                 </CardTitle>
//               </CardHeader>
//               <CardContent>
//                 <div className="h-[350px]">
//                   <ResponsiveContainer width="100%" height="100%">
//                     <BarChart
//                       data={machinePerformance.filter((m) => m.totalBatches > 0)}
//                     >
//                       <CartesianGrid
//                         strokeDasharray="3 3"
//                         stroke="hsl(var(--border))"
//                       />
//                       <XAxis dataKey="equipmentId" />
//                       <YAxis tickFormatter={(v) => `${v}%`} />
//                       <Tooltip />
//                       <Bar
//                         dataKey="averageYield"
//                         fill="hsl(var(--primary))"
//                         name="Avg Yield"
//                         radius={[4, 4, 0, 0]}
//                       />
//                       <Bar
//                         dataKey="qualityRate"
//                         fill="hsl(var(--chart-2))"
//                         name="Quality Rate"
//                         radius={[4, 4, 0, 0]}
//                       />
//                     </BarChart>
//                   </ResponsiveContainer>
//                 </div>
//               </CardContent>
//             </Card>
//           </TabsContent>
//         </Tabs>
//       </div>
//     </DashboardLayout>
//   );
// }


import { useState, useMemo } from "react";
import { DashboardLayout } from "@/components/layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import {
  getStageMetrics,
  getOperatorPerformance,
  getMachinePerformance,
  getDeviationDistribution,
  ALL_PRODUCT_NAMES,
  PRODUCT_BATCH_MAP,
} from "@/data/mockData";
import { ProcessStage } from "@/data/types";
import { cn } from "@/lib/utils";

const DONUT_COLORS = [
  "#8b5cf6",
  "#16a34a",
  "#f59e0b",
  "#ef4444",
];

export default function ProcessAnalytics() {
  const [selectedProduct, setSelectedProduct] = useState<string>("");
  const [selectedBatch, setSelectedBatch] = useState<string>("");
  const [selectedStage, setSelectedStage] = useState<ProcessStage>("Granulation");

  const hasSelection = selectedProduct !== "" || selectedBatch !== "";

  // Batch IDs available only after a product is selected
  const availableBatches = useMemo(
    () => (selectedProduct ? PRODUCT_BATCH_MAP[selectedProduct] || [] : []),
    [selectedProduct]
  );

  const stageMetrics = useMemo(
    () => getStageMetrics(selectedBatch || undefined, selectedProduct || undefined),
    [selectedBatch, selectedProduct]
  );

  const operatorPerformance = useMemo(
    () =>
      getOperatorPerformance(
        selectedStage,
        selectedBatch || undefined,
        selectedProduct || undefined
      ),
    [selectedStage, selectedBatch, selectedProduct]
  );

  const machinePerformance = useMemo(
    () => getMachinePerformance(selectedStage),
    [selectedStage]
  );

  const deviationData = useMemo(
    () => getDeviationDistribution(selectedStage),
    [selectedStage]
  );

  return (
    <DashboardLayout>
      <div className="space-y-6 overflow-hidden">
        {/* Header with filters */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground">
              Process Analytics
            </h1>
            <p className="text-sm text-muted-foreground">
              Detailed performance metrics by stage, operator, and equipment
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {/* Product dropdown — shown first */}
            <Select
              value={selectedProduct}
              onValueChange={(v) => {
                setSelectedProduct(v);
                setSelectedBatch("");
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
                onValueChange={(v) => setSelectedBatch(v)}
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
                  setSelectedProduct("");
                  setSelectedBatch("");
                }}
                className="text-muted-foreground"
              >
                Clear
              </Button>
            )}
          </div>
        </div>

        {/* Stage Overview Cards */}
        <div className="overflow-x-auto p-2 w-[950px]  ">
          <div className="flex gap-4" style={{ minWidth: "max-content" }}>
            {stageMetrics.map((stage) => (
              <Card
                key={stage.stage}
                className={cn(
                  "min-w-[240px] cursor-pointer transition-all hover:shadow-md",
                  selectedStage === stage.stage && "ring-2 ring-primary"
                )}
                onClick={() => setSelectedStage(stage.stage)}
              >
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">{stage.stage}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-y-3">
                    <div>
                      <p className="text-2xl font-bold text-foreground">
                        {stage.totalBatches}
                      </p>
                      <p className="text-xs text-muted-foreground">Total Batches</p>
                    </div>
                    <div>
                      <p
                        className={cn(
                          "text-2xl font-bold",
                          stage.averageYield >= 98
                            ? "text-status-success"
                            : "text-status-warning"
                        )}
                      >
                        {stage.averageYield}%
                      </p>
                      <p className="text-xs text-muted-foreground">Avg Yield</p>
                    </div>
                    <div>
                      <p
                        className={cn(
                          "text-lg font-semibold",
                          stage.qualityGoodRate >= 50
                            ? "text-status-success"
                            : "text-status-warning"
                        )}
                      >
                        {stage.qualityGoodRate}%
                      </p>
                      <p className="text-xs text-muted-foreground">Quality Rate</p>
                    </div>
                    <div>
                      <p
                        className={cn(
                          "text-lg font-semibold",
                          stage.deviationCount > 30
                            ? "text-status-critical"
                            : "text-status-warning"
                        )}
                      >
                        {stage.deviationCount}
                      </p>
                      <p className="text-xs text-muted-foreground">Deviations</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Detailed Analytics Tabs */}
        <Tabs defaultValue="yield">
          <TabsList>
            <TabsTrigger value="yield">Yield Distribution</TabsTrigger>
            <TabsTrigger value="operator">Operator Performance</TabsTrigger>
            <TabsTrigger value="equipment">Equipment Performance</TabsTrigger>
          </TabsList>

          <TabsContent value="yield">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">
                  Yield Distribution - {selectedStage}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[450px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={deviationData}
                        cx="50%"
                        cy="50%"
                        innerRadius={90}
                        outerRadius={150}
                        paddingAngle={3}
                        dataKey="value"
                        label={({ name, percent }) =>
                          `${name} (${(percent * 100).toFixed(0)}%)`
                        }
                        labelLine={{ stroke: "#999", strokeWidth: 1 }}
                      >
                        {deviationData.map((_entry, index) => (
                          <Cell
                            key={`cell-${index}`}
                            fill={DONUT_COLORS[index % DONUT_COLORS.length]}
                          />
                        ))}
                      </Pie>
                      <Tooltip
                        formatter={(value: number, name: string) => [value, name]}
                        contentStyle={{
                          borderRadius: "8px",
                          border: "1px solid hsl(var(--border))",
                        }}
                      />
                      <Legend
                        formatter={(value, entry) => (
                          <span style={{ color: entry.color }}>{value}</span>
                        )}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="operator">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">
                  Operator Yield Rankings - {selectedStage}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[350px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={operatorPerformance} layout="vertical">
                      <CartesianGrid
                        strokeDasharray="3 3"
                        stroke="hsl(var(--border))"
                      />
                      <XAxis
                        type="number"
                        domain={[95, 100]}
                        tickFormatter={(v) => `${v}%`}
                      />
                      <YAxis dataKey="operator" type="category" width={60} />
                      <Tooltip
                        formatter={(value: number) => [`${value}%`, "Avg Yield"]}
                      />
                      <Bar
                        dataKey="averageYield"
                        fill="hsl(var(--primary))"
                        radius={[0, 4, 4, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="equipment">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">
                  Equipment Performance - {selectedStage}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[350px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={machinePerformance.filter((m) => m.totalBatches > 0)}
                    >
                      <CartesianGrid
                        strokeDasharray="3 3"
                        stroke="hsl(var(--border))"
                      />
                      <XAxis dataKey="equipmentId" />
                      <YAxis tickFormatter={(v) => `${v}%`} />
                      <Tooltip />
                      <Bar
                        dataKey="averageYield"
                        fill="hsl(var(--primary))"
                        name="Avg Yield"
                        radius={[4, 4, 0, 0]}
                      />
                      <Bar
                        dataKey="qualityRate"
                        fill="hsl(var(--chart-2))"
                        name="Quality Rate"
                        radius={[4, 4, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}
