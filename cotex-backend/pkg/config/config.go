package config

import (
	"log"
	"os"
)

// Config holds all configuration for the application.
type Config struct {
	Port string
}

// Load loads configuration from environment variables.
func Load() *Config {
	port := os.Getenv("PORT")
	if port == "" {
		port = "8080" // Default port
		log.Printf("PORT environment variable not set, using default %s", port)
	}

	return &Config{
		Port: port,
	}
}
