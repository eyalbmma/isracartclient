# Isracart Client — React + Vite + TypeScript

This repository contains the **client-side** implementation for the Isracard Tech Lead assessment.  
It is a standalone React application that talks to a backend API (not part of this repo).

## Quick Start

### Prerequisites
- Node.js 18+ (recommended 20+)
- npm

### 1) Clone
```bash
git clone https://github.com/eyalbmma/isracartclient.git
cd isracartclient


2) Environment

Create a .env file (or copy .env.example→.env) with:

VITE_API_BASE_URL=http://localhost:5181
VITE_HUB_URL=http://localhost:5181/hubs/tickets

VITE_API_BASE_URL — REST API base URL (used by Axios).

VITE_HUB_URL — SignalR hub URL for live updates.

3) Install & Run
npm install
npm run dev

Open http://localhost:5173

4) Build & Preview

npm run build
npm run preview



Tech Stack

React + TypeScript + Vite

React Router for routing

Redux Toolkit for state management

Axios for HTTP

SignalR client for real-time updates

Vitest + Testing Library for unit tests

ESLint + Prettier for code quality


Folder Structure (key parts)

src/
  app/            # Redux store, providers, routes, ErrorBoundary
  api/            # Axios client + ticketsApi + agentsApi
  features/       # auth & tickets slices + pages
  components/     # form, layout, feedback, overlay
  services/       # signalrClient, refreshBus
  types/          # tickets, common
  main.tsx, index.css, App.tsx, App.css
index.html


-----------------------------------------------------------------------------------------


Features & Flows
Authentication (Login)

Page: / (renders LoginPage inside AppShell).

Endpoint: POST api/Auth/login returning { token, agent { id, name, email } }.

On success: token is saved to Redux (authSlice) and the app navigates to /tickets.

Tickets List (Filter + Navigate)

Page: /tickets

Filters:

Status: All / Open / InProgress / Resolved

Priority: All / Low / Medium / High / Critical

Data source:

GET /api/tickets?status=<num>&priority=<num>&page=1&pageSize=20

Click a ticket to open details (/tickets/:id).

Ticket Details (Status change + Assign agent)

Page: /tickets/:id

Fetch: GET /api/tickets/{id}

Change status: PATCH /api/tickets/{id}/status with { status: number }

Assign agent:

Agents list: GET /api/Agents

Assign: PATCH /api/tickets/{id}/assign with { agentId }

New Ticket

Page: /tickets/new

Create: POST /api/tickets with { title, description, priority }

Default status is Open (server-side).

Real-time Updates (SignalR)

Hub URL from VITE_HUB_URL.

Subscribed server events:

TicketCreated(id)

TicketUpdated(id)

TicketAssigned(id)

On events, the app refreshes list/details via a simple refreshBus.

Configuration & Conventions

Environment (Vite):

VITE_API_BASE_URL and VITE_HUB_URL are read at runtime by the client.

Axios:

Injects Authorization: Bearer <token> header if token exists in Redux.

Routing:

routes.tsx defines the routes. For simplicity, auth guard is removed in this submission; backend can still validate.

Styling:

Basic CSS in index.css / App.css (dark theme by default).

Code Quality:

ESLint config with TypeScript, React Hooks, React Refresh, and Prettier.

Prettier rules: no semicolons, single quotes, trailing commas, width 100.



----------------------------------------------------------------------------------





How to Test (manual)

Login with any email password you want just a mockup (POST api/Auth/login).

Navigate to Tickets:

Play with Status/Priority filters and verify list updates.

Create a New Ticket:

Fill Title, Description, choose Priority, submit → list should include your ticket.

Open a ticket → change status → verify it updates.

Load Agents, select one, Assign → navigate back to tickets and see the assigned agent name.

Trigger a server-side event (e.g., create/assign from elsewhere) → client should refresh via SignalR.

Scripts (package.json)

Typical scripts (add them if missing):

{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "lint": "eslint .",
    "test": "vitest"
  }
}

Notes for the Reviewer

This repo is client-only. It expects a compatible backend that exposes the endpoints described above and a SignalR hub.

Environment variables are documented in .env.example.

Minimal CSS/UI — focus is on clean state management, API integration, and real-time updates.





