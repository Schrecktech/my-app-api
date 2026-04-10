# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.1.0] - 2026-04-10

### Added

- Hono framework with Zod OpenAPI for type-safe, auto-documented endpoints
- Read-only endpoints: profile, activity (messages, transactions, security), settings, languages
- OpenAPI 3.1 spec auto-generated at `/api/v1/openapi.json`
- Health check endpoint at `/health`
- Local dev server with hot reload via tsx
- ADR-0000: Use ADRs
- ADR-0001: Hono + Zod OpenAPI framework choice
- ADR-0002: Separate repo from mobile app
- AGENTS.md for AI agent context
- Conventional Commits, Keep a Changelog, Semantic Versioning standards
