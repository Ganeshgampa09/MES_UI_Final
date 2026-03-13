// import { useState } from "react";
// import { DashboardLayout } from "@/components/layout";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Badge } from "@/components/ui/badge";
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// import { ScrollArea } from "@/components/ui/scroll-area";
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
// } from "@/components/ui/dialog";
// import { getActiveAlerts } from "@/data/mockData";
// import { Alert } from "@/data/types";
// import { AlertTriangle, AlertCircle, Info, Clock, CheckCircle2, Search } from "lucide-react";
// import { formatDistanceToNow } from "date-fns";
// import { cn } from "@/lib/utils";
// import { Button } from "@/components/ui/button";
// import {
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   ResponsiveContainer,
// } from "recharts";

// export default function AnomalyAlerts() {
//   const alerts = getActiveAlerts();
//   const [selectedAlert, setSelectedAlert] = useState<Alert | null>(null);

//   const activeAlerts = alerts.filter((a) => !a.resolved);
//   const resolvedAlerts = alerts.filter((a) => a.resolved);

//   const severityCounts = {
//     critical: alerts.filter((a) => a.severity === "critical" && !a.resolved).length,
//     warning: alerts.filter((a) => a.severity === "warning" && !a.resolved).length,
//     info: alerts.filter((a) => a.severity === "info" && !a.resolved).length,
//   };

//   const severityConfig = {
//     critical: {
//       icon: AlertTriangle,
//       bgClass: "bg-status-critical/10",
//       textClass: "text-status-critical",
//       badgeClass: "bg-status-critical text-status-critical-foreground",
//     },
//     warning: {
//       icon: AlertCircle,
//       bgClass: "bg-status-warning/10",
//       textClass: "text-status-warning",
//       badgeClass: "bg-status-warning text-status-warning-foreground",
//     },
//     info: {
//       icon: Info,
//       bgClass: "bg-status-info/10",
//       textClass: "text-status-info",
//       badgeClass: "bg-status-info text-status-info-foreground",
//     },
//   };

//   return (
//     <DashboardLayout>
//       <div className="space-y-6">
//         <div>
//           <h1 className="text-2xl font-bold tracking-tight">Anomaly Alerts</h1>
//           <p className="text-muted-foreground">
//             Monitor and manage production anomalies and deviations
//           </p>
//         </div>

//         {/* Summary Cards */}
//         <div className="grid gap-4 md:grid-cols-3">
//           <Card className="border-status-critical/30">
//             <CardContent className="flex items-center gap-4 p-4">
//               <div className="rounded-full bg-status-critical/10 p-3">
//                 <AlertTriangle className="h-6 w-6 text-status-critical" />
//               </div>
//               <div>
//                 <p className="text-3xl font-bold">{severityCounts.critical}</p>
//                 <p className="text-sm text-muted-foreground">Critical Alerts</p>
//               </div>
//             </CardContent>
//           </Card>
//           <Card className="border-status-warning/30">
//             <CardContent className="flex items-center gap-4 p-4">
//               <div className="rounded-full bg-status-warning/10 p-3">
//                 <AlertCircle className="h-6 w-6 text-status-warning" />
//               </div>
//               <div>
//                 <p className="text-3xl font-bold">{severityCounts.warning}</p>
//                 <p className="text-sm text-muted-foreground">Warnings</p>
//               </div>
//             </CardContent>
//           </Card>
//           <Card className="border-status-info/30">
//             <CardContent className="flex items-center gap-4 p-4">
//               <div className="rounded-full bg-status-info/10 p-3">
//                 <Info className="h-6 w-6 text-status-info" />
//               </div>
//               <div>
//                 <p className="text-3xl font-bold">{severityCounts.info}</p>
//                 <p className="text-sm text-muted-foreground">Informational</p>
//               </div>
//             </CardContent>
//           </Card>
//         </div>

//         {/* Alerts Tabs */}
//         <Tabs defaultValue="active" className="space-y-4">
//           <TabsList>
//             <TabsTrigger value="active">Active ({activeAlerts.length})</TabsTrigger>
//             <TabsTrigger value="resolved">Resolved ({resolvedAlerts.length})</TabsTrigger>
//           </TabsList>

