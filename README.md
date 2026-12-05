# SlideVesa

An interactive web presentation experience for the PermittaPortal
leave management system concept.

## Project Status

Sprint 1 - Project Foundation.

The initial application establishes the development environment,
workspace architecture, shared styling system and hosting configuration.

## Technology Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- GSAP
- Lucide React
- npm Workspaces
- Firebase Hosting

## Architecture

SlideVesa is organized as a monorepo-ready modular frontend monolith.

The presentation application is located in `apps/presentation`.

Each presentation scene has its own component and stylesheet.
Shared navigation and animation infrastructure will be implemented
in subsequent development sprints.

## Local Development

Install dependencies from the root directory:

    npm ci

Start the development server:

    npm run dev

Development URL: http://127.0.0.1:5173

## Production Build

    npm run lint
    npm run build
    npm run preview

Preview URL: http://127.0.0.1:4173

## Hosting

Firebase Hosting target: presentation

Planned live presentation:

https://sunumvesacons.web.app/

## Project Scope

SlideVesa is a standalone presentation application.

The actual PermittaPortal backend, database, authentication
and business logic are not included in this repository.
