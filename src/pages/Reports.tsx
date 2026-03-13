import { DashboardLayout } from "@/components/layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FileText, Download, Calendar, Clock } from "lucide-react";

const reportTypes = [
  {
    title: "Daily Production Summary",
    description: "Batch counts, wastage rates, and anomalies for the day",
    lastGenerated: "Today, 06:00 AM",
    format: "PDF",
  },
  {
    title: "Weekly Wastage Analysis",
    description: "Detailed wastage trends across all stages",
    lastGenerated: "Jan 5, 2024",
    format: "Excel",
  },
  {
    title: "Monthly Compliance Report",
    description: "GMP compliance summary with audit trail",
    lastGenerated: "Dec 31, 2023",
    format: "PDF",
  },
  {
    title: "Operator Performance Report",
    description: "Individual operator efficiency and anomaly rates",
    lastGenerated: "Jan 1, 2024",
    format: "Excel",
  },
];

export default function Reports() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Reports & Export</h1>
          <p className="text-muted-foreground">
            Generate and download production reports for compliance and analysis
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {reportTypes.map((report) => (
            <Card key={report.title}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="rounded-lg bg-primary/10 p-2">
                    <FileText className="h-5 w-5 text-primary" />
                  </div>
                  <Badge variant="outline">{report.format}</Badge>
                </div>
                <CardTitle className="text-base">{report.title}</CardTitle>
                <CardDescription>{report.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>{report.lastGenerated}</span>
                  </div>
                  <Button size="sm">
                    <Download className="mr-2 h-4 w-4" />
                    Download
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Custom Report Generator</CardTitle>
            <CardDescription>
              Create custom reports with specific date ranges and filters
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4">
              <Button variant="outline">
                <Calendar className="mr-2 h-4 w-4" />
                Select Date Range
              </Button>
              <Button>Generate Report</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
