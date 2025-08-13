# O-Level Results Day Fear Quiz

## Overview

This is a playful web application designed for students awaiting their O-Level/IGCSE results. The quiz presents humorous questions about exam anxiety and results day fears, calculates a "fear score" based on responses, and categorizes users into different personality types. The application features a modern React frontend with a Node.js/Express backend that stores quiz responses and provides basic analytics.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **UI Library**: Shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **State Management**: React hooks with TanStack Query for server state management
- **Routing**: Wouter for lightweight client-side routing
- **Design System**: Custom quiz-themed design with playful fonts (Comic Neue) and bright colors

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **API Design**: RESTful API with endpoints for quiz submission and statistics
- **Data Validation**: Zod schemas for request validation
- **Error Handling**: Centralized error handling middleware
- **Development Tools**: Hot module replacement via Vite integration in development

### Data Storage Solutions
- **Primary Storage**: In-memory storage using Map data structures for development/demo purposes
- **Persistence**: File-based backup to `responses.txt` for quiz submissions
- **Database Configuration**: Drizzle ORM configured for PostgreSQL (ready for production database integration)
- **Session Management**: Connect-pg-simple for PostgreSQL session storage

### Quiz Logic Architecture
- **Question Flow**: Multi-step wizard with progress tracking and mandatory name collection
- **Name Validation**: Required name input field with real-time validation and visual feedback
- **Scoring System**: Fear score calculation based on weighted responses (0-100 scale)
- **Categorization**: 5-tier fear level system (0-20% "Fearless Legend", 21-40% "Chill Warrior", 41-60% "Cautious Optimist", 61-80% "Stress Monster", 81-100% "Panic Mode Activated")
- **Response Handling**: Real-time form validation and submission with optimistic updates

### Component Structure
- **Landing Screen**: Welcome interface with live statistics display
- **Quiz Screen**: Progressive question flow with animated transitions and warning messages
- **Results Screen**: Animated results reveal with category visualization, personal vs community comparison, and sharing features
- **Community Analytics**: Real-time average fear level display, category distribution, and personal comparison metrics
- **UI Components**: Modular component library with consistent styling and accessibility features

## External Dependencies

### Core Dependencies
- **@neondatabase/serverless**: PostgreSQL database driver for serverless environments
- **drizzle-orm**: Type-safe SQL query builder and ORM
- **@tanstack/react-query**: Server state management and caching
- **wouter**: Lightweight routing library for React
- **zod**: Schema validation and type inference

### UI and Styling
- **@radix-ui/***: Comprehensive set of accessible UI primitives
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Component variant management
- **clsx**: Conditional CSS class utility

### Development Tools
- **vite**: Build tool and development server
- **@replit/vite-plugin-***: Replit-specific development plugins
- **tsx**: TypeScript execution engine for Node.js
- **esbuild**: JavaScript bundler for production builds

### Additional Libraries
- **date-fns**: Date manipulation utility
- **react-hook-form**: Form state management
- **embla-carousel-react**: Carousel component
- **cmdk**: Command palette component
- **express**: Web framework for Node.js backend