# ADR-0003: Authentication with AWS Cognito

**Status:** Accepted
**Date:** 2026-04-10

## Context

The API needs authentication to protect user-specific endpoints (profile, activity, settings). Requirements:
- Email/password signup and login
- Google Sign-In
- Apple Sign-In (required by App Store if any social login is offered)
- OIDC-compliant tokens
- Low cost at low traffic
- Standard JWTs so the API stays cloud-agnostic

## Decision

Use **AWS Cognito User Pools** for authentication. The mobile app authenticates via Cognito, receives JWTs, and sends them to the API. The Hono API validates JWTs using standard OIDC verification — no AWS SDK dependency in the API layer.

### Authentication Flow

```
Mobile App                    Cognito                     API
    |                            |                         |
    |-- Sign in (email/Google/Apple) -->|                  |
    |<-- JWT (id_token + access_token) -|                  |
    |                            |                         |
    |-- GET /api/v1/profile ---->|                         |
    |   Authorization: Bearer <token>   ----------------->|
    |                            |     validate JWT via    |
    |                            |     Cognito JWKS        |
    |<---------------------------------------- 200 JSON --|
```

### Identity Providers

| Provider | Type | Configuration |
|----------|------|--------------|
| Email/password | Cognito native | Built into user pool |
| Google | OAuth2 federation | Google Cloud Console OAuth client → Cognito |
| Apple | OAuth2 federation | Apple Developer Sign In credentials → Cognito |

All providers issue the same Cognito JWT format. The API treats all tokens identically.

### Route Protection

```
Public (no auth):
  GET /health
  GET /api/v1/openapi.json
  GET /api/v1/settings/languages

Protected (JWT required):
  GET /api/v1/profile
  GET /api/v1/activity/*
  GET /api/v1/settings
```

### JWT Validation in Hono

Middleware validates the `Authorization: Bearer <token>` header by:
1. Fetching Cognito's JWKS (JSON Web Key Set) from the well-known endpoint (cached)
2. Verifying the token signature, expiration, and audience
3. Extracting the user's `sub` (Cognito user ID) for downstream use

This uses standard OIDC/JWT verification — no AWS SDK needed. If Cognito is replaced later, only the JWKS URL and audience change.

### Mobile App Integration

The app uses `amazon-cognito-identity-js` or `@aws-amplify/auth` (Amplify Auth standalone) for:
- Email/password registration with verification
- Google/Apple federated sign-in
- Token storage and automatic refresh
- Sign out (token revocation)

### Cognito Configuration

| Setting | Value |
|---------|-------|
| User pool | One pool for all users |
| App client | Public client (no secret — mobile app) |
| OAuth flows | Authorization code with PKCE |
| Token expiry | Access: 1 hour, Refresh: 30 days |
| MFA | Optional (can enable later) |
| Email verification | Required |
| Password policy | Cognito defaults (8+ chars, mixed case, numbers, symbols) |

### Cost

Cognito free tier: 50,000 monthly active users. Beyond that, $0.0055/MAU. At MVP scale, this is $0.

## Future Path: Self-Service OIDC

The current design supports admin-configured OIDC providers (add via Cognito console or IaC). For future self-service OIDC where end users bring their own identity provider:

1. **Near-term:** Lambda function registers OIDC providers in Cognito via admin API on user request. Limited to ~300 providers per user pool.
2. **Long-term:** If scale demands it, add Ory Hydra (Apache 2.0) as a federation layer in front of Cognito, supporting unlimited dynamic OIDC providers.

This is backlogged until there's user demand.

## Consequences

- Three sign-in methods available from launch (email, Google, Apple)
- API validates standard JWTs — no AWS lock-in at the API layer
- Cognito handles the hard parts: password hashing, token refresh, MFA, account recovery
- Free at MVP scale (50K MAU)
- Mobile app needs Cognito/Amplify SDK for auth flows
- App Store requirement satisfied (Apple Sign-In included when Google is offered)
- Self-service OIDC is a documented future path, not blocked by this decision
