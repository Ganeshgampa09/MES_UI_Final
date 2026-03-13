
// import { useState } from "react";
// import { DashboardLayout } from "@/components/layout";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Badge } from "@/components/ui/badge";
// import { Button } from "@/components/ui/button";
// import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import {
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   ResponsiveContainer,
//   Area,
//   AreaChart,
// } from "recharts";
// import {
//   getMaterialShortageRisk,
//   FORECAST_BATCH_IDS,
//   FORECAST_BATCH_PRODUCTS,
//   getWastageForecastEnhanced,
//   getFutureWastageForecastEnhanced,
// } from "@/data/mockData";
// import type { ForecastDataPoint } from "@/data/mockData";
// import {
//   TrendingUp,
//   TrendingDown,
//   AlertTriangle,
//   Package,
//   BarChart3,
// } from "lucide-react";

// export default function Forecasting() {
//   const shortageRisks = getMaterialShortageRisk();
//   const [forecastDays, setForecastDays] = useState<7 | 14 | 30>(14);
//   const [forecastType, setForecastType] = useState<"past" | "future">("past");
//   const [selectedBatch, setSelectedBatch] = useState<string>("");
//   const [selectedProduct, setSelectedProduct] = useState<string>("");

//   const forecastData: ForecastDataPoint[] =
//     forecastType === "past"
//       ? getWastageForecastEnhanced(forecastDays)
//       : getFutureWastageForecastEnhanced(forecastDays);

//   const highRiskProducts = shortageRisks.filter((p) => p.riskLevel === "high");

//   const hasSelection = selectedBatch !== "";

//   // Products for the selected batch
//   const batchProducts = selectedBatch
//     ? FORECAST_BATCH_PRODUCTS[selectedBatch] || []
//     : [];

//   const CustomTooltip = ({ active, payload, label }: any) => {
//     if (!active || !payload?.length) return null;

//     const point = forecastData.find((d) => d.date === label);
//     if (!point) return null;

//     return (
//       <div className="rounded-lg border bg-popover p-3 text-popover-foreground shadow-md">
//         <p className="text-sm font-medium">
//           {new Date(label).toLocaleDateString("en-US", {
//             weekday: "short",
//             month: "short",
//             day: "numeric",
//           })}
//         </p>
//         {point.steps.map((step, i) => (
//           <div key={i} className="mt-1">
//             <p className="text-xs text-muted-foreground">
//               <span className="font-semibold text-primary">
//                 {step.key} → {step.name}
//               </span>
//             </p>
//             <p className="text-sm font-medium">
//               Wastage: {step.wastage}%
//             </p>
//           </div>
//         ))}
//       </div>
//     );
//   };

//   return (
//     <DashboardLayout>
//       <div className="space-y-6">
//         <div>
//           <h1 className="text-2xl font-bold tracking-tight text-foreground">
//             Forecasting & Predictions
//           </h1>
//           <p className="text-sm text-muted-foreground">
//             AI-powered wastage predictions and material shortage risk assessment
//           </p>
//         </div>

//         {/* Wastage Forecast */}
//         <Card>
//           <CardHeader className="space-y-4">
//             <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
//               <CardTitle className="text-lg">
//                 Wastage Forecast & Predictions
//               </CardTitle>
//               <div className="flex flex-wrap items-center gap-3">
//                 {/* Batch ID Dropdown */}
//                 <Select
//                   value={selectedBatch}
//                   onValueChange={(v) => {
//                     setSelectedBatch(v);
//                     setSelectedProduct(""); // reset product on batch change
//                   }}
//                 >
//                   <SelectTrigger className="w-[150px]">
//                     <SelectValue placeholder="Batch ID" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     {FORECAST_BATCH_IDS.map((id) => (
//                       <SelectItem key={id} value={id}>
//                         Batch {id}
//                       </SelectItem>
//                     ))}
//                   </SelectContent>
//                 </Select>

