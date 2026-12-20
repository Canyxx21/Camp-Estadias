# Camp Inventory & POS System

A cross-platform inventory management and point-of-sale (POS) application built with Angular, Ionic, Capacitor (Android), and Electron (Desktop). Developed during my work at YMCA Camp Tumbleson Lake (March–August 2026) to replace manual paper-based records.

## Key Features
- **Authentication & Role Access:** Login flow, registration, and route protection (`auth-guard`, `admin` module).
- **Point of Sale (`pos`):** Fast checkout interface integrated with product inventory.
- **Inventory & Restocking (`products`, `restock`):** Track stock levels and manage restock workflows.
- **Dashboard & Reports (`dashboard`, `reports`):** Overview of camp store activity and reporting tools.

## Tech Stack
- **Frontend:** Angular, Ionic, TypeScript, SCSS
- **Mobile:** Capacitor (Android)
- **Desktop:** Electron
- **Hosting / Services:** Auth & Product services (see `src/app/services/`)

## Project Structure
- `src/app/modules/`: Feature modules (`auth/login`, `register`, `dashboard`, `pos`, `products`, `restock`, `reports`, `admin`)
- `android/`: Native Android wrapper (Capacitor)
- `electron/`: Desktop wrapper (Electron)

## Local Setup
1. Clone the repository
2. Run `npm install`
3. Configure environment variables in `src/environments/`
4. Run `ionic serve` (web), build with Capacitor for Android, or run via `electron/` for desktop.

## Screenshots
*(Add 2–3 screenshots using sample data only — no real camp records or personal information)*
