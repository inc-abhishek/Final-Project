import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { MapPin, Search, Filter, ArrowUpDown } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function HotspotsPage() {
  const [severityFilter, setSeverityFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const { data: clusters, isLoading: clustersLoading } = useQuery<any[]>({
    queryKey: ["/api/clusters"],
  });

  const { data: roadSegments, isLoading: segmentsLoading } = useQuery<any[]>({
    queryKey: ["/api/road-segments"],
  });

  if (clustersLoading || segmentsLoading) {
    return <HotspotsSkeleton />;
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical":
        return "destructive";
      case "high":
        return "default";
      case "medium":
        return "secondary";
      case "low":
        return "outline";
      default:
        return "outline";
    }
  };

  const filteredClusters = (clusters || []).filter((cluster) => {
    const matchesSeverity = severityFilter === "all" || cluster.severity === severityFilter;
    const matchesSearch = cluster.clusterName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSeverity && matchesSearch;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Accident Hotspots</h1>
        <p className="text-muted-foreground mt-2">Identify and analyze high-risk accident zones</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search clusters..."
            className="pl-9"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            data-testid="input-search-clusters"
          />
        </div>
        <Select value={severityFilter} onValueChange={setSeverityFilter}>
          <SelectTrigger className="w-full sm:w-48" data-testid="select-severity-filter">
            <Filter className="h-4 w-4 mr-2" />
            <SelectValue placeholder="Filter by severity" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Severities</SelectItem>
            <SelectItem value="critical">Critical</SelectItem>
            <SelectItem value="high">High</SelectItem>
            <SelectItem value="medium">Medium</SelectItem>
            <SelectItem value="low">Low</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3">
          <Card className="border-card-border h-[500px]">
            <CardHeader>
              <CardTitle>Interactive Map</CardTitle>
              <CardDescription>Hotspot locations and severity zones</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[380px] bg-muted rounded-lg flex items-center justify-center" data-testid="map-container">
                <div className="text-center space-y-2">
                  <MapPin className="h-12 w-12 text-muted-foreground mx-auto" />
                  <p className="text-sm text-muted-foreground">Google Maps integration available with API key</p>
                  <p className="text-xs text-muted-foreground">Showing {filteredClusters.length} hotspot clusters</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-lg font-semibold">Hotspot Clusters ({filteredClusters.length})</h3>
          <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2">
            {filteredClusters.map((cluster) => (
              <Card key={cluster.id} className="border-card-border hover-elevate" data-testid={`cluster-card-${cluster.id}`}>
                <CardContent className="pt-6 space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="space-y-1 flex-1">
                      <h4 className="font-semibold">{cluster.clusterName}</h4>
                      <p className="text-sm text-muted-foreground">
                        {cluster.accidentCount} accidents · {Math.round(cluster.radius)}m radius
                      </p>
                    </div>
                    <Badge variant={getSeverityColor(cluster.severity)} data-testid={`cluster-severity-${cluster.id}`}>
                      {cluster.severity}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Risk Score</span>
                    <span className="font-semibold tabular-nums">{Math.round(cluster.riskScore)}/100</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary transition-all"
                      style={{ width: `${cluster.riskScore}%` }}
                    />
                  </div>
                </CardContent>
              </Card>
            ))}
            {filteredClusters.length === 0 && (
              <div className="text-center py-8">
                <p className="text-muted-foreground">No clusters found matching your filters</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <Card className="border-card-border">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Road Segments</CardTitle>
              <CardDescription>Detailed analysis of high-risk road sections</CardDescription>
            </div>
            <Button variant="outline" size="sm" data-testid="button-sort-segments">
              <ArrowUpDown className="h-4 w-4 mr-2" />
              Sort
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Road Segment</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead className="text-right">Length (km)</TableHead>
                  <TableHead className="text-right">Speed Limit</TableHead>
                  <TableHead className="text-right">Accidents</TableHead>
                  <TableHead>Risk Level</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {(roadSegments || []).map((segment) => (
                  <TableRow key={segment.id} className="hover-elevate" data-testid={`segment-row-${segment.id}`}>
                    <TableCell className="font-medium">{segment.name}</TableCell>
                    <TableCell className="capitalize">{segment.roadType}</TableCell>
                    <TableCell className="text-right tabular-nums">{segment.length.toFixed(1)}</TableCell>
                    <TableCell className="text-right tabular-nums">{segment.speedLimit} km/h</TableCell>
                    <TableCell className="text-right tabular-nums">{segment.accidentCount}</TableCell>
                    <TableCell>
                      <Badge variant={getSeverityColor(segment.riskLevel)} data-testid={`segment-risk-${segment.id}`}>
                        {segment.riskLevel}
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

export function HotspotsSkeleton() {
  return (
    <div className="space-y-6">
      <div>
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-4 w-96 mt-2" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3">
          <Card className="border-card-border h-[500px]">
            <CardContent className="pt-6">
              <Skeleton className="h-full w-full" />
            </CardContent>
          </Card>
        </div>
        <div className="lg:col-span-2 space-y-3">
          {[...Array(4)].map((_, i) => (
            <Skeleton key={i} className="h-32 w-full" />
          ))}
        </div>
      </div>
    </div>
  );
}
