import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Shield, MapPin, TrendingUp, BarChart3 } from "lucide-react";
import { SiGoogle } from "react-icons/si";

export default function LoginPage() {
  const handleGoogleLogin = () => {
    window.location.href = "/api/auth/google";
  };

  const features = [
    {
      icon: MapPin,
      title: "Hotspot Detection",
      description: "Identify accident-prone areas with advanced clustering algorithms",
    },
    {
      icon: TrendingUp,
      title: "Risk Prediction",
      description: "ML-powered forecasting for proactive traffic safety measures",
    },
    {
      icon: BarChart3,
      title: "Data Analytics",
      description: "Comprehensive insights from traffic sensors and weather data",
    },
    {
      icon: Shield,
      title: "Safety First",
      description: "Evidence-based strategies to reduce accidents and save lives",
    },
  ];

  const statistics = [
    { label: "Accidents Analyzed", value: "15,234" },
    { label: "Hotspots Identified", value: "328" },
    { label: "Cities Covered", value: "42" },
    { label: "Model Accuracy", value: "94.2%" },
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center space-y-2">
            <div className="flex items-center justify-center mb-4">
              <Shield className="h-12 w-12 text-primary" />
            </div>
            <h1 className="text-3xl font-bold tracking-tight">Urban Mobility & Traffic Safety</h1>
            <p className="text-muted-foreground">Advanced accident hotspot detection and risk prediction platform</p>
          </div>

          <Card className="border-card-border">
            <CardHeader className="space-y-1">
              <CardTitle className="text-2xl font-semibold text-center">Sign in to continue</CardTitle>
              <CardDescription className="text-center">
                Use your Google account to access the platform
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button
                onClick={handleGoogleLogin}
                size="lg"
                className="w-full"
                data-testid="button-google-login"
              >
                <SiGoogle className="mr-2 h-5 w-5" />
                Continue with Google
              </Button>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="border-card-border hover-elevate">
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-3">
                      <div className="rounded-lg bg-primary/10 p-2 flex-shrink-0">
                        <Icon className="h-5 w-5 text-primary" />
                      </div>
                      <div className="space-y-1">
                        <h3 className="font-medium text-sm">{feature.title}</h3>
                        <p className="text-xs text-muted-foreground leading-relaxed">{feature.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>

      <div className="border-t bg-card">
        <div className="max-w-6xl mx-auto px-6 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {statistics.map((stat, index) => (
              <div key={index} className="text-center space-y-1">
                <div className="text-2xl md:text-3xl font-bold text-primary tabular-nums" data-testid={`stat-${stat.label.toLowerCase().replace(/\s+/g, '-')}`}>
                  {stat.value}
                </div>
                <div className="text-xs md:text-sm text-muted-foreground font-medium uppercase tracking-wide">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
