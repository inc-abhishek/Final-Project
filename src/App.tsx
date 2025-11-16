import { Switch, Route, Redirect } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider, useQuery } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import LoginPage from "@/pages/login";
import HomePage from "@/pages/home";
import DashboardPage from "@/pages/dashboard";
import HotspotsPage from "@/pages/hotspots";
import RiskPredictionPage from "@/pages/risk-prediction";
import Layout from "@/components/layout";

function Router() {
  const { data: user, isLoading } = useQuery({
    queryKey: ["/api/auth/user"],
    retry: false,
    staleTime: Infinity,
  });

  const isAuthenticated = !!user;

  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-primary border-r-transparent"></div>
        <p className="mt-2 text-muted-foreground">Loading...</p>
      </div>
    </div>;
  }

  return (
    <Switch>
      <Route path="/" component={HomePage} />
      <Route path="/login" component={LoginPage} />
      
      {isAuthenticated ? (
        <>
          <Route path="/dashboard">
            <Layout user={user}>
              <DashboardPage />
            </Layout>
          </Route>
          <Route path="/hotspots">
            <Layout user={user}>
              <HotspotsPage />
            </Layout>
          </Route>
          <Route path="/risk-prediction">
            <Layout user={user}>
              <RiskPredictionPage />
            </Layout>
          </Route>
        </>
      ) : (
        <>
          <Route path="/dashboard">
            <Redirect to="/login" />
          </Route>
          <Route path="/hotspots">
            <Redirect to="/login" />
          </Route>
          <Route path="/risk-prediction">
            <Redirect to="/login" />
          </Route>
        </>
      )}
      
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