//           <TabsContent value="active">
//             <Card>
//               <CardHeader>
//                 <CardTitle className="text-lg">Active Alerts</CardTitle>
//               </CardHeader>
//               <CardContent>
//                 <ScrollArea className="h-[400px]">
//                   <div className="space-y-3">
//                     {activeAlerts.map((alert) => {
//                       const config = severityConfig[alert.severity];
//                       const Icon = config.icon;
//                       return (
//                         <div
//                           key={alert.id}
//                           className={cn(
//                             "flex items-start gap-4 rounded-lg border p-4 transition-colors cursor-pointer hover:bg-muted/50",
//                             config.bgClass
//                           )}
//                           onClick={() => setSelectedAlert(alert)}
//                         >
//                           <div className={cn("mt-0.5", config.textClass)}>
//                             <Icon className="h-5 w-5" />
//                           </div>
//                           <div className="flex-1 space-y-1">
//                             <div className="flex items-center justify-between">
//                               <span className="font-medium">{alert.message}</span>
//                               <Badge className={config.badgeClass}>{alert.severity}</Badge>
//                             </div>
//                             <div className="flex items-center gap-4 text-sm text-muted-foreground">
//                               <span className="font-mono">{alert.batchId}</span>
//                               <span>•</span>
//                               <span>{alert.stage}</span>
//                               <span>•</span>
//                               <span>{alert.qualityStatus}</span>
//                             </div>
//                             <div className="flex items-center gap-1 text-xs text-muted-foreground">
//                               <Clock className="h-3 w-3" />
//                               <span>{formatDistanceToNow(alert.timestamp, { addSuffix: true })}</span>
//                             </div>
//                           </div>
//                           <Button variant="outline" size="sm">
//                             <Search className="mr-1 h-3 w-3" />
//                             Analyze
//                           </Button>
//                         </div>
//                       );
//                     })}
//                   </div>
//                 </ScrollArea>
//               </CardContent>
//             </Card>
//           </TabsContent>

//           <TabsContent value="resolved">
//             <Card>
//               <CardHeader>
//                 <CardTitle className="text-lg">Resolved Alerts</CardTitle>
//               </CardHeader>
//               <CardContent>
//                 <ScrollArea className="h-[400px]">
//                   <div className="space-y-3">
//                     {resolvedAlerts.map((alert) => (
//                       <div
//                         key={alert.id}
//                         className="flex items-start gap-4 rounded-lg border bg-muted/30 p-4"
//                       >
//                         <CheckCircle2 className="mt-0.5 h-5 w-5 text-status-success" />
//                         <div className="flex-1 space-y-1">
//                           <span className="font-medium">{alert.message}</span>
//                           <div className="flex items-center gap-4 text-sm text-muted-foreground">
//                             <span className="font-mono">{alert.batchId}</span>
//                             <span>•</span>
//                             <span>{alert.stage}</span>
//                           </div>
//                         </div>
//                         <Badge variant="outline" className="text-status-success border-status-success">
//                           Resolved
//                         </Badge>
//                       </div>
//                     ))}
//                   </div>
//                 </ScrollArea>
//               </CardContent>
//             </Card>
//           </TabsContent>
//         </Tabs>

//         {/* Root Cause Dialog */}
//         <Dialog open={!!selectedAlert} onOpenChange={() => setSelectedAlert(null)}>
//           <DialogContent className="max-w-2xl">
//             <DialogHeader>
//               <DialogTitle>Root Cause Analysis</DialogTitle>
//             </DialogHeader>
//             {selectedAlert && <RootCauseView alert={selectedAlert} />}
//           </DialogContent>
//         </Dialog>
//       </div>
//     </DashboardLayout>
//   );
// }

// function RootCauseView({ alert }: { alert: Alert }) {
//   const contributingFactors = [
//     { factor: "Temperature Variation", impact: 35, recommendation: "Stabilize HVAC settings" },
//     { factor: "Equipment Calibration", impact: 28, recommendation: "Schedule preventive maintenance" },
//     { factor: "Humidity Level", impact: 22, recommendation: "Adjust dehumidifier settings" },
//     { factor: "Operator Technique", impact: 15, recommendation: "Provide additional training" },
//   ];

//   return (
//     <div className="space-y-6">
//       <div className="rounded-lg border p-4">
//         <h4 className="mb-2 font-medium">AI-Generated Explanation</h4>
//         <p className="text-sm text-muted-foreground">
//           The yield drop detected in batch {alert.batchId} during the {alert.stage} stage
//           (Quality: {alert.qualityStatus}) appears to be primarily caused by temperature fluctuations
//           exceeding acceptable thresholds. Contributing factors include equipment calibration drift and
//           environmental humidity levels outside optimal range.
//         </p>
//       </div>

