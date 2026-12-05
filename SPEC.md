# Nexus AI Studio — Screen & Architecture Specification

## Overview
Nexus AI Studio is a Frontend AI Engineering workbench built with Next.js App Router, TypeScript, and Tailwind CSS.

## Routed Screens

| Route | Screen | Rendering | Phase |
| --- | --- | --- | --- |
| `/` | Overview Dashboard | Server Component | Foundations |
| `/workspace` | Prompt Workspace | Server Component + Client Island (`PromptPlaygroundPlaceholder`) | Core Build |
| `/models` | Models & Providers Registry | Server Component | Core Build |
| `/evaluations` | Evaluations & Benchmarks | Server Component | Core Build |
| `/datasets` | Datasets & Knowledge | Server Component | Core Build |
| `/settings` | Settings & Environment Readiness | Server Component | Foundations |
| `/health` | System Health & Diagnostics | Dynamic Server Component + Client Refresh Button | Foundations |
| `/api/health` | Health JSON Endpoint | Route Handler | Foundations |

## Architecture Principles
- **Server Components by default**: Every route page renders on the server unless interactivity is strictly required.
- **Isolated Client Components**: Only navigation active-state/mobile drawer (`SidebarNav`, `MobileNav`), prompt playground controls (`PromptPlaygroundPlaceholder`), and health refresh button (`RefreshHealthButton`) use `"use client"`.
- **Responsive Design**: Mobile-first layout tested for `375px` (collapsible top nav, single-column grids) and `1280px` (fixed sidebar, multi-column grids).
- **Secrets Hygiene**: `.env.example` documents required variables; `.env*` files remain gitignored; server checks only report boolean configuration state.
