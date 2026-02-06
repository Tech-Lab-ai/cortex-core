import { NextResponse } from 'next/server';
import { getLedgerEntries } from '@/lib/ledger';

export const dynamic = 'force-dynamic';

export async function GET() {
  const entries = getLedgerEntries();
  return NextResponse.json(entries);
}
