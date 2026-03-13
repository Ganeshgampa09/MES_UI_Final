// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import {
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   ResponsiveContainer,
//   ReferenceLine,
// } from "recharts";
// import { YieldByProductPoint } from "@/data/types";

// interface YieldByProductChartProps {
//   data: YieldByProductPoint[];
// }

// export function YieldByProductChart({ data }: YieldByProductChartProps) {
//   return (
//     <Card>
//       <CardHeader>
//         <CardTitle className="text-lg">Yield by Product</CardTitle>
//       </CardHeader>
//       <CardContent>
//         <div className="h-[300px]">
//           <ResponsiveContainer width="100%" height="100%">
//             <BarChart data={data} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
//               <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
//               <XAxis dataKey="product" tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
//               <YAxis domain={[95, 100]} tick={{ fontSize: 12 }} tickLine={false} axisLine={false} tickFormatter={(v) => `${v}%`} />
//               <Tooltip
//                 contentStyle={{
//                   backgroundColor: "hsl(var(--card))",
//                   border: "1px solid hsl(var(--border))",
//                   borderRadius: "8px",
//                 }}
//                 formatter={(value: number) => [`${value.toFixed(2)}%`, "Avg Yield"]}
//               />
//               <ReferenceLine
//                 y={98}
//                 stroke="hsl(var(--status-success))"
//                 strokeDasharray="5 5"
//                 label={{ value: "Target", position: "right", fill: "hsl(var(--status-success))", fontSize: 11 }}
//               />
//               <Bar dataKey="avgYield" fill="hsl(var(--chart-1))" radius={[4, 4, 0, 0]} />
//             </BarChart>
//           </ResponsiveContainer>
//         </div>
//       </CardContent>
//     </Card>
//   );
// }



import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";
import { YieldByProductPoint } from "@/data/types";

interface YieldByProductChartProps {
  data: YieldByProductPoint[];
}

export function YieldByProductChart({ data }: YieldByProductChartProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Yield by Product</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis dataKey="product" tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
              <YAxis domain={[95, 100]} tick={{ fontSize: 12 }} tickLine={false} axisLine={false} tickFormatter={(v) => `${v}%`} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                }}
                formatter={(value: number) => [`${value.toFixed(2)}%`, "Avg Yield"]}
              />
              <ReferenceLine
                y={98}
                stroke="hsl(var(--status-success))"
                strokeDasharray="5 5"
                label={{ value: "Target", position: "right", fill: "hsl(var(--status-success))", fontSize: 11 }}
              />
              <Bar dataKey="avgYield" fill="hsl(var(--chart-1))" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