//                 {/* Product Name Dropdown - only visible after batch selected */}
//                 {selectedBatch && (
//                   <Select
//                     value={selectedProduct}
//                     onValueChange={setSelectedProduct}
//                   >
//                     <SelectTrigger className="w-[180px]">
//                       <SelectValue placeholder="Product Name" />
//                     </SelectTrigger>
//                     <SelectContent>
//                       {batchProducts.map((name) => (
//                         <SelectItem key={name} value={name}>
//                           {name}
//                         </SelectItem>
//                       ))}
//                     </SelectContent>
//                   </Select>
//                 )}

//                 {/* Clear filters */}
//                 {hasSelection && (
//                   <Button
//                     variant="ghost"
//                     size="sm"
//                     onClick={() => {
//                       setSelectedBatch("");
//                       setSelectedProduct("");
//                     }}
//                     className="text-muted-foreground"
//                   >
//                     Clear
//                   </Button>
//                 )}
//               </div>
//             </div>

//             {hasSelection && (
//               <Tabs
//                 value={forecastType}
//                 onValueChange={(v) =>
//                   setForecastType(v as "past" | "future")
//                 }
//                 className="w-full"
//               >
//                 <TabsList>
//                   <TabsTrigger value="past">
//                     <TrendingDown className="mr-1.5 h-3.5 w-3.5" />
//                     Historical Data
//                   </TabsTrigger>
//                   <TabsTrigger value="future">
//                     <TrendingUp className="mr-1.5 h-3.5 w-3.5" />
//                     Future Predictions
//                   </TabsTrigger>
//                 </TabsList>
//               </Tabs>
//             )}
//           </CardHeader>

//           <CardContent>
//             {!hasSelection ? (
//               <div className="flex flex-col items-center justify-center py-16 text-center">
//                 <div className="mb-4 rounded-full bg-muted p-4">
//                   <BarChart3 className="h-8 w-8 text-muted-foreground" />
//                 </div>
//                 <p className="text-lg font-medium text-foreground">
//                   Select a Batch ID to view forecasting data
//                 </p>
//                 <p className="mt-1 text-sm text-muted-foreground">
//                   Use the dropdown above to select a batch, then choose a product
//                 </p>
//               </div>
//             ) : (
//               <>
//                 <div className="mb-3 flex items-center justify-between">
//                   <p className="text-sm text-muted-foreground">
//                     {forecastType === "past" ? "Past" : "Next"}{" "}
//                     {forecastDays} days wastage analysis
//                     <Badge variant="secondary" className="ml-2">
//                       Batch {selectedBatch}
//                     </Badge>
//                     {selectedProduct && (
//                       <Badge variant="secondary" className="ml-2">
//                         {selectedProduct}
//                       </Badge>
//                     )}
//                   </p>
//                   <div className="flex items-center gap-1">
//                     {([7, 14, 30] as const).map((days) => (
//                       <Button
//                         key={days}
//                         variant={forecastDays === days ? "default" : "outline"}
//                         size="sm"
//                         onClick={() => setForecastDays(days)}
//                         className="min-w-[70px]"
//                       >
//                         {days}d
//                       </Button>
//                     ))}
//                   </div>
//                 </div>

//                 <div className="h-[350px] w-full">
//                   <ResponsiveContainer width="100%" height="100%">
//                     <AreaChart data={forecastData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
//                       <defs>
//                         <linearGradient id="colorPredicted" x1="0" y1="0" x2="0" y2="1">
//                           <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.4} />
//                           <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0.05} />
//                         </linearGradient>
//                         <linearGradient id="colorConfidence" x1="0" y1="0" x2="0" y2="1">
//                           <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.15} />
//                           <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0.02} />
//                         </linearGradient>
//                       </defs>
//                       <CartesianGrid
//                         strokeDasharray="3 3"
//                         stroke="hsl(var(--border))"
//                         strokeOpacity={0.5}
//                         vertical={false}
//                       />
//                       <XAxis
//                         dataKey="date"
//                         tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }}
//                         tickLine={false}
//                         axisLine={{ stroke: "hsl(var(--border))", strokeOpacity: 0.5 }}
//                         tickFormatter={(value) =>
//                           new Date(value).toLocaleDateString("en-US", {
//                             month: "short",
//                             day: "numeric",
//                           })
//                         }
//                       />
//                       <YAxis
//                         tickFormatter={(v) => `${v}%`}
//                         tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }}
//                         tickLine={false}
//                         axisLine={false}
//                       />
//                       <Tooltip content={<CustomTooltip />} />
//                       <Area
//                         type="natural"
//                         dataKey="upper"
//                         stroke="transparent"
//                         fill="url(#colorConfidence)"
//                         fillOpacity={1}
//                       />
//                       <Area
//                         type="natural"
//                         dataKey="predicted"
//                         stroke="hsl(var(--primary))"
//                         fill="url(#colorPredicted)"
//                         fillOpacity={1}
//                         strokeWidth={2.5}
//                         dot={false}
//                         activeDot={{ r: 5, strokeWidth: 2, stroke: "hsl(var(--background))", fill: "hsl(var(--primary))" }}
//                       />
//                       <Area
//                         type="natural"
//                         dataKey="lower"
//                         stroke="transparent"
//                         fill="hsl(var(--background))"
//                         fillOpacity={0.85}
//                       />
//                     </AreaChart>
//                   </ResponsiveContainer>
//                 </div>

