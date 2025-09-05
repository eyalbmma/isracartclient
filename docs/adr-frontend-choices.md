# ADR: Frontend Architecture Choices

## Context
The app must provide a React TS client with centralized API access and real-time updates, aligned with a backend exposing REST endpoints and a SignalR hub.

## Decision
- Use Axios as a single, centralized HTTP client with request/response interceptors.
- Use Redux Toolkit for UI state (filters/dialogs/auth token) and typed hooks.
- Use SignalR client (`@microsoft/signalr`) with auto-reconnect for real-time events.
- Provide loading and error states for all network operations; ensure basic a11y.

## Consequences
- Consistent auth and error normalization via Axios interceptors.
- Predictable UI state management and testable reducers/selectors.
- Real-time UX without tying the connection to component lifecycles.
- Clear separation of concerns: `api/`, `features/`, `services/`, `types/`, `app/`.

## Alternatives Considered
- Fetch + custom wrappers (more boilerplate, weaker interceptor story).
- Context-only state (less structured for larger UI state and testing).
- WebSockets directly (more manual reconnect/serialization work than SignalR).

