package main

import (
	"log"
	"net/http"

	"cotex-backend/internal/api"
	"cotex-backend/internal/cost"
	"cotex-backend/internal/decision"
	"cotex-backend/internal/ledger"
	"cotex-backend/internal/policy"
	"cotex-backend/pkg/config"
)

func main() {
	// Load application configuration
	cfg := config.Load()

	// Initialize internal components (dependencies)
	decisionEngine := decision.NewEngine()
	costCalculator := cost.NewCalculator()
	policyEngine := policy.NewEngine()
	appLedger := ledger.NewLedger()

	// Initialize API handlers with dependencies
	apiHandlers := api.NewHandlers(decisionEngine, policyEngine, costCalculator, appLedger)

	// Set up the HTTP server and routes
	mux := http.NewServeMux()
	mux.HandleFunc("/health", apiHandlers.HealthCheckHandler)
	mux.HandleFunc("/v1/decide", apiHandlers.DecideHandler)

	// Start the server
	serverAddr := ":" + cfg.Port
	log.Printf("COTEX Core Backend starting on port %s", cfg.Port)
	log.Printf("Listening on http://0.0.0.0%s", serverAddr)

	err := http.ListenAndServe(serverAddr, mux)
	if err != nil {
		log.Fatalf("Failed to start server: %v", err)
	}
}