//                 <div className="mt-4 flex items-center justify-center gap-6 text-xs text-muted-foreground">
//                   <div className="flex items-center gap-2">
//                     <div className="h-0.5 w-4 rounded bg-primary" />
//                     Predicted Wastage
//                   </div>
//                   <div className="flex items-center gap-2">
//                     <div className="h-3 w-4 rounded bg-primary/10" />
//                     Confidence Interval
//                   </div>
//                 </div>
//               </>
//             )}
//           </CardContent>
//         </Card>

//         {/* Material Shortage Risk */}
//         <Card>
//           <CardHeader>
//             <CardTitle className="flex items-center gap-2 text-lg">
//               <Package className="h-5 w-5" />
//               Material Shortage Risk Assessment
//             </CardTitle>
//           </CardHeader>
//           <CardContent>
//             {highRiskProducts.length > 0 && (
//               <div className="mb-4 rounded-lg border border-destructive/30 bg-destructive/5 p-3">
//                 <div className="flex items-center gap-2">
//                   <AlertTriangle className="h-4 w-4 text-destructive" />
//                   <span className="text-sm font-medium text-destructive">
//                     {highRiskProducts.length} product(s) at high risk of shortage
//                   </span>
//                 </div>
//               </div>
//             )}

//             <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
//               {shortageRisks.map((product) => (
//                 <div
//                   key={product.product}
//                   className="rounded-lg border p-4 transition-colors hover:bg-muted/50"
//                 >
//                   <div className="mb-3 flex items-center justify-between">
//                     <h4 className="text-sm font-medium text-foreground">
//                       {product.product}
//                     </h4>
//                     <Badge
//                       variant={
//                         product.riskLevel === "high"
//                           ? "destructive"
//                           : product.riskLevel === "medium"
//                           ? "secondary"
//                           : "outline"
//                       }
//                     >
//                       {product.riskLevel}
//                     </Badge>
//                   </div>

//                   <div className="space-y-2 text-xs">
//                     <div className="flex justify-between">
//                       <span className="text-muted-foreground">Current Stock</span>
//                       <span className="text-foreground">{product.currentStock} units</span>
//                     </div>
//                     <div className="flex justify-between">
//                       <span className="text-muted-foreground">Projected Demand</span>
//                       <span className="text-foreground">{product.projectedDemand} units</span>
//                     </div>
//                     {product.daysUntilShortage && (
//                       <div className="flex justify-between">
//                         <span className="text-muted-foreground">Days Until Shortage</span>
//                         <span className="font-medium text-destructive">
//                           {product.daysUntilShortage} days
//                         </span>
//                       </div>
//                     )}
//                     <div className="flex justify-between">
//                       <span className="text-muted-foreground">Recommended Buffer</span>
//                       <span className="font-medium text-primary">
//                         +{product.recommendedBuffer} units
//                       </span>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </CardContent>
//         </Card>
//       </div>
//     </DashboardLayout>
//   );
// }



import { useState } from "react";
import { DashboardLayout } from "@/components/layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from "recharts";
import {
  getMaterialShortageRisk,
  ALL_PRODUCT_NAMES,
  PRODUCT_BATCH_MAP,
  getWastageForecastEnhanced,
  getFutureWastageForecastEnhanced,
} from "@/data/mockData";
import type { ForecastDataPoint } from "@/data/mockData";
import {
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  Package,
  BarChart3,
} from "lucide-react";

