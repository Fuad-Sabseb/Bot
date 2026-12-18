# Architecture Overview

## System Architecture

### Frontend Architecture

```
┌─────────────────────────────────────────────────────────┐
│                     index.html                          │
│  ┌────────────────────────────────────────────────────┐ │
│  │  Sidebar Navigation (app-shell.js)                 │ │
│  │  ├─ Connection Status                              │ │
│  │  ├─ User Profile                                   │ │
│  │  └─ Navigation Links                               │ │
│  └────────────────────────────────────────────────────┘ │
│  ┌────────────────────────────────────────────────────┐ │
│  │  Main Content Area                                 │ │
│  │  ├─ Router (router.js)                            │ │
│  │  │   ├─ Dashboard View                            │ │
│  │  │   ├─ Materials View                            │ │
│  │  │   ├─ Archive View                              │ │
│  │  │   ├─ Quizzes View                              │ │
│  │  │   └─ Other Views                               │ │
│  │  └─ Demo Data Layer (demo-data.js)                │ │
│  └────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────┘
```

### Component Structure

**Core Components:**
- **Router** (`router.js`) - Hash-based client-side routing
- **AppShell** (`app-shell.js`) - Sidebar, auth, connection management
- **Views** (`views/`) - Individual page components
- **Demo Data** (`demo-data.js`) - Sample data for offline mode

**View Components:**
- Dashboard - Assignment tracking and stats
- Materials - Learning resources with filters
- Archive - Past exams and projects
- Quizzes - Practice questions and tests
- Placeholder Views - Groups, Blog, AI, Admin, etc.

### Data Flow

```
User Action → Router → View Render → Data Fetch → UI Update
                           ↓
                    Demo Mode Check
                      ↙       ↘
              Demo Data    Live API
```

### State Management

- **Filters**: Local to each view (`currentFilters`)
- **Auth**: localStorage (`campus_access_token`, `campus_user_role`)
- **Connection**: Checked via API base URL in localStorage
- **Demo Mode**: Automatic detection, no user toggle needed

### Styling Architecture

**CSS Structure:**
- `sidebar-layout.css` - Sidebar, topbar, shell layout
- `views.css` - View-specific styles (cards, filters, grids)
- `style.css` - Global styles, design tokens, animations

**Design System:**
- CSS Custom Properties (variables)
- Gradient-first color system
- Consistent spacing scale
- Reusable component classes

### Backend Integration Points

```javascript
// API Endpoints (when connected)
GET  /api/v1/assignments/dashboard/student
GET  /api/v1/materials
GET  /api/v1/archive
GET  /api/v1/quizzes
POST /api/v1/assignments/:id/submit
```

### Deployment Architecture

```
GitHub Repo → CI/CD Pipeline → Production Server
                    ↓
            Run Tests & Build
                    ↓
            Deploy to Hosting
```

## Technology Stack

**Frontend:**
- Vanilla JavaScript (ES6+)
- CSS3 with Custom Properties
- HTML5

**Backend:**
- Node.js + Express.js
- MongoDB (database)
- JWT Authentication

**DevOps:**
- Git for version control
- npm for package management
- Environment variables for config

## Security Architecture

- JWT token-based authentication
- Role-based access control (Student, Teacher, Admin, Moderator)
- Input validation on all forms
- HTTPS in production
- Secure password storage (bcrypt)
- CORS configuration

