# Overview

This is a full-stack web application for the Morocco AI Olympiad (MOAI), a national competition designed to identify and nurture AI talent among Moroccan students. The platform serves as both an informational website and registration system for the 2026 competition, featuring multi-language support (English, Arabic, French) and comprehensive content management capabilities. Updated for 2026 timeline with IOAI accreditation references removed.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **Routing**: Wouter for client-side routing with pages for home, about, competition details, news, sponsors, contact, and registration
- **UI Components**: Shadcn/UI component library built on Radix UI primitives for consistent, accessible interface components
- **Styling**: Tailwind CSS with custom Moroccan-themed color palette (moroccan-red, moroccan-green, moroccan-gold)
- **State Management**: React Query (TanStack Query) for server state management and API caching
- **Forms**: React Hook Form with Zod validation for type-safe form handling
- **Internationalization**: Custom language context supporting English, Arabic, and French with dynamic content switching

## Backend Architecture
- **Framework**: Express.js with TypeScript for API server
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Schema Management**: Shared schema definitions between frontend and backend using Drizzle and Zod
- **Storage Layer**: Abstracted storage interface with in-memory implementation (easily replaceable with database implementation)
- **API Structure**: RESTful endpoints for registrations, news, and partners with proper error handling and validation

## Data Models
- **Users**: Basic user authentication system with username/password
- **Registrations**: Student competition registration with detailed personal and academic information
- **News**: Multi-language news articles with Arabic and French translations
- **Partners**: Organizational partners categorized by type (university, government, international, sponsor)

## Development Setup
- **Build System**: Vite for frontend bundling with React plugin and runtime error overlay
- **Database Migrations**: Drizzle Kit for schema migrations and database management
- **Development Server**: Hot reload support with Vite middleware integration
- **TypeScript**: Strict type checking across the entire application stack

# External Dependencies

## Database
- **Neon Database**: Serverless PostgreSQL hosting using `@neondatabase/serverless` driver
- **Drizzle ORM**: Type-safe database operations and schema management
- **Connection**: Environment-based DATABASE_URL configuration

## UI and Styling
- **Radix UI**: Comprehensive set of accessible React components for dropdowns, dialogs, forms, and navigation
- **Tailwind CSS**: Utility-first CSS framework with custom Moroccan color scheme
- **Lucide React**: Icon library for consistent iconography
- **React Icons**: Additional icon sets including social media icons

## Forms and Validation
- **React Hook Form**: Performant form library with minimal re-renders
- **Zod**: TypeScript-first schema validation for both client and server
- **Hookform Resolvers**: Integration between React Hook Form and Zod validation

## Development Tools
- **ESBuild**: Fast bundling for production builds
- **PostCSS**: CSS processing with Tailwind and Autoprefixer
- **TypeScript**: Strict type checking with path mapping for clean imports
- **Replit Integration**: Development environment integration with cartographer and runtime error modal