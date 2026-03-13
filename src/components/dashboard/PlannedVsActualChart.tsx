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
// } from "recharts";
// import { PlannedVsActualPoint } from "@/data/types";

// interface PlannedVsActualChartProps {
//   data: PlannedVsActualPoint[];
// }

// export function PlannedVsActualChart({ data }: PlannedVsActualChartProps) {
//   return (
//     <Card>
//       <CardHeader>
//         <CardTitle className="text-lg">Planned vs Actual Output</CardTitle>
//       </CardHeader>
//       <CardContent>
//         <div className="h-[300px]">
//           <ResponsiveContainer width="100%" height="100%">
//             <BarChart data={data} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
//               <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
//               <XAxis dataKey="stage" tick={{ fontSize: 12 }} tickLine={false} axisLine={false} />
//               <YAxis tick={{ fontSize: 12 }} tickLine={false} axisLine={false} tickFormatter={(v) => `${v} kg`} />
//               <Tooltip
//                 contentStyle={{
//                   backgroundColor: "hsl(var(--card))",
//                   border: "1px solid hsl(var(--border))",
//                   borderRadius: "8px",
//                 }}
//                 formatter={(value: number) => [`${value} kg`, ""]}
//               />
//               <Legend />
//               <Bar dataKey="plannedOutput" name="Planned" fill="hsl(var(--chart-2))" radius={[4, 4, 0, 0]} />
//               <Bar dataKey="actualOutput" name="Actual" fill="hsl(var(--chart-1))" radius={[4, 4, 0, 0]} />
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
} from "recharts";
import { PlannedVsActualPoint } from "@/data/types";

interface PlannedVsActualChartProps {
  data: PlannedVsActualPoint[];
}

export function PlannedVsActualChart({ data }: PlannedVsActualChartProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Planned vs Actual Output</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis dataKey="stage" tick={{ fontSize: 12 }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fontSize: 12 }} tickLine={false} axisLine={false} tickFormatter={(v) => `${v} kg`} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                }}
                formatter={(value: number) => [`${value} kg`, ""]}
              />
              <Legend />
              <Bar dataKey="plannedOutput" name="Planned" fill="hsl(var(--chart-2))" radius={[4, 4, 0, 0]} />
              <Bar dataKey="actualOutput" name="Actual" fill="hsl(var(--chart-1))" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
