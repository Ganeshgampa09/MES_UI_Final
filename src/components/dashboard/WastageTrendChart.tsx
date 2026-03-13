// import { useMemo } from "react";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Badge } from "@/components/ui/badge";
// import {
//   LineChart,
//   Line,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   Legend,
//   ResponsiveContainer,
//   ReferenceLine,
// } from "recharts";
// import { WastageTrendPoint } from "@/data/types";

// interface WastageTrendChartProps {
//   data: WastageTrendPoint[];
// }

// export function WastageTrendChart({ data }: WastageTrendChartProps) {
//   const formattedData = useMemo(() => {
//     return data.map((point) => ({
//       ...point,
//       date: new Date(point.date).toLocaleDateString("en-US", {
//         month: "short",
//         day: "numeric",
//       }),
//     }));
//   }, [data]);

//   return (
//     <Card>
//       <CardHeader className="flex flex-row items-center justify-between">
//         <CardTitle className="text-lg">Wastage Trend</CardTitle>
//         <div className="flex gap-2">
//           <Badge variant="outline" className="text-xs">
//             <span className="mr-1.5 h-2 w-2 rounded-full bg-chart-1" />
//             Actual
//           </Badge>
//           <Badge variant="outline" className="text-xs">
//             <span className="mr-1.5 h-2 w-2 rounded-full bg-chart-2 opacity-50" />
//             Expected
//           </Badge>
//         </div>
//       </CardHeader>
//       <CardContent>
//         <div className="h-[300px]">
//           <ResponsiveContainer width="100%" height="100%">
//             <LineChart data={formattedData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
//               <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
//               <XAxis
//                 dataKey="date"
//                 tick={{ fontSize: 12 }}
//                 tickLine={false}
//                 axisLine={false}
//                 className="text-muted-foreground"
//               />
//               <YAxis
//                 tick={{ fontSize: 12 }}
//                 tickLine={false}
//                 axisLine={false}
//                 tickFormatter={(value) => `${value}%`}
//                 domain={[0, 6]}
//                 className="text-muted-foreground"
//               />
//               <Tooltip
//                 contentStyle={{
//                   backgroundColor: "hsl(var(--card))",
//                   border: "1px solid hsl(var(--border))",
//                   borderRadius: "8px",
//                 }}
//                 formatter={(value: number) => [`${value.toFixed(2)}%`, ""]}
//               />
//               <ReferenceLine
//                 y={2.5}
//                 stroke="hsl(var(--status-success))"
//                 strokeDasharray="5 5"
//                 label={{
//                   value: "Target",
//                   position: "right",
//                   fill: "hsl(var(--status-success))",
//                   fontSize: 11,
//                 }}
//               />
//               <Line
//                 type="monotone"
//                 dataKey="expected"
//                 stroke="hsl(var(--chart-2))"
//                 strokeWidth={2}
//                 strokeDasharray="5 5"
//                 dot={false}
//                 opacity={0.5}
//               />
//               <Line
//                 type="monotone"
//                 dataKey="actual"
//                 stroke="hsl(var(--chart-1))"
//                 strokeWidth={2}
//                 dot={{ r: 3 }}
//                 activeDot={{ r: 5 }}
//               />
//             </LineChart>
//           </ResponsiveContainer>
//         </div>
//       </CardContent>
//     </Card>
//   );
// }


import { useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";
import { WastageTrendPoint } from "@/data/types";

interface WastageTrendChartProps {
  data: WastageTrendPoint[];
}

export function WastageTrendChart({ data }: WastageTrendChartProps) {
  const formattedData = useMemo(() => {
    return data.map((point) => ({
      ...point,
      date: new Date(point.date).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      }),
    }));
  }, [data]);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-lg">Wastage Trend</CardTitle>
        <div className="flex gap-2">
          <Badge variant="outline" className="text-xs">
            <span className="mr-1.5 h-2 w-2 rounded-full bg-chart-1" />
            Actual
          </Badge>
          <Badge variant="outline" className="text-xs">
            <span className="mr-1.5 h-2 w-2 rounded-full bg-chart-2 opacity-50" />
            Expected
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={formattedData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis
                dataKey="date"
                tick={{ fontSize: 12 }}
                tickLine={false}
                axisLine={false}
                className="text-muted-foreground"
              />
              <YAxis
                tick={{ fontSize: 12 }}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => `${value}%`}
                domain={[0, 6]}
                className="text-muted-foreground"
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                }}
                formatter={(value: number) => [`${value.toFixed(2)}%`, ""]}
              />
              <ReferenceLine
                y={2.5}
                stroke="hsl(var(--status-success))"
                strokeDasharray="5 5"
                label={{
                  value: "Target",
                  position: "right",
                  fill: "hsl(var(--status-success))",
                  fontSize: 11,
                }}
              />
              <Line
                type="monotone"
                dataKey="expected"
                stroke="hsl(var(--chart-2))"
                strokeWidth={2}
                strokeDasharray="5 5"
                dot={false}
                opacity={0.5}
              />
              <Line
                type="monotone"
                dataKey="actual"
                stroke="hsl(var(--chart-1))"
                strokeWidth={2}
                dot={{ r: 3 }}
                activeDot={{ r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
