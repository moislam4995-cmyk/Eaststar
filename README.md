# Eaststar Management System

The central management platform for Eaststar Correctional Facility.

## Current stage

This repository contains the initial responsive frontend foundation for EMS. The dashboard currently uses placeholder/demo states only.

## Planned stack

- React + Vite frontend
- Cloudflare Workers for server-side API routes
- Cloudflare D1 for relational data
- Cloudflare R2 for evidence and uploaded files
- Roblox OAuth for account sign-in
- Secure Roblox group integration for verified group data

## Run locally

```bash
npm install
npm run dev
```

## Important

Authentication, permissions, Roblox integration, database access, and management actions are not implemented yet. Do not add secrets or API tokens to frontend files.