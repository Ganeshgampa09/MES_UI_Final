// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import {
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   ResponsiveContainer,
//   Legend,
//   ReferenceLine,
// } from "recharts";
// import { DurationEfficiencyPoint } from "@/data/types";

// interface DurationEfficiencyChartProps {
//   data: DurationEfficiencyPoint[];
// }

// export function DurationEfficiencyChart({ data }: DurationEfficiencyChartProps) {
//   return (
//     <Card>
//       <CardHeader>
//         <CardTitle className="text-lg">Duration: Planned vs Actual</CardTitle>
//       </CardHeader>
//       <CardContent>
//         <div className="h-[300px]">
//           <ResponsiveContainer width="100%" height="100%">
//             <BarChart data={data} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
//               <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
//               <XAxis dataKey="stage" tick={{ fontSize: 12 }} tickLine={false} axisLine={false} />
//               <YAxis tick={{ fontSize: 12 }} tickLine={false} axisLine={false} tickFormatter={(v) => `${v} min`} />
//               <Tooltip
//                 contentStyle={{
//                   backgroundColor: "hsl(var(--card))",
//                   border: "1px solid hsl(var(--border))",
//                   borderRadius: "8px",
//                 }}
//                 formatter={(value: number, name: string) => [`${value} min`, name]}
//               />
//               <Legend />
//               <Bar dataKey="plannedDuration" name="Planned" fill="hsl(var(--chart-2))" radius={[4, 4, 0, 0]} />
//               <Bar dataKey="actualDuration" name="Actual" fill="hsl(var(--chart-3))" radius={[4, 4, 0, 0]} />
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
  Legend,
  ReferenceLine,
} from "recharts";
import { DurationEfficiencyPoint } from "@/data/types";

interface DurationEfficiencyChartProps {
  data: DurationEfficiencyPoint[];
}

export function DurationEfficiencyChart({ data }: DurationEfficiencyChartProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Duration: Planned vs Actual</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis dataKey="stage" tick={{ fontSize: 12 }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fontSize: 12 }} tickLine={false} axisLine={false} tickFormatter={(v) => `${v} min`} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                }}
                formatter={(value: number, name: string) => [`${value} min`, name]}
              />
              <Legend />
              <Bar dataKey="plannedDuration" name="Planned" fill="hsl(var(--chart-2))" radius={[4, 4, 0, 0]} />
              <Bar dataKey="actualDuration" name="Actual" fill="hsl(var(--chart-3))" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
