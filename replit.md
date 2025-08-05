# replit.md

## Overview

This is a full-stack portfolio website application built with React and Express. The application showcases a developer's portfolio with sections for personal information, skills, projects, and a contact form. It features a modern, responsive design with dark theme styling, smooth animations using Framer Motion, and a comprehensive UI component library built with Radix UI and shadcn/ui components.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development
- **Routing**: Wouter for lightweight client-side routing 
- **Styling**: Tailwind CSS with custom CSS variables for theming and responsive design
- **UI Components**: Comprehensive component library using Radix UI primitives with shadcn/ui styling
- **Animations**: Framer Motion for smooth page transitions and interactive elements
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Form Handling**: React Hook Form with Zod validation for type-safe form processing
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Framework**: Express.js with TypeScript for the REST API server
- **Database Integration**: Drizzle ORM configured for PostgreSQL with Neon Database serverless driver
- **Email Service**: Nodemailer for handling contact form submissions with SMTP configuration
- **Session Management**: Express sessions with PostgreSQL session store using connect-pg-simple
- **Development Setup**: Custom Vite middleware integration for seamless full-stack development
- **Error Handling**: Centralized error handling middleware with structured JSON responses

### Data Storage
- **Database**: PostgreSQL configured through Drizzle ORM
- **Schema Management**: Shared schema definitions between client and server using Drizzle with Zod validation
- **Migrations**: Drizzle Kit for database schema migrations and management
- **Connection**: Neon Database serverless PostgreSQL driver for cloud deployment
- **Development Storage**: In-memory storage fallback for development environments

### External Dependencies
- **Database**: Neon Database (serverless PostgreSQL)
- **Email Service**: SMTP provider (configurable, defaults to Gmail)
- **CDN/Assets**: Unsplash for placeholder images in project showcase
- **Development Tools**: Replit integration with cartographer and error modal plugins
- **UI Framework**: Radix UI for accessible component primitives
- **Validation**: Zod for runtime type validation and schema definitions
- **Icons**: Lucide React for consistent iconography throughout the application