//       <div>
//         <h4 className="mb-3 font-medium">Contributing Factors</h4>
//         <div className="h-[200px]">
//           <ResponsiveContainer width="100%" height="100%">
//             <BarChart data={contributingFactors} layout="vertical">
//               <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
//               <XAxis type="number" domain={[0, 100]} tickFormatter={(v) => `${v}%`} />
//               <YAxis type="category" dataKey="factor" width={130} tick={{ fontSize: 12 }} />
//               <Tooltip
//                 contentStyle={{
//                   backgroundColor: "hsl(var(--card))",
//                   border: "1px solid hsl(var(--border))",
//                   borderRadius: "8px",
//                 }}
//                 formatter={(value: number) => [`${value}%`, "Impact"]}
//               />
//               <Bar dataKey="impact" fill="hsl(var(--chart-1))" radius={[0, 4, 4, 0]} />
//             </BarChart>
//           </ResponsiveContainer>
//         </div>
//       </div>

//       <div>
//         <h4 className="mb-3 font-medium">Recommended Actions</h4>
//         <div className="space-y-2">
//           {contributingFactors.map((item, index) => (
//             <div key={item.factor} className="flex items-center justify-between rounded-lg border p-3">
//               <div className="flex items-center gap-2">
//                 <Badge variant="outline">{index + 1}</Badge>
//                 <span className="text-sm">{item.recommendation}</span>
//               </div>
//               <Badge
//                 className={cn(
//                   index === 0
//                     ? "bg-status-critical text-status-critical-foreground"
//                     : "bg-status-warning text-status-warning-foreground"
//                 )}
//               >
//                 {item.impact}% impact
//               </Badge>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }


import { useState } from "react";
import { DashboardLayout } from "@/components/layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { getActiveAlerts } from "@/data/mockData";
import { Alert } from "@/data/types";
import { AlertTriangle, AlertCircle, Info, Clock, CheckCircle2, Search, X } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
 
