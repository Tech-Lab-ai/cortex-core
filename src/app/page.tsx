import { getLedgerEntries } from '@/lib/ledger';
import { getPolicies } from '@/lib/policy-engine';
import { LedgerTable } from '@/components/ledger-table';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Code, Server, ShieldCheck, BookCopy, Beaker } from 'lucide-react';
import { Logo } from '@/components/logo';
import HealthCheck from '@/components/health-check';
import { TestEndpointForm } from '@/components/test-endpoint-form';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const initialLedgerEntries = getLedgerEntries();
  const policies = getPolicies();

  return (
    <div className="min-h-screen bg-background">
      <header className="p-4 border-b bg-card">
        <div className="container mx-auto flex items-center gap-4">
          <Logo className="text-primary" />
          <div>
            <h1 className="text-2xl font-bold text-foreground">COTEX Core Engine</h1>
            <p className="text-muted-foreground">Decision engine with policy validation and ledger</p>
          </div>
          <HealthCheck />
        </div>
      </header>

      <main className="container mx-auto p-4 md:p-8 grid gap-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">API Endpoints</CardTitle>
                    <Code className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="space-y-2">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <Badge variant="outline" className="text-green-600 border-green-200">GET</Badge>
                                <code className="text-sm text-muted-foreground">/health</code>
                            </div>
                        </div>
                         <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <Badge variant="outline" className="text-blue-600 border-blue-200">POST</Badge>
                                <code className="text-sm text-muted-foreground">/v1/decide</code>
                            </div>
                        </div>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <Badge variant="outline" className="text-green-600 border-green-200">GET</Badge>
                                <code className="text-sm text-muted-foreground">/v1/ledger</code>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Active Policies</CardTitle>
                    <ShieldCheck className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                     <div className="space-y-2">
                        <div className="flex items-center justify-between">
                           <span className="text-sm text-muted-foreground">min_confidence</span>
                           <span className="font-mono text-sm font-semibold">{policies.min_confidence}</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-sm text-muted-foreground">max_cost_per_task</span>
                            <span className="font-mono text-sm font-semibold">${policies.max_cost_per_task.toFixed(2)}</span>
                        </div>
                    </div>
                </CardContent>
            </Card>
             <Card className="lg:col-span-1">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Test Endpoint</CardTitle>
                    <Beaker className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                   <TestEndpointForm />
                </CardContent>
            </Card>
        </div>
        
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <BookCopy className="h-6 w-6 text-accent" />
              <div>
                <CardTitle>Decision Ledger</CardTitle>
                <CardDescription>Live log of all decisions made by the engine.</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <LedgerTable initialEntries={initialLedgerEntries} />
          </CardContent>
        </Card>
      </main>
      <footer className="text-center p-4 text-muted-foreground text-sm border-t">
        <p>&copy; {new Date().getFullYear()} COTEX Core Engine. All rights reserved.</p>
      </footer>
    </div>
  );
}
