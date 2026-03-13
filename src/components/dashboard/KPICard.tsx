

// import { cn } from "@/lib/utils";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { TrendingUp, TrendingDown, Minus } from "lucide-react";
// import { LucideIcon } from "lucide-react";

// interface KPICardProps {
//   title: string;
//   value: string | number;
//   unit?: string;
//   trend?: number;
//   trendLabel?: string;
//   icon: LucideIcon;
//   status?: "success" | "warning" | "critical" | "info";
//   className?: string;
// }

// export function KPICard({
//   title,
//   value,
//   unit,
//   trend,
//   trendLabel,
//   icon: Icon,
//   status = "info",
//   className,
// }: KPICardProps) {
//   const statusColors = {
//     success: "text-status-success",
//     warning: "text-status-warning",
//     critical: "text-status-critical",
//     info: "text-status-info",
//   };

//   const statusBgColors = {
//     success: "bg-status-success/10",
//     warning: "bg-status-warning/10",
//     critical: "bg-status-critical/10",
//     info: "bg-status-info/10",
//   };

//   const TrendIcon = trend === undefined || trend === 0 
//     ? Minus 
//     : trend > 0 
//     ? TrendingUp 
//     : TrendingDown;

//   const trendColor = trend === undefined || trend === 0
//     ? "text-muted-foreground"
//     : trend > 0
//     ? "text-status-success"
//     : "text-status-critical";

//   return (
//     <Card className={cn("overflow-hidden transition-all duration-200 hover:shadow-lg hover:border-primary/100 hover:-translate-y-0.4 cursor-default", className)}>
//       <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
//         <CardTitle className="text-sm font-medium text-muted-foreground">
//           {title}
//         </CardTitle>
//         <div className={cn("rounded-md p-2", statusBgColors[status])}>
//           <Icon className={cn("h-4 w-4", statusColors[status])} />
//         </div>
//       </CardHeader>
//       <CardContent>
//         <div className="flex items-baseline gap-1">
//           <span className="text-3xl font-bold">{value}</span>
//           {unit && <span className="text-lg text-muted-foreground">{unit}</span>}
//         </div>
//         {trend !== undefined && (
//           <div className="mt-2 flex items-center gap-1">
//             <TrendIcon className={cn("h-4 w-4", trendColor)} />
//             <span className={cn("text-sm font-medium", trendColor)}>
//               {trend > 0 ? "+" : ""}{trend}%
//             </span>
//             {trendLabel && (
//               <span className="text-sm text-muted-foreground">{trendLabel}</span>
//             )}
//           </div>
//         )}
//       </CardContent>
//     </Card>
//   );
// }



import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { LucideIcon } from "lucide-react";

interface KPICardProps {
  title: string;
  value: string | number;
  unit?: string;
  trend?: number;
  trendLabel?: string;
  icon: LucideIcon;
  status?: "success" | "warning" | "critical" | "info";
  className?: string;
}

export function KPICard({
  title,
  value,
  unit,
  trend,
  trendLabel,
  icon: Icon,
  status = "info",
  className,
}: KPICardProps) {
  const statusColors = {
    success: "text-status-success",
    warning: "text-status-warning",
    critical: "text-status-critical",
    info: "text-status-info",
  };

  const statusBgColors = {
    success: "bg-status-success/10",
    warning: "bg-status-warning/10",
    critical: "bg-status-critical/10",
    info: "bg-status-info/10",
  };

  const TrendIcon = trend === undefined || trend === 0 
    ? Minus 
    : trend > 0 
    ? TrendingUp 
    : TrendingDown;

  const trendColor = trend === undefined || trend === 0
    ? "text-muted-foreground"
    : trend > 0
    ? "text-status-success"
    : "text-status-critical";

  return (
    <Card className={cn("overflow-hidden transition-all duration-200 hover:shadow-lg hover:border-primary/100 hover:-translate-y-0.4 cursor-default", className)}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        <div className={cn("rounded-md p-2", statusBgColors[status])}>
          <Icon className={cn("h-4 w-4", statusColors[status])} />
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-baseline gap-1">
          <span className="text-3xl font-bold">{value}</span>
          {unit && <span className="text-lg text-muted-foreground">{unit}</span>}
        </div>
        {trend !== undefined && (
          <div className="mt-2 flex items-center gap-1">
            <TrendIcon className={cn("h-4 w-4", trendColor)} />
            <span className={cn("text-sm font-medium", trendColor)}>
              {trend > 0 ? "+" : ""}{trend}%
            </span>
            {trendLabel && (
              <span className="text-sm text-muted-foreground">{trendLabel}</span>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
