# Lumina Aura: Precision Flow & Focus Orchestrator

Lumina Aura is a next-generation task management system designed for high-performance cognitive work. Unlike static to-do lists, Lumina dynamically recalibrates your task priority stream based on your real-time **Aura (Energy Level)**.

## 🚀 The Vision
To solve the modern problem of **Context Switching Fatigue** and **Decision Fatigue**. Lumina ensures that you are always working on the task that matches your current cognitive capacity, maximizing flow state and minimizing burnout.

---

## ✨ How it Works (The Layman's View)
Lumina Aura is a smart to-do list that knows you're not a robot. Instead of just giving you a long list of tasks, it tells you **what you are actually capable of doing right now.**

1.  **Tell the app how you feel**: Switch your "Aura" from **Burnout** to **Focus** at the top.
2.  **Add your tasks**: Tell the app if a task needs "High Energy" (like writing code) or "Low Energy" (like checking email).
3.  **The Flow Stream**: The app re-shuffles your list automatically. If you're tired, it brings easy tasks to the top. If you're "on fire," it pushes the big projects forward.
4.  **The Flow Meter**: The little bars on each task show your **Match Score**. A green bar means "This is the perfect task for your current mood!"

---

## 🏗️ Technical Architecture

### Backend: NestJS (Enterprise Standard)
Built with absolute adherence to SOLID principles and professional coding standards.
- **RFC 7807 Compliance**: Centralized error handling using a Global Exception Filter for standardized API problem responses.
- **Structured Logging**: Request/Response lifecycle tracking with a custom Logging Interceptor.
- **Swagger Integration**: Full OpenAPI documentation for all endpoints.
- **Type Safety**: Zero `any` usage, strict DTO validation using `class-validator`.

### Frontend: React (Premium Design)
An immersive, glassmorphic interface that feels alive.
- **Aura Design System**: A custom CSS-variable powered design system with premium gradients and glass textures.
- **Motion Orchestration**: Smooth state transitions and micro-interactions powered by `Framer Motion`.
- **State Management**: Robust Context API pattern for global energy synchronization.
- **Modern UI**: Icons by `Lucide-React` and typography using the `Outfit` font family.

---

## 🧠 The "Flow Score" Algorithm
The core of Lumina is the Flow Score calculation:
$$FlowScore = (Urgency \times 10) - (abs(UserEnergy - TaskEnergy) \times 5) + MatchBonus$$

- **High Alignment**: When your energy matches the task requirement, a $+15$ bonus is applied.
- **Burnout Protection**: Complex tasks are automatically deprioritized ($ -100$ penalty) when the user reports a "Burnout" state.

---

## 🛠️ Setup & Installation

### Prerequisites
- Node.js v18+
- npm v9+

### Backend Setup
```bash
cd backend
npm install
npm run start:dev
```
- API Docs: `http://localhost:3000/api/docs`

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
- App: `http://localhost:5173`

---

## 🛡️ Coding Standards & Sonar Compliance
This project follows strict quality gates:
1. **Separation of Concerns**: Controllers for routing, Services for logic, DTOs for data shape.
2. **Explicit Returns**: Every function has a clearly defined return type.
3. **Immutability**: Preference for immutable state updates in both React and NestJS (where applicable).
4. **DRY (Don't Repeat Yourself)**: Shared styling and utility filters.
