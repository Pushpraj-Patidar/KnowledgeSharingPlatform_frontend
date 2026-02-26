# Knowledge Sharing Platform - Frontend (React.js)

## Architecture Overview

This frontend application is built using React.js (Vite), React Router, and Tailwind CSS. It connects to the Spring Boot REST API to provide a comprehensive UI for signing up, managing articles, and using AI writing assistance.

### Key Technologies
- **Vite & React 18**: Fast development environment and component-based UI.
- **React Router v6**: Client-side routing with protected dashboard and edit domains.
- **Tailwind CSS**: Utility-first CSS framework configured with a custom sleek dark mode aesthetic.
- **Axios**: HTTP client equipped with interceptors to automatically append JWT tokens to secured requests.
- **React Quill**: Rich text editor for robust article creation.
- **Lucide React**: Vector SVG icons.

### Project Structure
```
src/
├── api/          # Axios configuration and JWT interceptors
├── components/   # Shared UI components (Navbar, Layout)
├── context/      # React Context for global state (AuthContext)
├── pages/        # Route components (Home, Login, Signup, Dashboard, CreateEdit, Detail)
├── index.css     # Global styles and Tailwind directives
├── App.jsx       # Route definitions and Layout wrapping
└── main.jsx      # React entry point with Context Providers
```

### AI Integration
The frontend utilizes AI through a distinct "Improve with AI ✨" workflow on the `CreateEditArticle` page. 
1. When clicked, it extracts plain text from the Rich Text Editor.
2. It sends the payload to the backend `/api/ai/improve` endpoint.
3. Upon receiving the response, it effortlessly merges AI suggested tags, modifies the rich text content body, and suggests an improved title. 
4. Further, when the article is saved, the backend AI service automatically generates a concise summary which is highlighted cleanly in the `Home` feed and `Article Details` page.

## AI Usage in Development
**AI Tool Used**: Antigravity (Agentic AI)

**Where AI Helped**:
- **UI Components**: Designed the robust, modern dark-themed aesthetic utilizing Tailwind CSS, avoiding basic utility classes in favor of cohesive `primary`/`secondary` color variables and gradients.
- **Routing & State**: Implemented complex React mechanisms: `AuthContext` for persistent auth state via `jwt-decode` and `localStorage`, handling dynamic routing based on authentication layers.
- **Editor Integration**: Integrated `react-quill` cleanly within React Hooks state and designed specific global CSS overrides for harmonious native-looking dark mode editor frames.

**Manual Reviews & Corrections**:
- Structured and refined the Axios Interceptors to correctly handle 401/403 automated logouts across the entire frontend ecosystem without causing infinite loops.
- Ensured consistent E2E data typing between the Frontend forms and Backend API payloads, specifically around tag arrays and rich text strings.
- Verified the code for Navbar mapping of various components.
- Home page modifications.

## Setup Instructions

### Prerequisites
- Node.js (v18+)
- npm

### Running the Application
1. Clone the repo and navigate to the frontend directory.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
4. The application will be accessible at `http://localhost:5173`.

> Note: Ensure the Spring Boot backend is concurrently running on `http://localhost:8080` to fully experience the integrated full-stack build.
