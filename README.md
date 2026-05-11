# Learning Hub Platform

A premium, modern, and professional educational platform for students and administrators.

## Features
- **3 Dynamic Themes**: Light, Dark, and "Mix" (Startup Style).
- **Comprehensive User Journey**: Landing -> Signup/Login -> Dashboard -> Course -> Semester -> Subject -> View/Download PDF.
- **Python Backend**: Robust Flask API with JWT Authentication and SQLite Database.
- **Advanced Admin Panel**: Stats dashboard with charts, course management, and file upload system.
- **Responsive Design**: Fully optimized for Mobile, Tablet, and Desktop.

## Folder Structure
- `/frontend`: Main student-facing React application.
- `/backend`: Python Flask server and database.
- `/admin-panel`: Internal management React application.

## How to Run

### 1. Backend (Python)
```bash
cd backend
pip install -r requirements.txt
python main.py
```
*Server will run on http://localhost:5000*

### 2. Frontend (Student App)
```bash
cd frontend
npm install
npm run dev
```
*App will run on http://localhost:5173*

### 3. Admin Panel
```bash
cd admin-panel
npm install
npm run dev
```
*App will run on http://localhost:5174*

## Tech Stack
- **Frontend**: React, Vite, Framer Motion, Lucide Icons, TailwindCSS (Utility classes via CDN/Plugin).
- **Backend**: Python, Flask, SQLAlchemy, JWT-Extended.
- **Database**: SQLite (Relational).
- **Design**: Glassmorphism, Modern Startup Aesthetics.

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
