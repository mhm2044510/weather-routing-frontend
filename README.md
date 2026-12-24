# Weather-Aware Truck Routing: frontend

React (JSX) and Vite frontend for the Django REST Framework backend.

## Run it

Needs Node 22.13 or newer.

1. Start the backend on port 8000 (`python manage.py runserver`).
2. In this folder:

       npm install
       npm run dev

3. Open http://localhost:5173.

On a new computer, copy `.env.example` to `.env` first.

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Builds the site into `dist` |
| `npm run lint` | Checks the code |
| `npm test` | Runs the tests |

## Where things go

| Folder | Contents |
|---|---|
| `src/api` | HTTP requests only, all through `axiosInstance.js` |
| `src/hooks` | React Query hooks (`queries`, `mutations`) and interface logic (`ui`) |
| `src/context` | `ThemeContext`: the dark and light themes |
| `src/store` | Shared interface state in Zustand, never backend data |
| `src/components` | Presentation, fed through props |
| `src/pages` | Page composition |
| `src/config` | Environment, colours, theme, navigation, form defaults, risk levels |
| `src/utils` | Dates, formatting, request payload, GeoJSON |

## If the page says the server could not be reached

- Check that http://127.0.0.1:8000/api/locations/states/ opens in the browser.
- The backend only accepts http://localhost:5173 and http://127.0.0.1:5173 by
  default. Set `CORS_ALLOWED_ORIGINS` in the backend's `.env` for other addresses.

## Publish it

Every push to `main` runs `.github/workflows/deploy.yml`, which checks, builds and
publishes the site to GitHub Pages. In the repository settings, Pages must use
"GitHub Actions" as its source. The variable `VITE_API_BASE_URL` (Settings > Secrets
and variables > Actions > Variables) holds the https address of the hosted backend.
