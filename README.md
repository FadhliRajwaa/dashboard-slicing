# Admin Dashboard Project

This project is a Vue 3 + Vite + Tailwind CSS admin dashboard for user management.

## Features
- **Authentication**: Minimal login flow using JWT (Login Modal).
- **User Management**:
  - View list of users (fetch from API).
  - View detailed user profile.
  - Edit user information with validation.
- **UI/UX**: Responsive design, premium feel, loading states, interactions.

## Setup & Running

1.  **Install Dependencies**
    ```bash
    npm install
    ```

2.  **Environment Variables**
    Create a `.env` file (or use default from code if test API allows):
    ```env
    VITE_API_BASE_URL=https://api-test.bullionecosystem.com
    ```

3.  **Run Development Server**
    ```bash
    npm run dev
    ```

4.  **Build for Production**
    ```bash
    npm run build
    ```

## Authentication Testing
- **Email**: `admin@email.com`
- **Password**: `admin123`

## Architecture
- **Framework**: Vue 3 (Composition API, Script Setup)
- **Build Tool**: Vite
- **Styling**: Tailwind CSS v4
- **State Management**: Pinia
- **Routing**: Vue Router
- **HTTP Client**: Axios (with interceptors)
