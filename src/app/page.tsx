import { Button } from '@/components/ui/button';
import { Logo } from '@/components/logo';
import { ArrowRight, Cpu, FileJson, ShieldCheck, Server, Globe, GitBranch, Scale } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="bg-background text-foreground font-body">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex h-14 max-w-screen-2xl items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Logo className="h-6 w-6 text-primary" />
            <span className="font-bold text-lg">COTEX</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <Link href="#" className="text-muted-foreground transition-colors hover:text-foreground">
              Docs
            </Link>
            <Link href="#" className="text-muted-foreground transition-colors hover:text-foreground">
              API
            </Link>
            <Link href="#" className="text-muted-foreground transition-colors hover:text-foreground">
              Company
            </Link>
          </nav>
           <Button size="sm" asChild>
              <Link href="#">Get API Access</Link>
          </Button>
        </div>
      </header>

      <main className="container mx-auto max-w-screen-lg px-4">
        {/* Hero Section */}
        <section className="py-24 text-center md:py-32 lg:py-48">
          <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
            Decision-Grade AI Infrastructure
          </h1>
          <p className="mx-auto mt-6 max-w-[700px] text-muted-foreground md:text-xl">
            Deterministic decisions, confidence scoring, and automated governance — built for autonomous systems that operate at scale.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Button size="lg" asChild>
                <Link href="#">Read the Docs</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
                <Link href="#">Get API Access</Link>
            </Button>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="py-16">
           <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">How It Works</h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              COTEX provides a simple, deterministic API for executing tasks with built-in confidence scoring, quality control, and automated governance.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4 md:gap-8 text-sm md:text-base">
            <div className="rounded-lg bg-card p-4 text-center shadow-sm border">Agent / System</div>
            <ArrowRight className="h-6 w-6 text-muted-foreground shrink-0" />
            <div className="rounded-lg bg-primary/10 border border-primary/20 p-4 text-center text-primary font-semibold">COTEX API</div>
            <ArrowRight className="h-6 w-6 text-muted-foreground shrink-0" />
            <div className="rounded-lg bg-card p-4 text-center shadow-sm border">Decision Engine</div>
            <ArrowRight className="h-6 w-6 text-muted-foreground shrink-0" />
            <div className="rounded-lg bg-card p-4 text-center shadow-sm border">Quality Layer</div>
             <ArrowRight className="h-6 w-6 text-muted-foreground shrink-0" />
            <div className="rounded-lg bg-card p-4 text-center shadow-sm border">Decision + Confidence</div>
          </div>
        </section>

        {/* Core Principles Section */}
        <section className="py-16 md:py-24">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Built for Reliability</h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
                Core principles that guide the COTEX infrastructure.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
             <div className="rounded-lg border bg-card p-6">
                <Cpu className="h-8 w-8 mb-4 text-primary"/>
                <h3 className="text-lg font-bold">AI-first</h3>
                <p className="mt-2 text-muted-foreground">Automation by default. Designed for autonomous execution without human intervention.</p>
            </div>
             <div className="rounded-lg border bg-card p-6">
                <FileJson className="h-8 w-8 mb-4 text-primary"/>
                <h3 className="text-lg font-bold">Deterministic Outputs</h3>
                <p className="mt-2 text-muted-foreground">No ambiguity. Get predictable, structured results you can build systems on.</p>
            </div>
            <div className="rounded-lg border bg-card p-6">
                <ShieldCheck className="h-8 w-8 mb-4 text-primary"/>
                <h3 className="text-lg font-bold">Confidence-Aware</h3>
                <p className="mt-2 text-muted-foreground">Every decision is accompanied by a confidence score for risk management.</p>
            </div>
             <div className="rounded-lg border bg-card p-6">
                <Server className="h-8 w-8 mb-4 text-primary"/>
                <h3 className="text-lg font-bold">Infrastructure Mindset</h3>
                <p className="mt-2 text-muted-foreground">Not a consumer product. Built for performance, reliability, and scale.</p>
            </div>
            <div className="rounded-lg border bg-card p-6">
                <Scale className="h-8 w-8 mb-4 text-primary"/>
                <h3 className="text-lg font-bold">Automated Governance</h3>
                <p className="mt-2 text-muted-foreground">Embed policy and compliance checks directly into the decision-making process.</p>
            </div>
            <div className="rounded-lg border bg-card p-6">
                <Globe className="h-8 w-8 mb-4 text-primary"/>
                <h3 className="text-lg font-bold">Global-Ready</h3>
                <p className="mt-2 text-muted-foreground">API-based and borderless by design, ready for systems that operate worldwide.</p>
            </div>
          </div>
        </section>
        
        {/* Status Section */}
         <section className="py-16 md:py-24 text-center">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Project Status</h2>
             <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              COTEX is currently in active development. Interfaces, schemas and internal components may change.
            </p>
            <div className="mt-6">
                <div className="inline-flex items-center gap-2 rounded-full bg-card border px-4 py-1.5 text-sm font-medium">
                    <GitBranch className="h-4 w-4 text-yellow-400" />
                    <span>Early Development / Alpha</span>
                </div>
            </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t">
        <div className="container mx-auto flex flex-col items-center justify-between gap-4 py-8 text-sm text-muted-foreground md:h-20 md:flex-row">
            <div className="flex items-center gap-2">
                 <Logo className="h-5 w-5" />
                 <span>COTEX</span>
            </div>
            <p className="text-center">&copy; {new Date().getFullYear()} COTEX. All rights reserved.</p>
            <div className="flex items-center gap-4">
                <Link href="#" className="transition-colors hover:text-foreground">
                    Terms of Service
                </Link>
                <Link href="#" className="transition-colors hover:text-foreground">
                    Privacy Policy
                </Link>
            </div>
        </div>
      </footer>
    </div>
  );
}
