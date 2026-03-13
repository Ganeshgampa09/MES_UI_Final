import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Beaker,
  Activity,
  AlertTriangle,
  TrendingUp,
  Lightbulb,
  ArrowRight,
  CheckCircle,
  BarChart3,
  Shield,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import LandingFooter from "@/components/LandingFooter";

const features = [
  {
    icon: Activity,
    title: "Real-Time Monitoring",
    description:
      "Track batch progress through Granulation, Compression, and Coating stages with live input/output weight monitoring.",
  },
  {
    icon: AlertTriangle,
    title: "Anomaly Detection",
    description:
      "AI-powered detection of capping, sticking, weight variation, and other deviations with severity classification.",
  },
  {
    icon: TrendingUp,
    title: "Predictive Forecasting",
    description:
      "14-30 day wastage predictions with confidence intervals and material shortage risk assessment.",
  },
  {
    icon: Lightbulb,
    title: "Smart Recommendations",
    description:
      "SOP-aligned corrective actions, maintenance alerts, and process optimization suggestions.",
  },
];

const benefits = [
  "Reduce material wastage by up to 35%",
  "Detect anomalies before they impact production",
  "Improve operator and machine efficiency",
  "Ensure regulatory compliance with audit trails",
  "Data-driven decision making with AI insights",
];

export default function LandingPage() {
  const [demoFormOpen, setDemoFormOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
              <Beaker className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold">MES Pipelines</span>
          </div>

          <div className="hidden items-center gap-6 md:flex">
            <a href="#features" className="text-sm text-muted-foreground hover:text-foreground">
              Features
            </a>
            <a href="#about" className="text-sm text-muted-foreground hover:text-foreground">
              About
            </a>
            <a href="#benefits" className="text-sm text-muted-foreground hover:text-foreground">
              Benefits
            </a>
            <div className="flex items-center gap-3">
            <Button variant="ghost" asChild>
              <Link to="/login">Sign In</Link>
            </Button>
            {/* <Button asChild>
              <Link to="/dashboard">Get Started</Link>
            </Button> */}
          </div>
          </div>

           
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 md:py-32">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,hsl(var(--primary)/0.1),transparent_50%)]" />
        
        <div className="container mx-auto px-4 text-center">
          <div className="mx-auto max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border bg-muted/50 px-4 py-1.5">
              <Zap className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium">AI-Powered Intelligence</span>
            </div>

            <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-5xl">
               AI-Powered{" "}
              <span className="text-primary">MES Intelligence and Wastage monitoring</span>
            </h1>

            <p className="mb-8 text-lg text-muted-foreground md:text-xl">
              Real-time anomaly detection, predictive forecasting, and AI-driven
              recommendations for your solid dosage manufacturing operations.
            </p>

            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button size="lg" asChild>
                <Link to="/dashboard">
                  Start Monitoring
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              
              <Dialog open={demoFormOpen} onOpenChange={setDemoFormOpen}>
                <DialogTrigger asChild>
                  <Button size="lg" variant="outline">
                    Request Demo
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Request a Demo</DialogTitle>
                    <DialogDescription>
                      Fill out the form below and our team will contact you shortly.
                    </DialogDescription>
                  </DialogHeader>
                  <form className="space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="name">Name</Label>
                        <Input id="name" placeholder="John Doe" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="company">Company</Label>
                        <Input id="company" placeholder="Pharma Corp" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" type="email" placeholder="john@example.com" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="message">Message</Label>
                      <Textarea
                        id="message"
                        placeholder="Tell us about your manufacturing operations..."
                        rows={3}
                      />
                    </div>
                    <Button type="submit" className="w-full">
                      Submit Request
                    </Button>
                  </form>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="border-t bg-muted/30 py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold">Powerful Features</h2>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              Everything you need to monitor, analyze, and optimize your production
              manufacturing process.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => (
              <Card key={feature.title} className="border-0 bg-card shadow-sm">
                <CardHeader>
                  <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-sm">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <h2 className="mb-4 text-3xl font-bold">
                Built for production excellence and waste management
              </h2>
              <p className="mb-6 text-muted-foreground">
                MES Pipelines is designed specifically for solid dosage manufacturing
                operations. Our platform integrates seamlessly with your existing
                processes to provide real-time visibility into every stage of
                production.
              </p>
              <div className="space-y-4">
                {[
                  { icon: BarChart3, text: "Comprehensive batch analytics" },
                  { icon: Shield, text: "GMP-compliant data tracking" },
                  { icon: Zap, text: "Instant anomaly notifications" },
                ].map((item) => (
                  <div key={item.text} className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                      <item.icon className="h-4 w-4 text-primary" />
                    </div>
                    <span className="font-medium">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="aspect-video overflow-hidden rounded-xl border bg-gradient-to-br from-primary/5 to-primary/10 p-8">
                <div className="grid grid-cols-3 gap-4">
                  <div className="rounded-lg bg-card p-4 shadow-sm">
                    <div className="mb-2 text-xs text-muted-foreground">Granulation</div>
                    <div className="text-2xl font-bold text-status-success">98.2%</div>
                  </div>
                  <div className="rounded-lg bg-card p-4 shadow-sm">
                    <div className="mb-2 text-xs text-muted-foreground">Compression</div>
                    <div className="text-2xl font-bold text-status-warning">95.8%</div>
                  </div>
                  <div className="rounded-lg bg-card p-4 shadow-sm">
                    <div className="mb-2 text-xs text-muted-foreground">Coating</div>
                    <div className="text-2xl font-bold text-status-success">97.1%</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="border-t bg-muted/30 py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-4 text-3xl font-bold">Why Choose MES Pipelines?</h2>
            <p className="mb-8 text-muted-foreground">
              Join leading manufacturers who trust MES Pipelines to
              optimize their production and reduce wastage.
            </p>

            <div className="grid gap-4 text-left sm:grid-cols-2">
              {benefits.map((benefit) => (
                <div
                  key={benefit}
                  className="flex items-center gap-3 rounded-lg border bg-card p-4"
                >
                  <CheckCircle className="h-5 w-5 shrink-0 text-status-success" />
                  <span className="text-sm font-medium">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-2xl rounded-2xl bg-primary p-8 text-center text-primary-foreground md:p-12">
            <h2 className="mb-4 text-2xl font-bold md:text-3xl">
              Ready to Optimize Your Manufacturing?
            </h2>
            <p className="mb-6 opacity-90">
              Start monitoring your production in minutes. No complex setup required.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button
                size="lg"
                variant="secondary"
                className="bg-primary-foreground text-primary hover:bg-primary-foreground/90"
                asChild
              >
                <Link to="/dashboard">Get Started Free</Link>
              </Button>
              <Button
                size="lg"
                // variant=""
                className="border border-primary text-primary-foreground hover:bg-primary-foreground/10"
                onClick={() => setDemoFormOpen(true)}
              >
                Schedule Demo
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer>
        {/* <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 md:flex-row">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-md bg-primary">
              <Beaker className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="font-semibold">PharmWatch</span>
          </div>
          <p className="text-sm text-muted-foreground">
            © 2024 PharmWatch. All rights reserved.
          </p>
        </div> */}

        <LandingFooter/>
      </footer>
    </div>
  );
}
