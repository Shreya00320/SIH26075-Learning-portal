# SIH26075 — Centralized Learning Portal

A centralized learning portal for organizational training, skills development, and knowledge sharing with **Firebase Role-Based Authentication** and **Cloud Firestore**.

## Features
- **Role-Based Authentication (`Employee`, `Trainer`, `Admin`):** Firebase Email/Password Sign In & Registration with role stored in Firestore `users/{uid}`.
- **Training Courses & Custom Modules:** 8 pre-seeded organizational courses across `Technical`, `SoftSkills`, `Compliance`, and `Onboarding`, plus Trainer/Admin course creation & deletion.
- **Shared & Private Module Notes:**
  - **Shared Notes:** Added by Trainers and Admins, visible to all learners.
  - **My Personal Notes:** Added by Employees, visible strictly to the owner (enforced via `firestore.rules`).
- **Skill Assessments & Certificates:** Course quizzes with pass/retry evaluation (`>= 60%`) and automatic Certificate generation.
- **Knowledge Sharing Hub:** Publish tagged articles, search posts, and upvote contributions.
- **Analytics & Admin Role Management:** Live completion metrics, category breakdown, top contributors, and Admin role management.

## Project Structure
- `index.html` — Login/Registration screen and separate dashboard section views
- `styles.css` — Responsive UI styling
- `app.js` — Firebase Auth, Firestore CRUD, Quiz, Notes, and Analytics logic
- `firebase-config.js` — Firebase Web App configuration
- `firestore.rules` — Role-based Firestore Security Rules
- `start_portal.bat` — Local HTTP launcher (`http://localhost:5500/`)
- UML Diagrams (`Fig_1_1_Class_Diagram.png`, `SIH26075_ClassDiagram.mdj`, `class diagram.png`, `state diagram.png`, `usecase diagram.png`, `sequence diagram.png`, `activity  diagram.png`)

## Running Locally
1. Ensure **Email/Password** is enabled in Firebase Authentication and `firestore.rules` is published in Firestore.
2. Double-click `start_portal.bat` (or serve the folder on `http://localhost:5500/`).