export default function AnomalyAlerts() {
  const allAlerts = getActiveAlerts();
  const [selectedBatchId, setSelectedBatchId] = useState<string | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null);
  const [selectedAlert, setSelectedAlert] = useState<Alert | null>(null);
 
  // Get unique batch IDs
  const batchIds = Array.from(new Set(allAlerts.map((a) => a.batchId))).sort();
 
  // Get unique products for the selected batch
  const productsForBatch = selectedBatchId
    ? Array.from(
        new Set(
          allAlerts
            .filter((a) => a.batchId === selectedBatchId)
            .map((a) => a.product)
            .filter(Boolean)
        )
      )
    : [];
 
  // Filter alerts based on selections
  const filteredAlerts = allAlerts.filter((a) => {
    if (selectedBatchId && a.batchId !== selectedBatchId) return false;
    if (selectedProduct && a.product !== selectedProduct) return false;
    return true;
  });
 
  const activeAlerts = filteredAlerts.filter((a) => !a.resolved);
  const resolvedAlerts = filteredAlerts.filter((a) => a.resolved);
 
  const severityCounts = {
    critical: filteredAlerts.filter((a) => a.severity === "critical" && !a.resolved).length,
    warning: filteredAlerts.filter((a) => a.severity === "warning" && !a.resolved).length,
    info: filteredAlerts.filter((a) => a.severity === "info" && !a.resolved).length,
  };
 
  const severityConfig = {
    critical: {
      icon: AlertTriangle,
      bgClass: "bg-status-critical/10",
      textClass: "text-status-critical",
      badgeClass: "bg-status-critical text-status-critical-foreground",
    },
    warning: {
      icon: AlertCircle,
      bgClass: "bg-status-warning/10",
      textClass: "text-status-warning",
      badgeClass: "bg-status-warning text-status-warning-foreground",
    },
    info: {
      icon: Info,
      bgClass: "bg-status-info/10",
      textClass: "text-status-info",
      badgeClass: "bg-status-info text-status-info-foreground",
    },
  };
 
  const handleBatchChange = (val: string) => {
    setSelectedBatchId(val === "all" ? null : val);
    setSelectedProduct(null);
  };
 
  const handleProductChange = (val: string) => {
    setSelectedProduct(val === "all" ? null : val);
  };
 
  const clearFilters = () => {
    setSelectedBatchId(null);
    setSelectedProduct(null);
  };
 
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex justify-between">

         
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Anomaly Alerts</h1>
          <p className="text-muted-foreground">
            Monitor and manage production anomalies and deviations
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3 items-center">
          <Select
            value={selectedBatchId ?? "all"}
            onValueChange={handleBatchChange}
          >
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select Batch ID" />
            </SelectTrigger>
            <SelectContent position="popper" side="bottom" sideOffset={4} avoidCollisions={false}>
              <SelectItem value="all">Batch ID</SelectItem>
              {batchIds.map((id) => (
                <SelectItem key={id} value={id}>
                  Batch {id}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
 
          {selectedBatchId && (
            <Select
              value={selectedProduct ?? "all"}
              onValueChange={handleProductChange}
            >
              <SelectTrigger className="w-[220px]">
                <SelectValue placeholder="Select Product" />
              </SelectTrigger>
              <SelectContent position="popper" side="bottom" sideOffset={4} avoidCollisions={false}>
                <SelectItem value="all">All Products</SelectItem>
                {productsForBatch.map((p) => (
                  <SelectItem key={p} value={p!}>
                    {p}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
 
          {(selectedBatchId || selectedProduct) && (
            <Button
              variant="ghost"
              size="sm"
              onClick={clearFilters}
              className="flex items-center gap-1"
            >
              <X className="h-3 w-3" />
              Clear Filters
            </Button>
          )}
 
          {/* {selectedBatchId && (
            <Badge variant="outline" className="gap-1">
              Batch: {selectedBatchId}
            </Badge>
          )}
          {selectedProduct && (
            <Badge variant="outline" className="gap-1">
              {selectedProduct}
            </Badge>
          )} */}
        </div>
      </div>
 
        {/* Summary Cards */}
        <div className="grid gap-4 md:grid-cols-3">
          <Card className="border-status-critical/30">
            <CardContent className="flex items-center gap-4 p-4">
              <div className="rounded-full bg-status-critical/10 p-3">
                <AlertTriangle className="h-6 w-6 text-status-critical" />
              </div>
              <div>
                <p className="text-3xl font-bold">{severityCounts.critical}</p>
                <p className="text-sm text-muted-foreground">Critical Alerts</p>
              </div>
            </CardContent>
          </Card>
          <Card className="border-status-warning/30">
            <CardContent className="flex items-center gap-4 p-4">
              <div className="rounded-full bg-status-warning/10 p-3">
                <AlertCircle className="h-6 w-6 text-status-warning" />
              </div>
              <div>
                <p className="text-3xl font-bold">{severityCounts.warning}</p>
                <p className="text-sm text-muted-foreground">Warnings</p>
              </div>
            </CardContent>
          </Card>
          <Card className="border-status-info/30">
            <CardContent className="flex items-center gap-4 p-4">
              <div className="rounded-full bg-status-info/10 p-3">
                <Info className="h-6 w-6 text-status-info" />
              </div>
              <div>
                <p className="text-3xl font-bold">{severityCounts.info}</p>
                <p className="text-sm text-muted-foreground">Informational</p>
              </div>
            </CardContent>
          </Card>
        </div>
 
         
 
        {/* Alerts Tabs */}
        <Tabs defaultValue="active" className="space-y-4">
          <TabsList>
            <TabsTrigger value="active">Active ({activeAlerts.length})</TabsTrigger>
            <TabsTrigger value="resolved">Resolved ({resolvedAlerts.length})</TabsTrigger>
          </TabsList>
 
          <TabsContent value="active">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Active Alerts</CardTitle>
              </CardHeader>
              <CardContent>
                {activeAlerts.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
                    <CheckCircle2 className="h-10 w-10 mb-2 text-status-success" />
                    <p>No active alerts for the selected filters.</p>
                  </div>
                ) : (
                  <ScrollArea className="h-[400px]">
                    <div className="space-y-3">
                      {activeAlerts.map((alert) => {
                        const config = severityConfig[alert.severity];
                        const Icon = config.icon;
                        return (
                          <div
                            key={alert.id}
                            className={cn(
                              "flex items-start gap-4 rounded-lg border p-4 transition-colors cursor-pointer hover:bg-muted/50",
                              config.bgClass
                            )}
                            onClick={() => setSelectedAlert(alert)}
                          >
                            <div className={cn("mt-0.5", config.textClass)}>
                              <Icon className="h-5 w-5" />
                            </div>
                            <div className="flex-1 space-y-1">
                              <div className="flex items-center justify-between">
                                <span className="font-medium">{alert.message}</span>
                                <Badge className={config.badgeClass}>{alert.severity}</Badge>
                              </div>
                              <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                                <span className="font-mono">{alert.batchId}</span>
                                {alert.product && (
                                  <>
                                    <span>•</span>
                                    <span>{alert.product}</span>
                                  </>
                                )}
                                <span>•</span>
                                <span>{alert.stage}</span>
                                <span>•</span>
                                <span>{alert.qualityStatus}</span>
                              </div>
                              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                <Clock className="h-3 w-3" />
                                <span>{formatDistanceToNow(alert.timestamp, { addSuffix: true })}</span>
                              </div>
                            </div>
                            <Button variant="outline" size="sm">
                              <Search className="mr-1 h-3 w-3" />
                              Analyze
                            </Button>
                          </div>
                        );
                      })}
                    </div>
                  </ScrollArea>
                )}
              </CardContent>
            </Card>
          </TabsContent>
 
          <TabsContent value="resolved">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Resolved Alerts</CardTitle>
              </CardHeader>
              <CardContent>
                {resolvedAlerts.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
                    <Info className="h-10 w-10 mb-2" />
                    <p>No resolved alerts for the selected filters.</p>
                  </div>
                ) : (
                  <ScrollArea className="h-[400px]">
                    <div className="space-y-3">
                      {resolvedAlerts.map((alert) => (
                        <div
                          key={alert.id}
                          className="flex items-start gap-4 rounded-lg border bg-muted/30 p-4"
                        >
                          <CheckCircle2 className="mt-0.5 h-5 w-5 text-status-success" />
                          <div className="flex-1 space-y-1">
                            <span className="font-medium">{alert.message}</span>
                            <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                              <span className="font-mono">{alert.batchId}</span>
                              {alert.product && (
                                <>
                                  <span>•</span>
                                  <span>{alert.product}</span>
                                </>
                              )}
                              <span>•</span>
                              <span>{alert.stage}</span>
                            </div>
                          </div>
                          <Badge variant="outline" className="text-status-success border-status-success">
                            Resolved
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
 
        {/* Root Cause Dialog */}
        <Dialog open={!!selectedAlert} onOpenChange={() => setSelectedAlert(null)}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Root Cause Analysis</DialogTitle>
            </DialogHeader>
            {selectedAlert && <RootCauseView alert={selectedAlert} />}
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
}
 
function RootCauseView({ alert }: { alert: Alert }) {
  const contributingFactors = [
    { factor: "Temperature Variation", impact: 35, recommendation: "Stabilize HVAC settings" },
    { factor: "Equipment Calibration", impact: 28, recommendation: "Schedule preventive maintenance" },
    { factor: "Humidity Level", impact: 22, recommendation: "Adjust dehumidifier settings" },
    { factor: "Operator Technique", impact: 15, recommendation: "Provide additional training" },
  ];
 
  return (
    <div className="space-y-6 h-[400px] overflow-y-auto ">
      <div className="rounded-lg border p-4">
        <h4 className="mb-2 font-medium">AI-Generated Explanation</h4>
        <p className="text-sm text-muted-foreground">
          The yield drop detected in batch <span className="font-mono font-medium">{alert.batchId}</span>
          {alert.product && <> ({alert.product})</>} during the {alert.stage} stage
          (Quality: {alert.qualityStatus}) appears to be primarily caused by temperature fluctuations
          exceeding acceptable thresholds. Contributing factors include equipment calibration drift and
          environmental humidity levels outside optimal range.
        </p>
      </div>
 
      <div>
        <h4 className="mb-3 font-medium">Contributing Factors</h4>
        <div className="h-[200px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={contributingFactors} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis type="number" domain={[0, 100]} tickFormatter={(v) => `${v}%`} />
              <YAxis type="category" dataKey="factor" width={130} tick={{ fontSize: 12 }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                }}
                formatter={(value: number) => [`${value}%`, "Impact"]}
              />
              <Bar dataKey="impact" fill="hsl(var(--chart-1))" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
 
      <div>
        <h4 className="mb-3 font-medium">Recommended Actions</h4>
        <div className="space-y-2">
          {contributingFactors.map((item, index) => (
            <div key={item.factor} className="flex items-center justify-between rounded-lg border p-3">
              <div className="flex items-center gap-2">
                <Badge variant="outline">{index + 1}</Badge>
                <span className="text-sm">{item.recommendation}</span>
              </div>
              <Badge
                className={cn(
                  index === 0
                    ? "bg-status-critical text-status-critical-foreground"
                    : "bg-status-warning text-status-warning-foreground"
                )}
              >
                {item.impact}% impact
              </Badge>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
 