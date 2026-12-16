# StudyPilot

A multi-page academic study planner web app built with HTML, CSS, and vanilla JavaScript. StudyPilot helps students track subjects, exam deadlines, daily study tasks, and workload balance in one clean interface.

**Live Demo:** https://boookmarked.github.io/study-pilot/

## Features

- **User Accounts (Client-Side):** Sign up and sign in flows (`index.html`, `signup.html`) with user-scoped browser storage (`localStorage` and `sessionStorage`).
- **Dashboard (`pages/dashboard.html`):** Overall task/subject/chapter progress, Today's Focus, Smart Study Plan highlights, upcoming deadlines, workload indicator, and recently completed activity.
- **Subjects Tracker (`pages/subjects.html`):** Track subjects with exam dates, chapter counts, difficulty levels (`Easy`, `Medium`, `Hard`), and quick `+ Chapter` progress updates.
- **Smart Study Planner (`pages/planner.html`):** Create prioritized tasks with due dates and estimated hours, paired with a rule-based study scheduler and daily focus engine that ranks subjects by deadline urgency, difficulty, and remaining chapters.
- **Analytics (`pages/analytics.html`):** Completion metrics, subject performance breakdown, workload estimates, and subjects needing attention.
- **Settings (`pages/settings.html`):** Customize daily study hour goals, preferred study window, default task settings, and local data reset options.

## Tech Stack

- **Frontend:** HTML5, CSS3 (`Cormorant Garamond` & `Poppins` via Google Fonts), Vanilla JavaScript
- **Storage:** Browser `localStorage` & `sessionStorage`
- **Hosting:** GitHub Pages

## Project Structure

```text
study-pilot/
├── index.html              # Sign In page
├── signup.html             # Create Account page
├── 404.html
├── README.md
├── pages/
│   ├── dashboard.html
│   ├── planner.html
│   ├── subjects.html
│   ├── analytics.html
│   └── settings.html
└── assets/
    ├── css/
    │   ├── style.css       # Auth page styling
    │   └── app.css         # App pages styling
    ├── js/
    │   ├── authentication.js
    │   └── app.js          # Core planner, scheduler & analytics logic
    └── logo/
        ├── logo.png
        ├── logo_white.png
        └── favicon.png
```

## Running Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/boookmarked/study-pilot.git
   cd study-pilot
   ```
2. Open the folder in **VS Code** and launch `index.html` with the **Live Server** extension (or open `index.html` directly in your browser).

## Current Limitations & Planned Improvements (v2)

- Authentication and data persistence are currently client-side only (`localStorage` / `sessionStorage`), so data stays local to one browser.
- Planned post-exam upgrades:
  - Backend API & relational database (**Python Flask + SQLite**) with secure password hashing.
  - Guest/demo mode so visitors can preview the dashboard without registering.
  - Dark mode theme and UI/scheduler bug fixes.