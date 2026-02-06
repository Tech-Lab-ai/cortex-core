import { NextResponse } from 'next/server';
import { makeDecision } from '@/lib/decision-engine';
import { checkPolicies } from '@/lib/policy-engine';
import { addLedgerEntry } from '@/lib/ledger';
import { z } from 'zod';

const decideSchema = z.object({
  task: z.string().min(1, { message: 'Task description cannot be empty.' }),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const validation = decideSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { error: 'Invalid request body', details: validation.error.format() },
        { status: 400 }
      );
    }
    
    const { task } = validation.data;

    // 1. Get decision from the engine
    const decisionResult = makeDecision(task);
    
    // 2. Check against policies
    const policyEvaluation = checkPolicies(decisionResult);
    
    // 3. Record in ledger
    const ledgerEntry = addLedgerEntry({
      task,
      ...decisionResult,
      policy_evaluation: policyEvaluation,
    });
    
    return NextResponse.json(ledgerEntry);

  } catch (error) {
    if (error instanceof SyntaxError) {
        return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
    }
    return NextResponse.json(
      { error: 'An unexpected error occurred.' },
      { status: 500 }
    );
  }
}
