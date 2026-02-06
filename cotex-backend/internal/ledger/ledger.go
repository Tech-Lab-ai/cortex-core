package ledger

import (
	"crypto/rand"
	"encoding/hex"
	"sync"
	"time"

	"cotex-backend/internal/models"
)

// Ledger provides a thread-safe, in-memory store for all decisions.
type Ledger struct {
	mu      sync.Mutex
	entries []models.LedgerEntry
}

// NewLedger creates an empty ledger.
func NewLedger() *Ledger {
	return &Ledger{
		entries: make([]models.LedgerEntry, 0),
	}
}

// generateID creates a new cryptographically secure random ID.
func generateID() string {
	bytes := make([]byte, 16)
	if _, err := rand.Read(bytes); err != nil {
		// This is highly unlikely to fail.
		return "error_generating_id"
	}
	return hex.EncodeToString(bytes)
}


// RecordDecision adds a new entry to the ledger.
// It generates a unique ID and timestamp for the entry.
func (l *Ledger) RecordDecision(task string, decision models.Decision, confidence, cost float64, qualityScore int) models.LedgerEntry {
	l.mu.Lock()
	defer l.mu.Unlock()

	entry := models.LedgerEntry{
		ID:           "decision_" + generateID(),
		Task:         task,
		Decision:     decision,
		Confidence:   confidence,
		Cost:         cost,
		QualityScore: qualityScore,
		Timestamp:    time.Now().UTC(),
	}

	// Prepend to keep the most recent entries first.
	l.entries = append([]models.LedgerEntry{entry}, l.entries...)

	// Trim the ledger to a manageable size.
	const maxLedgerSize = 1000
	if len(l.entries) > maxLedgerSize {
		l.entries = l.entries[:maxLedgerSize]
	}

	return entry
}

// GetAllEntries returns a copy of all current ledger entries.
func (l *Ledger) GetAllEntries() []models.LedgerEntry {
	l.mu.Lock()
	defer l.mu.Unlock()

	// Return a copy to prevent race conditions on the slice.
	entriesCopy := make([]models.LedgerEntry, len(l.entries))
	copy(entriesCopy, l.entries)
	return entriesCopy
}
