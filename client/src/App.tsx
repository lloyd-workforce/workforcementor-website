import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import About from "@/pages/about";
import Privacy from "@/pages/privacy";
import Portfolio from "@/pages/portfolio";
import Blueprint, { HostedBlueprint } from "@/pages/blueprint";
import BlueprintReview from "@/pages/blueprint-review";
import SampleBlueprintPage from "@/pages/sample-blueprint";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/about" component={About} />
      <Route path="/portfolio" component={Portfolio} />
      <Route path="/privacy" component={Privacy} />
      <Route path="/blueprint" component={Blueprint} />
      <Route path="/blueprints/:id" component={HostedBlueprint} />
      <Route path="/blueprint-review" component={BlueprintReview} />
      <Route path="/blueprint-review/:id" component={BlueprintReview} />
      <Route path="/sample-blueprint" component={SampleBlueprintPage} />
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
