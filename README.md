# Weather Dashboard

A responsive, interactive weather dashboard built with React, Vite, and the Open-Meteo API.

## Features

- **Real-time Weather**: Current temperature, humidity, wind speed, and condition.
- **5-Day Forecast**: Daily forecast with max/min temperatures.
- **City Search**: Search for cities worldwide with autocomplete.
- **Favorites**: Save your favorite cities for quick access (persisted in local storage).
- **Dark/Light Theme**: Toggle between dark and light modes.
- **Responsive Design**: Works seamlessly on desktop and mobile.

## Tech Stack

- **Framework**: React + Vite
- **Styling**: Vanilla CSS (with CSS Variables)
- **Icons**: Lucide React
- **API**: Open-Meteo (Weather & Geocoding)
- **Testing**: Vitest + React Testing Library

## Getting Started

1.  **Clone the repository**
    ```bash
    git clone <repository-url>
    cd weather-dashboard
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Start the development server**
    ```bash
    npm run dev
    ```

4.  **Run tests**
    ```bash
    npm test
    ```

## Deployment

### GitHub
1.  Initialize a git repository: `git init`
2.  Commit changes: `git add . && git commit -m "Initial commit"`
3.  Create a repository on GitHub.
4.  Push changes:
    ```bash
    git remote add origin <your-repo-url>
    git push -u origin main
    ```

### Vercel
1.  Install Vercel CLI: `npm i -g vercel`
2.  Deploy: `vercel`
3.  Follow the prompts.

## Architecture

- `src/api`: API integration logic.
- `src/components`: Reusable UI components.
- `src/context`: React Context for global state (Theme).
- `src/hooks`: Custom hooks for data fetching and local storage.
- `src/utils`: Helper functions.
