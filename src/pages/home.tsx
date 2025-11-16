import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { AlertTriangle, TrendingUp, MapPin, BarChart3, Shield, Zap } from "lucide-react";
import { Link } from "wouter";
import heroImage from "@assets/generated_images/Urban_traffic_aerial_hero_0a379d53.png";

export default function HomePage() {
  const features = [
    {
      icon: AlertTriangle,
      title: "Accident Hotspot Detection",
      description: "Advanced clustering algorithms identify high-risk areas based on historical accident data, traffic patterns, and environmental factors.",
    },
    {
      icon: TrendingUp,
      title: "ML-Powered Risk Prediction",
      description: "XGBoost-based machine learning models predict accident risk with 94%+ accuracy using real-time traffic, weather, and demographic data.",
    },
    {
      icon: MapPin,
      title: "Interactive Mapping",
      description: "Visualize accident hotspots, road segments, and risk zones on interactive Google Maps with real-time data overlays.",
    },
    {
      icon: BarChart3,
      title: "Comprehensive Analytics",
      description: "Deep insights from traffic sensors, weather conditions, and points of interest to inform safety strategies.",
    },
    {
      icon: Shield,
      title: "Proactive Safety Measures",
      description: "Data-driven recommendations for traffic management, infrastructure improvements, and accident prevention.",
    },
    {
      icon: Zap,
      title: "Real-Time Monitoring",
      description: "Live traffic sensor data and weather updates ensure predictions remain accurate and actionable.",
    },
  ];

  const statistics = [
    { label: "Accidents Analyzed", value: "15,234", icon: AlertTriangle },
    { label: "Hotspots Identified", value: "328", icon: MapPin },
    { label: "Cities Covered", value: "42", icon: BarChart3 },
    { label: "Prediction Accuracy", value: "94.2%", icon: TrendingUp },
  ];

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="h-6 w-6 text-primary" />
            <span className="font-semibold text-lg">SafetyHub</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <a href="#features" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Features
            </a>
            <a href="#statistics" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Impact
            </a>
          </nav>
          <Link href="/login">
            <Button data-testid="button-sign-in">Sign In</Button>
          </Link>
        </div>
      </header>

      <section
        className="relative min-h-[60vh] flex items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
        <div className="relative z-10 max-w-4xl mx-auto px-6 py-20 text-center space-y-6">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
            Transforming Urban Mobility Through Data
          </h1>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto">
            Advanced machine learning and analytics to detect accident hotspots, predict risks, and create safer cities for everyone.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link href="/dashboard">
              <Button size="lg" variant="default" className="bg-primary/90 backdrop-blur-sm hover:bg-primary" data-testid="button-get-started">
                Get Started
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20" data-testid="button-learn-more">
              Learn More
            </Button>
          </div>
        </div>
      </section>

      <section id="features" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold">Powerful Features for Traffic Safety</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Comprehensive tools and analytics to understand, predict, and prevent traffic accidents
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="border-card-border hover-elevate" data-testid={`feature-card-${index}`}>
                  <CardContent className="pt-6 space-y-4">
                    <div className="rounded-lg bg-primary/10 p-3 w-fit">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-xl font-semibold">{feature.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section id="statistics" className="py-20 px-6 bg-card">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold">Making Real Impact</h2>
            <p className="text-muted-foreground text-lg">
              Data-driven insights that save lives and improve urban mobility
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {statistics.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <Card key={index} className="border-card-border text-center hover-elevate">
                  <CardContent className="pt-6 space-y-3">
                    <div className="rounded-lg bg-primary/10 p-3 w-fit mx-auto">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <div className="text-4xl font-bold text-primary tabular-nums" data-testid={`stat-${stat.label.toLowerCase().replace(/\s+/g, '-')}`}>
                      {stat.value}
                    </div>
                    <div className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
                      {stat.label}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold">Ready to Make Your City Safer?</h2>
          <p className="text-lg text-primary-foreground/90">
            Join cities worldwide using data-driven insights to reduce accidents and save lives.
          </p>
          <Link href="/login">
            <Button size="lg" variant="secondary" className="mt-4" data-testid="button-cta-start">
              Start Analyzing Now
            </Button>
          </Link>
        </div>
      </section>

      <footer className="border-t py-8 px-6">
        <div className="max-w-7xl mx-auto text-center text-sm text-muted-foreground">
          <p>&copy; 2024 Urban Mobility & Traffic Safety Platform. Powered by machine learning and real-time data.</p>
        </div>
      </footer>
    </div>
  );
}
