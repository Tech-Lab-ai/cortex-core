import type { LedgerEntry } from './types';

// In-memory store for ledger entries
let ledger: LedgerEntry[] = [];

export function addLedgerEntry(entry: Omit<LedgerEntry, 'id' | 'timestamp'>): LedgerEntry {
  const newEntry: LedgerEntry = {
    ...entry,
    id: crypto.randomUUID(),
    timestamp: new Date().toISOString(),
  };
  ledger.unshift(newEntry); // Add to the beginning of the array
  // Keep ledger size manageable, e.g., max 100 entries
  if (ledger.length > 100) {
    ledger = ledger.slice(0, 100);
  }
  return newEntry;
}

export function getLedgerEntries(): LedgerEntry[] {
  return ledger;
}
