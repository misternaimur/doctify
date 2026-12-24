<!-- @format -->

# DOCTIFY — PROJECT DEVELOPMENT RULES

## 1. Project Overview

Doctify is a Doctor Appointment & Healthcare Management Web Application.

The project is built with a scalable, maintainable and modular architecture.

### Core Architecture

We follow a **Hybrid Feature-Based Architecture**, combining:

- Feature-Based Architecture (Primary)
- Next.js App Router Architecture
- Component-Based Architecture

All development must follow these architectural principles.

---

## 2. Technology Stack

- Framework: Next.js (App Router)
- Language: JavaScript
- UI Library: React.js
- Styling: Tailwind CSS
- Database: To be configured
- Authentication: To be configured
- Validation: Zod (recommended)

Do not introduce additional libraries without a clear requirement.

---

## 3. Project Structure

```text
doctify/
├── public/
│   ├── images/
│   ├── icons/
│   ├── logos/
│   └── fonts/
│
├── src/
│   ├── app/
│   │   ├── (auth)/
│   │   ├── (main)/
│   │   ├── dashboard/
│   │   │   ├── patient/
│   │   │   ├── doctor/
│   │   │   └── admin/
│   │   ├── api/
│   │   ├── layout.js
│   │   ├── page.js
│   │   └── globals.css
│   │
│   ├── components/
│   │   ├── ui/
│   │   ├── shared/
│   │   └── sections/
│   │
│   ├── features/
│   │   ├── auth/
│   │   │   ├── components/
│   │   │   ├── services/
│   │   │   └── validations/
│   │   ├── doctors/
│   │   ├── appointments/
│   │   └── users/
│   │
│   ├── lib/
│   ├── hooks/
│   ├── services/
│   ├── constants/
│   └── validations/
│
├── .env
├── .env.example
├── AGENTS.md
├── RULES.md
├── package.json
└── README.md
```

Do not create unnecessary folders. Add new folders only when required.

---

## 4. Architecture Rules

### 4.1 App Router

- All application routes must be managed through `src/app/`.
- Use `page.js` for route pages.
- Use `layout.js` for shared layouts.
- Use `loading.js` for loading states when needed.
- Use `error.js` for route-level error handling.
- Use `not-found.js` for 404 handling.
- Use Route Handlers (`route.js`) for API endpoints when needed.
- Keep business logic outside page files whenever practical.

### 4.2 Feature-Based Architecture

Each feature must maintain its own related code.

Example:

```text
features/
└── appointments/
    ├── components/
    ├── services/
    └── validations/
```

Rules:

- Feature-specific components belong inside their respective feature.
- Feature-specific business logic belongs inside `services/`.
- Feature-specific validation schemas belong inside `validations/`.
- Avoid mixing unrelated feature logic.
- Keep features modular and independent where practical.

### 4.3 Component-Based Architecture

Use `src/components/` for reusable components.

- `ui/`: Buttons, inputs, modals, loaders, etc.
- `shared/`: Navbar, footer, sidebar, etc.
- `sections/`: Reusable page sections.

Do not duplicate components unnecessarily.

---

## 5. Coding Standards

### General Rules

- Write clean, readable and maintainable code.
- Use meaningful variable and function names.
- Avoid unnecessary complexity.
- Follow consistent formatting.
- Remove unused imports and variables.
- Avoid duplicate code.
- Prefer small, reusable functions.
- Do not write everything inside one component.

### Naming Conventions

| Item       | Convention         | Example                  |
| ---------- | ------------------ | ------------------------ |
| Components | PascalCase         | `DoctorCard.jsx`         |
| Hooks      | camelCase with use | `useAuth.js`             |
| Services   | camelCase          | `appointment.service.js` |
| Utilities  | camelCase          | `formatDate.js`          |
| Constants  | UPPER_SNAKE_CASE   | `USER_ROLES`             |
| Folders    | lowercase          | `appointments/`          |
| Pages      | Next.js convention | `page.js`                |

Use `.js` for Next.js route files and `.jsx` for React components where appropriate.

---

## 6. React & Next.js Rules

- Use Server Components by default.
- Add `"use client"` only when client-side interactivity is required.
- Avoid unnecessary client-side rendering.
- Use Next.js Image component for optimized images.
- Use Next.js Link component for internal navigation.
- Avoid unnecessary useEffect and useState.
- Keep server-only code separate from client components.
- Never expose secret environment variables to the client.
- Use environment variables for sensitive configuration.

---

## 7. UI/UX Rules

- Maintain a consistent design system.
- Reuse existing colors, typography, spacing and components.
- Build responsive layouts for mobile, tablet and desktop.
- Maintain accessibility standards.
- Provide loading, error and empty states where necessary.
- Use consistent form validation and error messages.
- Avoid unnecessary animations and visual clutter.

---

## 8. Authentication & Authorization

Doctify supports three primary user roles:

1. Patient
2. Doctor
3. Admin

Rules:

- Authentication and authorization must be handled separately.
- Implement role-based access control (RBAC).
- Never rely only on frontend checks for authorization.
- Protect sensitive routes and API endpoints on the server.
- Patients must only access their authorized information.
- Doctors must only manage their permitted resources.
- Admin permissions must be explicitly defined.
- Never store plaintext passwords.

---

## 9. Database & API Rules

- Keep database operations separate from UI components.
- Use centralized database configuration.
- Validate incoming API data.
- Handle API errors consistently.
- Never trust client-submitted user roles or permissions.
- Use proper HTTP status codes.
- Avoid unnecessary database queries.
- Protect sensitive patient information.

---

## 10. Security Rules

- Never commit `.env` files.
- Maintain `.env.example` with required variable names.
- Never expose API secrets or database credentials.
- Validate and sanitize user input.
- Apply server-side authorization.
- Protect sensitive healthcare data.
- Do not log passwords, tokens or private patient information.

---

## 11. Development Workflow

Before implementing a feature:

1. Understand the existing project structure.
2. Check whether reusable components already exist.
3. Identify the correct feature folder.
4. Plan the implementation.
5. Implement the feature using existing conventions.
6. Test the functionality.
7. Check responsive behavior.
8. Fix linting errors and warnings.

Do not restructure the entire project without a valid reason.

---

## 12. AI Coding Agent Rules

Any AI coding assistant working on Doctify must follow these instructions:

- Read `RULES.md` before making code changes.
- Read `AGENTS.md` if available and follow its instructions.
- Respect the existing project architecture.
- Do not create duplicate components or utilities.
- Do not install unnecessary dependencies.
- Do not modify unrelated files.
- Do not delete existing functionality without permission.
- Do not make assumptions about existing database schemas or APIs.
- Explain significant architectural changes before implementing them.
- Keep code consistent with the existing project.
- Report completed changes and any remaining issues.

---

## 13. Important Principles

Always prioritize:

1. Clean Code
2. Reusability
3. Maintainability
4. Scalability
5. Security
6. Performance
7. Accessibility
8. Consistency

### Final Rule

**Think modular. Build reusable. Keep features independent. Write clean code. Build for scalability.**

Every new feature must follow the established Hybrid Feature-Based Architecture unless there is a documented technical reason to change it.
