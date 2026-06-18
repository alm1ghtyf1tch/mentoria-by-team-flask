# Mentoria Hub — Hackathon MVP

Mentoria Hub is a demo-ready EdTech platform for students in grades 8–11 to discover curated opportunities and learn asynchronously. This repository contains a complete front-end single-page application built with React + TypeScript, Vite, and Tailwind CSS. All data is seeded locally and persisted to localStorage — no backend required.

Quick start

1. Install dependencies
   npm install
2. Run dev server
   npm run dev
3. Open the site
   http://localhost:5174/

Core pages & flows

- Home — strong hero, clear value proposition, CTA to discover opportunities, start courses, or open the dashboard.
- Onboarding — interactive wizard (grade, interests, goals, subjects, preferred opportunity types, optional timezone). Generates the Mentoria Compass profile saved in localStorage.
- Opportunities — searchable, filterable catalog with 10+ realistic items (olympiads, hackathons, scholarships, internships, summer schools, research). Each card shows match score and urgency; save/applies persist to localStorage.
- Courses — three structured asynchronous courses (SAT & Academic English, Introduction to Economics, University Admissions Roadmap) with lessons, progress tracking, enrolment, and a preview area.
- Course detail — lesson list, 'Mark done' to update progress, video/lecture preview, certificate generation and download when a course is fully completed.
- Dashboard — saved opportunities, enrolled courses and progress, upcoming deadlines, Mentoria Compass recommendations and a personalized roadmap with Best Next Action.
- Admin — add, edit, delete opportunities and courses (changes persist to localStorage and appear immediately to users).

Distinctive feature — Mentoria Compass

A visible recommendation engine that:
- Uses onboarding profile (grade, interests, goals, timezone) to compute a match score for opportunities and courses.
- Produces a "Best Next Action" card with reason tags and urgency.
- Generates a simple personalized roadmap by grade level and goals.

Persistence & demo readiness

- All actions persist to localStorage: profile, saved opportunities, enrolled courses, progress, admin-created content.
- Seeded data includes regionally relevant programs and international opportunities.

Optional features implemented

- Dark mode toggle (Tailwind class-based)
- Bilingual RU/EN toggle (core pages translated where relevant)
- Quick search and deadline window filters
- Calendar / deadline summary view
- Downloadable certificate after course completion

Notes for reviewers

- The app runs locally; open the dev server URL in a browser for a full interactive demo.
- Clearing localStorage will reset seeded data to the original state.
- If you want additional translations or expanded course content, it can be added quickly by editing the seed data and a few UI strings.

Repository & push

This project is ready to push to a remote repository. The project includes `.vscode/tasks.json` with a dev task and `.github/copilot-instructions.md` to guide code suggestions.

Contact

This demo was prepared for the Mentoria hackathon MVP. Explore the app and let me know if you want a short recorded walkthrough or a slide deck export (I can generate a slide-ready outline next).
