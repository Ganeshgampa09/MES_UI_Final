// import { cn } from "@/lib/utils";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Badge } from "@/components/ui/badge";
// import { ScrollArea } from "@/components/ui/scroll-area";
// import { AlertTriangle, AlertCircle, Info, Clock } from "lucide-react";
// import { Alert } from "@/data/types";
// import { formatDistanceToNow } from "date-fns";

// interface AlertsPanelProps {
//   alerts: Alert[];
//   maxItems?: number;
// }

// export function AlertsPanel({ alerts, maxItems = 5 }: AlertsPanelProps) {
//   const activeAlerts = alerts.filter((a) => !a.resolved).slice(0, maxItems);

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
//     <Card>
//       <CardHeader className="flex flex-row items-center justify-between pb-3">
//         <CardTitle className="text-lg">Active Alerts</CardTitle>
//         <Badge variant="outline" className="text-status-critical border-status-critical">
//           {activeAlerts.length} Active
//         </Badge>
//       </CardHeader>
//       <CardContent className="p-0">
//         <ScrollArea className="h-[320px]">
//           <div className="space-y-1 p-4 pt-0">
//             {activeAlerts.length === 0 ? (
//               <div className="flex flex-col items-center justify-center py-8 text-muted-foreground">
//                 <Info className="h-8 w-8 mb-2" />
//                 <p className="text-sm">No active alerts</p>
//               </div>
//             ) : (
//               activeAlerts.map((alert) => {
//                 const config = severityConfig[alert.severity];
//                 const Icon = config.icon;

//                 return (
//                   <div
//                     key={alert.id}
//                     className={cn(
//                       "flex items-start gap-3 rounded-lg p-3 transition-colors hover:bg-muted/50",
//                       config.bgClass
//                     )}
//                   >
//                     <div className={cn("mt-0.5", config.textClass)}>
//                       <Icon className="h-4 w-4" />
//                     </div>
//                     <div className="flex-1 space-y-1">
//                       <div className="flex items-center justify-between gap-2">
//                         <span className="text-sm font-medium">{alert.message}</span>
//                         <Badge className={cn("text-xs shrink-0", config.badgeClass)}>
//                           {alert.severity}
//                         </Badge>
//                       </div>
//                       <div className="flex items-center gap-3 text-xs text-muted-foreground">
//                         <span className="font-mono">{alert.batchId}</span>
//                         <span>•</span>
//                         <span>{alert.stage}</span>
//                         <span>•</span>
//                         <div className="flex items-center gap-1">
//                           <Clock className="h-3 w-3" />
//                           <span>{formatDistanceToNow(alert.timestamp, { addSuffix: true })}</span>
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 );
//               })
//             )}
//           </div>
//         </ScrollArea>
//       </CardContent>
//     </Card>
//   );
// }




import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { AlertTriangle, AlertCircle, Info, Clock } from "lucide-react";
import { Alert } from "@/data/types";
import { formatDistanceToNow } from "date-fns";

interface AlertsPanelProps {
  alerts: Alert[];
  maxItems?: number;
}

export function AlertsPanel({ alerts, maxItems = 5 }: AlertsPanelProps) {
  const activeAlerts = alerts.filter((a) => !a.resolved).slice(0, maxItems);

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

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-3">
        <CardTitle className="text-lg">Active Alerts</CardTitle>
        <Badge variant="outline" className="text-status-critical border-status-critical">
          {activeAlerts.length} Active
        </Badge>
      </CardHeader>
      <CardContent className="p-0">
        <ScrollArea className="h-[320px]">
          <div className="space-y-1 p-4 pt-0">
            {activeAlerts.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-8 text-muted-foreground">
                <Info className="h-8 w-8 mb-2" />
                <p className="text-sm">No active alerts</p>
              </div>
            ) : (
              activeAlerts.map((alert) => {
                const config = severityConfig[alert.severity];
                const Icon = config.icon;

                return (
                  <div
                    key={alert.id}
                    className={cn(
                      "flex items-start gap-3 rounded-lg p-3 transition-colors hover:bg-muted/50",
                      config.bgClass
                    )}
                  >
                    <div className={cn("mt-0.5", config.textClass)}>
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-medium">{alert.message}</span>
                        <Badge className={cn("text-xs shrink-0", config.badgeClass)}>
                          {alert.severity}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        <span className="font-mono">{alert.batchId}</span>
                        <span>•</span>
                        <span>{alert.stage}</span>
                        <span>•</span>
                        <div className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          <span>{formatDistanceToNow(alert.timestamp, { addSuffix: true })}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
