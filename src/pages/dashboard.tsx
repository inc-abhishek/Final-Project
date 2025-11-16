import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { AlertTriangle, MapPin, AlertCircle, Activity } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from "recharts";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

export default function DashboardPage() {
  const { data: stats, isLoading: statsLoading } = useQuery<any>({
    queryKey: ["/api/dashboard/stats"],
  });

  const { data: clusters, isLoading: clustersLoading } = useQuery<any[]>({
    queryKey: ["/api/clusters"],
  });

  const { data: models, isLoading: modelsLoading } = useQuery<any[]>({
    queryKey: ["/api/models"],
  });

  if (statsLoading || clustersLoading || modelsLoading) {
    return <DashboardSkeleton />;
  }

  const metricsCards = [
    {
      title: "Accidents Today",
      value: stats?.accidentsToday?.toString() || "0",
      change: "Updated in real-time",
      icon: AlertTriangle,
      color: "text-destructive",
    },
    {
      title: "High Risk Areas",
      value: stats?.highRiskAreas?.toString() || "0",
      change: "Monitored continuously",
      icon: MapPin,
      color: "text-primary",
    },
    {
      title: "Active Alerts",
      value: stats?.activeAlerts?.toString() || "0",
      change: "Requires attention",
      icon: AlertCircle,
      color: "text-yellow-600",
    },
    {
      title: "Model Accuracy",
      value: `${((stats?.modelAccuracy || 0) * 100).toFixed(1)}%`,
      change: "XGBoost v2.3",
      icon: Activity,
      color: "text-green-600",
    },
  ];

  const riskDistribution = [
    { name: "Low", value: stats?.riskDistribution?.low || 0, color: "hsl(var(--chart-3))" },
    { name: "Medium", value: stats?.riskDistribution?.medium || 0, color: "hsl(var(--chart-5))" },
    { name: "High", value: stats?.riskDistribution?.high || 0, color: "hsl(var(--chart-2))" },
    { name: "Critical", value: stats?.riskDistribution?.critical || 0, color: "hsl(var(--chart-4))" },
  ];

  const topClusters = (clusters || [])
    .sort((a, b) => b.accidentCount - a.accidentCount)
    .slice(0, 5)
    .map(cluster => ({
      name: cluster.clusterName,
      accidents: cluster.accidentCount,
      riskScore: Math.round(cluster.riskScore),
    }));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground mt-2">Real-time overview of traffic safety metrics and predictions</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {metricsCards.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <Card key={index} className="border-card-border" data-testid={`metric-card-${index}`}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 gap-1">
                <CardTitle className="text-sm font-medium">{metric.title}</CardTitle>
                <Icon className={`h-4 w-4 ${metric.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold tabular-nums" data-testid={`metric-value-${index}`}>{metric.value}</div>
                <p className="text-xs text-muted-foreground mt-1">{metric.change}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-card-border">
          <CardHeader>
            <CardTitle>Risk Distribution</CardTitle>
            <CardDescription>Breakdown of accident risk levels across all areas</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]" data-testid="chart-risk-distribution">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={riskDistribution}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {riskDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="border-card-border">
          <CardHeader>
            <CardTitle>Top Accident Clusters</CardTitle>
            <CardDescription>Areas with highest accident frequency and risk scores</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]" data-testid="chart-top-clusters">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={topClusters}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis dataKey="name" tick={{ fontSize: 12 }} angle={-15} textAnchor="end" height={80} />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="accidents" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="border-card-border">
        <CardHeader>
          <CardTitle>Model Performance</CardTitle>
          <CardDescription>Comparison of prediction models and their accuracy metrics</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Model</TableHead>
                  <TableHead className="text-right">Accuracy</TableHead>
                  <TableHead className="text-right">Precision</TableHead>
                  <TableHead className="text-right">Recall</TableHead>
                  <TableHead className="text-right">F1 Score</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {(models || []).map((model, index) => (
                  <TableRow key={index} data-testid={`model-row-${index}`}>
                    <TableCell className="font-medium">{model.modelName}</TableCell>
                    <TableCell className="text-right tabular-nums">{(model.accuracy * 100).toFixed(1)}%</TableCell>
                    <TableCell className="text-right tabular-nums">{(model.precision * 100).toFixed(1)}%</TableCell>
                    <TableCell className="text-right tabular-nums">{(model.recall * 100).toFixed(1)}%</TableCell>
                    <TableCell className="text-right tabular-nums">{(model.f1Score * 100).toFixed(1)}%</TableCell>
                    <TableCell>
                      <Badge
                        variant={model.isActive === 1 ? "default" : "secondary"}
                        data-testid={`model-status-${index}`}
                      >
                        {model.isActive === 1 ? "Active" : "Inactive"}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export function DashboardSkeleton() {
  return (
    <div className="space-y-6">
      <div>
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-4 w-96 mt-2" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[...Array(4)].map((_, i) => (
          <Card key={i} className="border-card-border">
            <CardHeader className="space-y-2">
              <Skeleton className="h-4 w-24" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-8 w-16" />
              <Skeleton className="h-3 w-32 mt-2" />
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
