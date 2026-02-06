'use client';

import { useState, useEffect, useMemo } from 'react';
import type { LedgerEntry } from '@/lib/types';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { CheckCircle2, XCircle, AlertTriangle } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { cn } from '@/lib/utils';

const decisionIcons = {
  Allow: <CheckCircle2 className="h-5 w-5 text-green-500" />,
  Deny: <XCircle className="h-5 w-5 text-red-500" />,
  Escalate: <AlertTriangle className="h-5 w-5 text-yellow-500" />,
};

const policyEvaluationColors: Record<'Pass' | 'Fail', string> = {
    Pass: 'border-green-300 bg-green-50 text-green-800',
    Fail: 'border-red-300 bg-red-50 text-red-800',
};

const decisionColors = {
  Allow: 'text-green-600',
  Deny: 'text-red-600',
  Escalate: 'text-yellow-600',
};


export function LedgerTable({ initialEntries }: { initialEntries: LedgerEntry[] }) {
  const [entries, setEntries] = useState(initialEntries);

  useEffect(() => {
    const fetchLedger = async () => {
      try {
        const response = await fetch('/v1/ledger');
        if (response.ok) {
          const newEntries = await response.json();
          setEntries(newEntries);
        }
      } catch (error) {
        console.error("Failed to fetch ledger:", error);
      }
    };

    const intervalId = setInterval(fetchLedger, 2000); // Poll every 2 seconds

    return () => clearInterval(intervalId);
  }, []);
  
  const newEntryId = useMemo(() => entries.length > 0 ? entries[0].id : null, [entries]);

  if (entries.length === 0) {
    return (
        <div className="text-center py-10 border-2 border-dashed rounded-lg">
            <p className="text-muted-foreground">No decisions recorded yet.</p>
            <p className="text-sm text-muted-foreground mt-2">Try the "Test Endpoint" form to create a decision.</p>
        </div>
    )
  }

  return (
    <TooltipProvider>
        <div className="w-full overflow-auto rounded-lg border">
            <Table>
                <TableHeader>
                <TableRow>
                    <TableHead className="w-[100px]">Decision</TableHead>
                    <TableHead>Task</TableHead>
                    <TableHead className="text-right">Confidence</TableHead>
                    <TableHead>Policy</TableHead>
                    <TableHead className="text-right">Timestamp</TableHead>
                </TableRow>
                </TableHeader>
                <TableBody>
                {entries.map((entry) => (
                    <TableRow key={entry.id} className={cn(entry.id === newEntryId && 'bg-accent/10 animate-pulse-once')}>
                    <TableCell>
                        <div className="flex items-center gap-2">
                        {decisionIcons[entry.decision]}
                        <span className={`font-medium ${decisionColors[entry.decision]}`}>{entry.decision}</span>
                        </div>
                    </TableCell>
                    <TableCell className="font-medium truncate max-w-xs">
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <span className="cursor-default">{entry.task}</span>
                            </TooltipTrigger>
                            <TooltipContent>
                                <p>{entry.task}</p>
                            </TooltipContent>
                        </Tooltip>
                    </TableCell>
                    <TableCell className="text-right font-mono">{entry.confidence.toFixed(2)}</TableCell>
                    <TableCell>
                        <Badge variant="outline" className={policyEvaluationColors[entry.policy_evaluation]}>
                            {entry.policy_evaluation}
                        </Badge>
                    </TableCell>
                    <TableCell className="text-right text-muted-foreground text-xs">
                        {formatDistanceToNow(new Date(entry.timestamp), { addSuffix: true })}
                    </TableCell>
                    </TableRow>
                ))}
                </TableBody>
            </Table>
        </div>
    </TooltipProvider>
  );
}
