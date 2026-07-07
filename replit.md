# Workforce Mentor

## Overview

Workforce Mentor is the parent company for **"Agentic AI-Powered Platforms That Empower People"**. The company builds intelligent AI applications that combine the power of Agentic AI with human expertise.

### Company Platforms

1. **ProMentra** (promentra.ai) - AI-Powered Workforce Training & Mentoring
   - Combines Agentic AI with human expert mentors
   - Delivers contextual, on-the-job training
   - Real-time support for learners while working

2. **VeriMentra** (verimentra.com) - Secure AI-Assisted Deal Room
   - For businesses, placement agents, and fund managers
   - Financial model in one click from any CIM or workbook
   - AI-powered "Ask The Deal Room" — answers from your own documents

### Website Purpose

This website (www.workforcementor.com) serves as a marketing and lead generation landing page that:
- Introduces both platforms under the Workforce Mentor umbrella
- Captures leads through a contact form
- Sends email notifications to the business team (dual email system)

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript, using Vite as the build tool
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with shadcn/ui component library (New York style variant)
- **State Management**: TanStack React Query for server state and data fetching
- **Form Handling**: React Hook Form with Zod validation via @hookform/resolvers
- **Path Aliases**: `@/` maps to `client/src/`, `@shared/` maps to `shared/`

### Backend Architecture
- **Runtime**: Node.js with Express
- **Language**: TypeScript with tsx for development execution
- **API Design**: RESTful endpoints defined in `shared/routes.ts` with Zod schemas for type-safe request/response validation
- **Build Process**: Custom build script using esbuild for server bundling and Vite for client

### Data Storage
- **Database**: PostgreSQL with Drizzle ORM
- **Schema Location**: `shared/schema.ts` contains table definitions
- **Migrations**: Drizzle Kit for database migrations, output to `./migrations`
- **Current Tables**: `contact_submissions` for storing lead form data

### Shared Code Pattern
- The `shared/` directory contains code used by both client and server
- `shared/schema.ts`: Database schema and Zod validation schemas (using drizzle-zod)
- `shared/routes.ts`: API route definitions with input/output types for type-safe API calls

### Development vs Production
- Development: Vite dev server with HMR, tsx for server hot reload
- Production: Static files served from `dist/public`, bundled server in `dist/index.cjs`

## External Dependencies

### Email Integration
- **Gmail API**: Uses Google APIs (`googleapis`) via Replit Connectors for sending contact form notifications
- **Configuration**: OAuth tokens managed through Replit's connector system at `REPLIT_CONNECTORS_HOSTNAME`

### Database
- **PostgreSQL**: Connection via `DATABASE_URL` environment variable
- **Session Store**: `connect-pg-simple` for PostgreSQL session storage (available but may not be active)

### Required Environment Variables
- `DATABASE_URL`: PostgreSQL connection string
- `REPLIT_CONNECTORS_HOSTNAME`: Replit connector endpoint for Gmail integration
- `REPL_IDENTITY` or `WEB_REPL_RENEWAL`: Authentication tokens for Replit services