import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { TrendingUp, AlertTriangle, CheckCircle, Cloud, CloudRain, CloudSnow, CloudFog } from "lucide-react";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export default function RiskPredictionPage() {
  const [vehicles, setVehicles] = useState([2]);
  const [injuries, setInjuries] = useState([0]);
  const [populationDensity, setPopulationDensity] = useState([5000]);
  const [temperature, setTemperature] = useState([20]);
  const [incomeLevel, setIncomeLevel] = useState([50]);
  const [schoolCount, setSchoolCount] = useState([3]);
  const [weather, setWeather] = useState("clear");
  const [predictionResult, setPredictionResult] = useState<any>(null);
  const { toast } = useToast();

  const { data: predictionHistory } = useQuery<any[]>({
    queryKey: ["/api/predictions"],
  });

  const predictMutation = useMutation({
    mutationFn: async (data: any) => {
      const response = await apiRequest("POST", "/api/predictions", data);
      return response.json();
    },
    onSuccess: (data) => {
      setPredictionResult(data);
      queryClient.invalidateQueries({ queryKey: ["/api/predictions"] });
      toast({
        title: "Prediction Complete",
        description: `Risk level: ${data.predictedRiskLevel.toUpperCase()}`,
      });
    },
    onError: (error: any) => {
      toast({
        title: "Prediction Failed",
        description: error.message || "Failed to generate prediction",
        variant: "destructive",
      });
    },
  });

  const weatherOptions = [
    { value: "clear", label: "Clear", icon: Cloud },
    { value: "rain", label: "Rain", icon: CloudRain },
    { value: "snow", label: "Snow", icon: CloudSnow },
    { value: "fog", label: "Fog", icon: CloudFog },
  ];

  const handlePredict = async () => {
    predictMutation.mutate({
      vehiclesInvolved: vehicles[0],
      injuries: injuries[0],
      populationDensity: populationDensity[0],
      temperature: temperature[0],
      incomeLevel: incomeLevel[0],
      schoolCount: schoolCount[0],
      weatherCondition: weather,
    });
  };

  const getRiskColor = (level: string) => {
    switch (level) {
      case "high":
      case "critical":
        return "destructive";
      case "medium":
        return "secondary";
      case "low":
        return "outline";
      default:
        return "outline";
    }
  };

  const getRiskIcon = (level: string) => {
    switch (level) {
      case "high":
      case "critical":
        return AlertTriangle;
      case "medium":
        return TrendingUp;
      case "low":
        return CheckCircle;
      default:
        return TrendingUp;
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Risk Prediction</h1>
        <p className="text-muted-foreground mt-2">ML-powered accident risk assessment based on multiple factors</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3">
          <Card className="border-card-border">
            <CardHeader>
              <CardTitle>Input Parameters</CardTitle>
              <CardDescription>Adjust factors to predict accident risk levels</CardDescription>
            </CardHeader>
            <CardContent className="space-y-8">
              <div className="space-y-6">
                <div className="space-y-4">
                  <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">Traffic Factors</h3>
                  
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="vehicles" className="text-sm font-medium">Vehicles Involved</Label>
                      <span className="text-sm font-semibold tabular-nums" data-testid="value-vehicles">{vehicles[0]}</span>
                    </div>
                    <Slider
                      id="vehicles"
                      min={1}
                      max={10}
                      step={1}
                      value={vehicles}
                      onValueChange={setVehicles}
                      data-testid="slider-vehicles"
                    />
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="injuries" className="text-sm font-medium">Expected Injuries</Label>
                      <span className="text-sm font-semibold tabular-nums" data-testid="value-injuries">{injuries[0]}</span>
                    </div>
                    <Slider
                      id="injuries"
                      min={0}
                      max={20}
                      step={1}
                      value={injuries}
                      onValueChange={setInjuries}
                      data-testid="slider-injuries"
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">Environmental Factors</h3>
                  
                  <div className="space-y-3">
                    <Label htmlFor="weather" className="text-sm font-medium">Weather Condition</Label>
                    <Select value={weather} onValueChange={setWeather}>
                      <SelectTrigger id="weather" data-testid="select-weather">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {weatherOptions.map((option) => {
                          const Icon = option.icon;
                          return (
                            <SelectItem key={option.value} value={option.value}>
                              <div className="flex items-center gap-2">
                                <Icon className="h-4 w-4" />
                                {option.label}
                              </div>
                            </SelectItem>
                          );
                        })}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="temperature" className="text-sm font-medium">Temperature (°C)</Label>
                      <span className="text-sm font-semibold tabular-nums" data-testid="value-temperature">{temperature[0]}°C</span>
                    </div>
                    <Slider
                      id="temperature"
                      min={-10}
                      max={45}
                      step={1}
                      value={temperature}
                      onValueChange={setTemperature}
                      data-testid="slider-temperature"
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">Demographics</h3>
                  
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="density" className="text-sm font-medium">Population Density (per km²)</Label>
                      <span className="text-sm font-semibold tabular-nums" data-testid="value-density">{populationDensity[0].toLocaleString()}</span>
                    </div>
                    <Slider
                      id="density"
                      min={100}
                      max={20000}
                      step={100}
                      value={populationDensity}
                      onValueChange={setPopulationDensity}
                      data-testid="slider-density"
                    />
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="income" className="text-sm font-medium">Income Level ($K)</Label>
                      <span className="text-sm font-semibold tabular-nums" data-testid="value-income">${incomeLevel[0]}K</span>
                    </div>
                    <Slider
                      id="income"
                      min={20}
                      max={150}
                      step={5}
                      value={incomeLevel}
                      onValueChange={setIncomeLevel}
                      data-testid="slider-income"
                    />
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="schools" className="text-sm font-medium">Nearby Schools</Label>
                      <span className="text-sm font-semibold tabular-nums" data-testid="value-schools">{schoolCount[0]}</span>
                    </div>
                    <Slider
                      id="schools"
                      min={0}
                      max={20}
                      step={1}
                      value={schoolCount}
                      onValueChange={setSchoolCount}
                      data-testid="slider-schools"
                    />
                  </div>
                </div>
              </div>

              <Button
                onClick={handlePredict}
                disabled={predictMutation.isPending}
                size="lg"
                className="w-full"
                data-testid="button-predict"
              >
                {predictMutation.isPending ? "Analyzing..." : "Predict Risk Level"}
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2">
          <Card className="border-card-border sticky top-6">
            <CardHeader>
              <CardTitle>Prediction Result</CardTitle>
              <CardDescription>ML model analysis and confidence scores</CardDescription>
            </CardHeader>
            <CardContent>
              {!predictionResult ? (
                <div className="text-center py-12 space-y-3">
                  <TrendingUp className="h-12 w-12 text-muted-foreground mx-auto" />
                  <p className="text-sm text-muted-foreground">Adjust parameters and click "Predict Risk Level" to see results</p>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="text-center space-y-3">
                    {(() => {
                      const Icon = getRiskIcon(predictionResult.predictedRiskLevel);
                      return (
                        <div className="inline-flex items-center justify-center rounded-full bg-primary/10 p-4">
                          <Icon className="h-12 w-12 text-primary" />
                        </div>
                      );
                    })()}
                    <div>
                      <Badge
                        variant={getRiskColor(predictionResult.predictedRiskLevel)}
                        className="text-lg px-4 py-1"
                        data-testid="badge-risk-level"
                      >
                        {predictionResult.predictedRiskLevel.toUpperCase()} RISK
                      </Badge>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium">Risk Probability</span>
                        <span className="text-sm font-semibold tabular-nums" data-testid="value-probability">
                          {(predictionResult.riskProbability * 100).toFixed(1)}%
                        </span>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full bg-primary transition-all"
                          style={{ width: `${predictionResult.riskProbability * 100}%` }}
                        />
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium">Confidence Score</span>
                        <span className="text-sm font-semibold tabular-nums" data-testid="value-confidence">
                          {(predictionResult.confidenceScore * 100).toFixed(1)}%
                        </span>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full bg-green-600 transition-all"
                          style={{ width: `${predictionResult.confidenceScore * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t text-xs text-muted-foreground">
                    <p>Model: XGBoost v2.3</p>
                    <p className="mt-1">Powered by machine learning analysis</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      <Card className="border-card-border">
        <CardHeader>
          <CardTitle>Prediction History</CardTitle>
          <CardDescription>Recent risk assessments and their outcomes</CardDescription>
        </CardHeader>
        <CardContent>
          {!predictionHistory || predictionHistory.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-muted-foreground">No predictions yet. Make your first prediction above!</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date & Time</TableHead>
                    <TableHead>Risk Level</TableHead>
                    <TableHead className="text-right">Probability</TableHead>
                    <TableHead className="text-right">Confidence</TableHead>
                    <TableHead>Vehicles</TableHead>
                    <TableHead>Weather</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {predictionHistory.slice(0, 10).map((prediction) => (
                    <TableRow key={prediction.id} data-testid={`history-row-${prediction.id}`}>
                      <TableCell className="font-medium tabular-nums">
                        {new Date(prediction.createdAt).toLocaleString()}
                      </TableCell>
                      <TableCell>
                        <Badge variant={getRiskColor(prediction.predictedRiskLevel)} data-testid={`history-risk-${prediction.id}`}>
                          {prediction.predictedRiskLevel}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right tabular-nums">{(prediction.riskProbability * 100).toFixed(1)}%</TableCell>
                      <TableCell className="text-right tabular-nums">{(prediction.confidenceScore * 100).toFixed(1)}%</TableCell>
                      <TableCell className="tabular-nums">{prediction.vehiclesInvolved}</TableCell>
                      <TableCell className="capitalize">{prediction.weatherCondition}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
