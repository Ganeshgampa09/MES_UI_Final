
// import { useState } from "react";
// import { DashboardLayout } from "@/components/layout";
// import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
// import { Badge } from "@/components/ui/badge";
// import { Button } from "@/components/ui/button";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import {
//   getRecommendations,
//   RECOMMENDATION_BATCHES,
//   RECOMMENDATION_BATCH_PRODUCTS,
// } from "@/data/mockData";
// import {
//   Wrench,
//   Thermometer,
//   AlertTriangle,
//   Lightbulb,
//   ArrowRight,
//   CheckCircle,
// } from "lucide-react";
// import { cn } from "@/lib/utils";

// const typeConfig = {
//   corrective: {
//     icon: AlertTriangle,
//     bgClass: "bg-status-critical/10",
//     textClass: "text-status-critical",
//   },
//   optimization: {
//     icon: Lightbulb,
//     bgClass: "bg-status-info/10",
//     textClass: "text-status-info",
//   },
//   maintenance: {
//     icon: Wrench,
//     bgClass: "bg-status-warning/10",
//     textClass: "text-status-warning",
//   },
//   environmental: {
//     icon: Thermometer,
//     bgClass: "bg-status-success/10",
//     textClass: "text-status-success",
//   },
// };

// const priorityConfig = {
//   high: "bg-status-critical text-status-critical-foreground",
//   medium: "bg-status-warning text-status-warning-foreground",
//   low: "bg-muted text-muted-foreground",
// };

// export default function Recommendations() {
//   const [selectedBatch, setSelectedBatch] = useState<string>("");
//   const [selectedProduct, setSelectedProduct] = useState<string>("");

//   // Products for selected batch (3 per batch, matches BATCH_PRODUCT_MAPPING)
//   const batchProducts = selectedBatch
//     ? RECOMMENDATION_BATCH_PRODUCTS[selectedBatch] || []
//     : [];

//   const recommendations = getRecommendations(
//     selectedBatch || undefined,
//     selectedProduct || undefined
//   );

//   const highPriority = recommendations.filter((r) => r.priority === "high");
//   const otherRecommendations = recommendations.filter((r) => r.priority !== "high");
//   const hasSelection = selectedBatch !== "";

//   return (
//     <DashboardLayout>
//       <div className="space-y-6">
//         <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
//           <div>
//             <h1 className="text-2xl font-bold tracking-tight text-foreground">
//               AI Recommendations
//             </h1>
//             <p className="text-sm text-muted-foreground">
//               Prioritized corrective actions and optimization suggestions
//             </p>
//           </div>

//           <div className="flex flex-wrap items-center gap-3">
//             {/* Batch ID Dropdown */}
//             <Select
//               value={selectedBatch}
//               onValueChange={(v) => {
//                 setSelectedBatch(v);
//                 setSelectedProduct(""); // reset product when batch changes
//               }}
//             >
//               <SelectTrigger className="w-[150px]">
//                 <SelectValue placeholder="Batch ID" />
//               </SelectTrigger>
//               <SelectContent>
//                 {RECOMMENDATION_BATCHES.map((id) => (
//                   <SelectItem key={id} value={id}>
//                     Batch {id}
//                   </SelectItem>
//                 ))}
//               </SelectContent>
//             </Select>

//             {/* Product Dropdown — only shown after batch is selected */}
//             {selectedBatch && (
//               <Select
//                 value={selectedProduct}
//                 onValueChange={setSelectedProduct}
//               >
//                 <SelectTrigger className="w-[180px]">
//                   <SelectValue placeholder="Product Name" />
//                 </SelectTrigger>
//                 <SelectContent>
//                   {batchProducts.map((name) => (
//                     <SelectItem key={name} value={name}>
//                       {name}
//                     </SelectItem>
//                   ))}
//                 </SelectContent>
//               </Select>
//             )}

//             {/* Clear button */}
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

//         {/* High Priority Section */}
//         {highPriority.length > 0 && (
//           <div className="space-y-4">
//             <div className="flex items-center gap-2">
//               <AlertTriangle className="h-5 w-5 text-status-critical" />
//               <h2 className="text-lg font-semibold text-foreground">
//                 Requires Immediate Attention
//               </h2>
//             </div>

//             <div className="grid gap-4 md:grid-cols-2">
//               {highPriority.map((rec) => {
//                 const config = typeConfig[rec.type];
//                 const Icon = config.icon;

