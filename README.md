# Agent Flow

Agent Flow is a full-stack workflow builder that allows users to create, connect, and execute LLM-powered workflows visually.

Live Application:  
https://agent-flow-seven-iota.vercel.app/

---

## What This Project Does

Agent Flow lets users:

- Authenticate securely
- Create workflows using nodes and edges
- Execute workflows powered by LLMs
- Manage workflow runs and execution data

It includes a complete frontend, backend, and database system.

---

## Pages

### Home Page

The home page provides clear steps for:

- Creating workflows
- Connecting nodes
- Running workflows

It acts as a simple guide for new users.

---

### Status Page

Visit:

`/status`

This page shows real-time health of:

- Backend
- Database
- LLM connection

This ensures system reliability and observability.

---

## Backend and System Architecture

I built the complete backend and system including:

- Authentication system
- Workflow APIs
- Nodes, edges, and blocks APIs
- Workflow execution system
- Database schema and design
- Full frontend UI integration

The system is fully type-safe and uses strict validation.

---

## Validation and Error Handling

Implemented:

- Strict Zod validation on client and server
- Global error handling
- Proper handling of empty and invalid inputs
- Safe and structured API responses

---

## What Is Not Completed Yet

### 1. LLM Execution Steps Visualization

The backend already provides execution step data.

Remaining work:

Displaying these steps visually in the frontend with proper UI/UX and state management.

---

### 2. Background Job System

Currently, workflow execution runs via API.

Planned improvement:

- Background job processing
- Queue-based execution
- Better scalability

---

## Tech Highlights

- Full-stack implementation
- Complete workflow engine
- Authentication
- Type-safe APIs
- Strong database design
- LLM integration
- Status monitoring