export default function Forecasting() {
  const shortageRisks = getMaterialShortageRisk();
  const [forecastDays, setForecastDays] = useState<7 | 14 | 30>(14);
  const [forecastType, setForecastType] = useState<"past" | "future">("past");
  const [selectedProduct, setSelectedProduct] = useState<string>("");
  const [selectedBatch, setSelectedBatch] = useState<string>("");

  const forecastData: ForecastDataPoint[] =
    forecastType === "past"
      ? getWastageForecastEnhanced(forecastDays)
      : getFutureWastageForecastEnhanced(forecastDays);

  const highRiskProducts = shortageRisks.filter((p) => p.riskLevel === "high");

  const hasSelection = selectedProduct !== "";

  // Batch IDs for the selected product
  const productBatches = selectedProduct
    ? PRODUCT_BATCH_MAP[selectedProduct] || []
    : [];

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;

    const point = forecastData.find((d) => d.date === label);
    if (!point) return null;

    return (
      <div className="rounded-lg border bg-popover p-3 text-popover-foreground shadow-md">
        <p className="text-sm font-medium">
          {new Date(label).toLocaleDateString("en-US", {
            weekday: "short",
            month: "short",
            day: "numeric",
          })}
        </p>
        {point.steps.map((step, i) => (
          <div key={i} className="mt-1">
            <p className="text-xs text-muted-foreground">
              <span className="font-semibold text-primary">
                {step.key} → {step.name}
              </span>
            </p>
            <p className="text-sm font-medium">
              Wastage: {step.wastage}%
            </p>
          </div>
        ))}
      </div>
    );
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Forecasting & Predictions
          </h1>
          <p className="text-sm text-muted-foreground">
            AI-powered wastage predictions and material shortage risk assessment
          </p>
        </div>

        {/* Wastage Forecast */}
        <Card>
          <CardHeader className="space-y-4">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <CardTitle className="text-lg">
                Wastage Forecast & Predictions
              </CardTitle>
              <div className="flex flex-wrap items-center gap-3">
                {/* Product Name Dropdown — shown first */}
                <Select
                  value={selectedProduct}
                  onValueChange={(v) => {
                    setSelectedProduct(v);
                    setSelectedBatch(""); // reset batch on product change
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

                {/* Batch ID Dropdown — only visible after product selected */}
                {selectedProduct && productBatches.length > 0 && (
                  <Select
                    value={selectedBatch}
                    onValueChange={setSelectedBatch}
                  >
                    <SelectTrigger className="w-[150px]">
                      <SelectValue placeholder="Batch ID" />
                    </SelectTrigger>
                    <SelectContent>
                      {productBatches.map((id) => (
                        <SelectItem key={id} value={id}>
                          Batch {id}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}

                {/* Clear filters */}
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

            {hasSelection && (
              <Tabs
                value={forecastType}
                onValueChange={(v) =>
                  setForecastType(v as "past" | "future")
                }
                className="w-full"
              >
                <TabsList>
                  <TabsTrigger value="past">
                    <TrendingDown className="mr-1.5 h-3.5 w-3.5" />
                    Historical Data
                  </TabsTrigger>
                  <TabsTrigger value="future">
                    <TrendingUp className="mr-1.5 h-3.5 w-3.5" />
                    Future Predictions
                  </TabsTrigger>
                </TabsList>
              </Tabs>
            )}
          </CardHeader>

          <CardContent>
            {!hasSelection ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <div className="mb-4 rounded-full bg-muted p-4">
                  <BarChart3 className="h-8 w-8 text-muted-foreground" />
                </div>
                <p className="text-lg font-medium text-foreground">
                  Select a Product to view forecasting data
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Use the dropdown above to select a product, then choose a batch
                </p>
              </div>
            ) : (
              <>
                <div className="mb-3 flex items-center justify-between">
                  <p className="text-sm text-muted-foreground">
                    {forecastType === "past" ? "Past" : "Next"}{" "}
                    {forecastDays} days wastage analysis
                    <Badge variant="secondary" className="ml-2">
                      {selectedProduct}
                    </Badge>
                    {selectedBatch && (
                      <Badge variant="secondary" className="ml-2">
                        Batch {selectedBatch}
                      </Badge>
                    )}
                  </p>
                  <div className="flex items-center gap-1">
                    {([7, 14, 30] as const).map((days) => (
                      <Button
                        key={days}
                        variant={forecastDays === days ? "default" : "outline"}
                        size="sm"
                        onClick={() => setForecastDays(days)}
                        className="min-w-[70px]"
                      >
                        {days}d
                      </Button>
                    ))}
                  </div>
                </div>

                <div className="h-[350px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={forecastData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                      <defs>
                        <linearGradient id="colorPredicted" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.4} />
                          <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0.05} />
                        </linearGradient>
                        <linearGradient id="colorConfidence" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.15} />
                          <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0.02} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid
                        strokeDasharray="3 3"
                        stroke="hsl(var(--border))"
                        strokeOpacity={0.5}
                        vertical={false}
                      />
                      <XAxis
                        dataKey="date"
                        tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }}
                        tickLine={false}
                        axisLine={{ stroke: "hsl(var(--border))", strokeOpacity: 0.5 }}
                        tickFormatter={(value) =>
                          new Date(value).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                          })
                        }
                      />
                      <YAxis
                        tickFormatter={(v) => `${v}%`}
                        tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }}
                        tickLine={false}
                        axisLine={false}
                      />
                      <Tooltip content={<CustomTooltip />} />
                      <Area
                        type="natural"
                        dataKey="upper"
                        stroke="transparent"
                        fill="url(#colorConfidence)"
                        fillOpacity={1}
                      />
                      <Area
                        type="natural"
                        dataKey="predicted"
                        stroke="hsl(var(--primary))"
                        fill="url(#colorPredicted)"
                        fillOpacity={1}
                        strokeWidth={2.5}
                        dot={false}
                        activeDot={{ r: 5, strokeWidth: 2, stroke: "hsl(var(--background))", fill: "hsl(var(--primary))" }}
                      />
                      <Area
                        type="natural"
                        dataKey="lower"
                        stroke="transparent"
                        fill="hsl(var(--background))"
                        fillOpacity={0.85}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>

                <div className="mt-4 flex items-center justify-center gap-6 text-xs text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <div className="h-0.5 w-4 rounded bg-primary" />
                    Predicted Wastage
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-4 rounded bg-primary/10" />
                    Confidence Interval
                  </div>
                </div>
              </>
            )}
          </CardContent>
        </Card>

        {/* Material Shortage Risk */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Package className="h-5 w-5" />
              Material Shortage Risk Assessment
            </CardTitle>
          </CardHeader>
          <CardContent>
            {highRiskProducts.length > 0 && (
              <div className="mb-4 rounded-lg border border-destructive/30 bg-destructive/5 p-3">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-destructive" />
                  <span className="text-sm font-medium text-destructive">
                    {highRiskProducts.length} product(s) at high risk of shortage
                  </span>
                </div>
              </div>
            )}

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {shortageRisks.map((product) => (
                <div
                  key={product.product}
                  className="rounded-lg border p-4 transition-colors hover:bg-muted/50"
                >
                  <div className="mb-3 flex items-center justify-between">
                    <h4 className="text-sm font-medium text-foreground">
                      {product.product}
                    </h4>
                    <Badge
                      variant={
                        product.riskLevel === "high"
                          ? "destructive"
                          : product.riskLevel === "medium"
                          ? "secondary"
                          : "outline"
                      }
                    >
                      {product.riskLevel}
                    </Badge>
                  </div>

                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Current Stock</span>
                      <span className="text-foreground">{product.currentStock} units</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Projected Demand</span>
                      <span className="text-foreground">{product.projectedDemand} units</span>
                    </div>
                    {product.daysUntilShortage && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Days Until Shortage</span>
                        <span className="font-medium text-destructive">
                          {product.daysUntilShortage} days
                        </span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Recommended Buffer</span>
                      <span className="font-medium text-primary">
                        +{product.recommendedBuffer} units
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