//                 return (
//                   <Card key={rec.id} className="border-status-critical/20">
//                     <CardHeader className="pb-3">
//                       <div className="flex items-start justify-between">
//                         <div className={cn("rounded-lg p-2", config.bgClass)}>
//                           <Icon className={cn("h-5 w-5", config.textClass)} />
//                         </div>
//                         <Badge className={priorityConfig[rec.priority]}>
//                           {rec.priority} priority
//                         </Badge>
//                       </div>
//                       <CardTitle className="text-base">{rec.title}</CardTitle>
//                       <CardDescription>{rec.description}</CardDescription>
//                     </CardHeader>
//                     <CardContent>
//                       <div className="space-y-3">
//                         <div className="flex items-center justify-between text-sm">
//                           <span className="text-muted-foreground">Batch</span>
//                           <Badge variant="outline">Batch {rec.batchId}</Badge>
//                         </div>
//                         <div className="flex items-center justify-between text-sm">
//                           <span className="text-muted-foreground">Product</span>
//                           <span className="font-medium text-foreground">{rec.product}</span>
//                         </div>
//                         <div className="flex items-center justify-between text-sm">
//                           <span className="text-muted-foreground">Affected Area</span>
//                           <Badge variant="secondary">{rec.affectedArea}</Badge>
//                         </div>
//                         <div className="flex items-center justify-between text-sm">
//                           <span className="text-muted-foreground">Estimated Impact</span>
//                           <span className="font-medium text-status-critical">
//                             {rec.estimatedImpact}
//                           </span>
//                         </div>
//                         <Button className="w-full bg-primary">
//                           Implement Action
//                           <ArrowRight className="ml-2 h-4 w-4" />
//                         </Button>
//                       </div>
//                     </CardContent>
//                   </Card>
//                 );
//               })}
//             </div>
//           </div>
//         )}

//         {/* Other Recommendations */}
//         <div className="space-y-4">
//           <h2 className="text-lg font-semibold text-foreground">Other Recommendations</h2>
//           {otherRecommendations.length === 0 ? (
//             <Card>
//               <CardContent className="flex flex-col items-center justify-center py-12">
//                 <CheckCircle className="h-8 w-8 text-status-success mb-3" />
//                 <p className="text-sm text-muted-foreground">
//                   No additional recommendations for the current selection
//                 </p>
//               </CardContent>
//             </Card>
//           ) : (
//             <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
//               {otherRecommendations.map((rec) => {
//                 const config = typeConfig[rec.type];
//                 const Icon = config.icon;

//                 return (
//                   <Card key={rec.id}>
//                     <CardHeader className="pb-3">
//                       <div className="flex items-start justify-between">
//                         <div className={cn("rounded-lg p-2", config.bgClass)}>
//                           <Icon className={cn("h-4 w-4", config.textClass)} />
//                         </div>
//                         <Badge className={priorityConfig[rec.priority]}>
//                           {rec.priority}
//                         </Badge>
//                       </div>
//                       <CardTitle className="text-sm">{rec.title}</CardTitle>
//                       <CardDescription className="text-xs">
//                         {rec.description}
//                       </CardDescription>
//                     </CardHeader>
//                     <CardContent>
//                       <div className="space-y-2 text-xs">
//                         <div className="flex justify-between">
//                           <span className="text-muted-foreground">Batch</span>
//                           <span className="font-medium text-foreground">{rec.batchId}</span>
//                         </div>
//                         <div className="flex justify-between">
//                           <span className="text-muted-foreground">Product</span>
//                           <span className="font-medium text-foreground">{rec.product}</span>
//                         </div>
//                         <div className="flex justify-between">
//                           <span className="text-muted-foreground">Area</span>
//                           <span className="text-foreground">{rec.affectedArea}</span>
//                         </div>
//                         <div className="flex justify-between">
//                           <span className="text-muted-foreground">Impact</span>
//                           <span className="text-foreground">{rec.estimatedImpact}</span>
//                         </div>
//                       </div>
//                       <Button variant="outline" size="sm" className="mt-3 w-full">
//                         View Details
//                       </Button>
//                     </CardContent>
//                   </Card>
//                 );
//               })}
//             </div>
//           )}
//         </div>
//       </div>
//     </DashboardLayout>
//   );
// }



