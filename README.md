# 📚 Study Planner Dashboard - Final Release (Sprint 3)

## 👤 Developer Information
* **Name:** Aliya Khan
* **Course:** CS 319 / Project Assignment
* **Repository:** https://github.com/abkhan79/Study-Planner

## 🛠️ Technologies Used
* **Frontend UI Layout:** HTML5, CSS3
* **Logic & Architecture:** JavaScript (ES6 Modules structured with Single Responsibility & Dependency Inversion)
* **Data Storage:** Browser Client-Side Memory (`localStorage` via `LocalStorageAdapter` with JSON parse error handling)
* **Automated Testing & CI:** Vitest (`vitest`) + GitHub Actions CI

## ⚙️ How to Run the App Locally
Because the project uses modular JavaScript (`<script type="module">`), serve the folder over a local HTTP server:

1. Open Terminal inside the `Study Planner` directory.
2. Start a local static server using Python:
   ```bash
   python3 -m http.server 8000
   ```
3. Open `http://localhost:8000` in Safari, Chrome, or Firefox.

## 🧪 How to Run Automated Tests
1. Ensure Node.js (v22+) is installed, then install dev dependencies from the project root:
   ```bash
   npm install
   ```
2. Run the full Vitest test suite:
   ```bash
   npm test
   ```

## ✨ Core Features
* **Add & Validate Assignments (US-01):** Enter an assignment title, optional course name (defaults to `N/A`), and future due date. Blocks empty titles and past dates both visually and at the service layer.
* **Chronological Deadline Sorting (US-02):** Automatically displays assignments sorted by nearest due date, with a friendly empty-state prompt when no assignments exist.
* **Mark Complete (US-03):** Toggle any assignment between Pending and Completed (with strikethrough styling) with `localStorage` persistence.
* **Live Progress Bar (US-04):** Real-time completion bar and percentage label that safely displays `0%` when the list is empty.
* **Delete Assignments (US-05):** Remove unwanted assignments immediately and recalculate progress automatically.