import { useState } from "react";
import { DashboardLayout } from "@/components/layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  getRecommendations,
  ALL_PRODUCT_NAMES,
  PRODUCT_BATCH_MAP,
} from "@/data/mockData";
import {
  Wrench,
  Thermometer,
  AlertTriangle,
  Lightbulb,
  ArrowRight,
  CheckCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";

const typeConfig = {
  corrective: {
    icon: AlertTriangle,
    bgClass: "bg-status-critical/10",
    textClass: "text-status-critical",
  },
  optimization: {
    icon: Lightbulb,
    bgClass: "bg-status-info/10",
    textClass: "text-status-info",
  },
  maintenance: {
    icon: Wrench,
    bgClass: "bg-status-warning/10",
    textClass: "text-status-warning",
  },
  environmental: {
    icon: Thermometer,
    bgClass: "bg-status-success/10",
    textClass: "text-status-success",
  },
};

const priorityConfig = {
  high: "bg-status-critical text-status-critical-foreground",
  medium: "bg-status-warning text-status-warning-foreground",
  low: "bg-muted text-muted-foreground",
};

export default function Recommendations() {
  const [selectedProduct, setSelectedProduct] = useState<string>("");
  const [selectedBatch, setSelectedBatch] = useState<string>("");

  // Batch IDs for the selected product
  const productBatches = selectedProduct
    ? PRODUCT_BATCH_MAP[selectedProduct] || []
    : [];

  const recommendations = getRecommendations(
    selectedBatch || undefined,
    selectedProduct || undefined
  );

  const highPriority = recommendations.filter((r) => r.priority === "high");
  const otherRecommendations = recommendations.filter((r) => r.priority !== "high");
  const hasSelection = selectedProduct !== "" || selectedBatch !== "";

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground">
              AI Recommendations
            </h1>
            <p className="text-sm text-muted-foreground">
              Prioritized corrective actions and optimization suggestions
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {/* Product dropdown — shown first */}
            <Select
              value={selectedProduct}
              onValueChange={(v) => {
                setSelectedProduct(v === selectedProduct ? "" : v);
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
            {selectedProduct && productBatches.length > 0 && (
              <Select
                value={selectedBatch}
                onValueChange={(v) => setSelectedBatch(v === selectedBatch ? "" : v)}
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

        {/* High Priority Section */}
        {highPriority.length > 0 && (
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-status-critical" />
              <h2 className="text-lg font-semibold text-foreground">
                Requires Immediate Attention
              </h2>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {highPriority.map((rec) => {
                const config = typeConfig[rec.type];
                const Icon = config.icon;

                return (
                  <Card key={rec.id} className="border-status-critical/20">
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div className={cn("rounded-lg p-2", config.bgClass)}>
                          <Icon className={cn("h-5 w-5", config.textClass)} />
                        </div>
                        <Badge className={priorityConfig[rec.priority]}>
                          {rec.priority} priority
                        </Badge>
                      </div>
                      <CardTitle className="text-base">{rec.title}</CardTitle>
                      <CardDescription>{rec.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">Batch</span>
                          <Badge variant="outline">Batch {rec.batchId}</Badge>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">Product</span>
                          <span className="font-medium text-foreground">{rec.product}</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">Affected Area</span>
                          <Badge variant="secondary">{rec.affectedArea}</Badge>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">Estimated Impact</span>
                          <span className="font-medium text-status-critical">
                            {rec.estimatedImpact}
                          </span>
                        </div>
                        <Button className="w-full bg-primary">
                          Implement Action
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        )}

        {/* Other Recommendations */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-foreground">Other Recommendations</h2>
          {otherRecommendations.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <CheckCircle className="h-8 w-8 text-status-success mb-3" />
                <p className="text-sm text-muted-foreground">
                  No additional recommendations for the current selection
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {otherRecommendations.map((rec) => {
                const config = typeConfig[rec.type];
                const Icon = config.icon;

                return (
                  <Card key={rec.id}>
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div className={cn("rounded-lg p-2", config.bgClass)}>
                          <Icon className={cn("h-4 w-4", config.textClass)} />
                        </div>
                        <Badge className={priorityConfig[rec.priority]}>
                          {rec.priority}
                        </Badge>
                      </div>
                      <CardTitle className="text-sm">{rec.title}</CardTitle>
                      <CardDescription className="text-xs">
                        {rec.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2 text-xs">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Batch</span>
                          <span className="font-medium text-foreground">
                            {rec.batchId}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Product</span>
                          <span className="font-medium text-foreground">
                            {rec.product}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Area</span>
                          <span className="text-foreground">{rec.affectedArea}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Impact</span>
                          <span className="text-foreground">{rec.estimatedImpact}</span>
                        </div>
                      </div>
                      <Button variant="outline" size="sm" className="mt-3 w-full">
                        View Details
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
