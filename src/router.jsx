import { createBrowserRouter, Navigate } from 'react-router'
import ErrorScreen from './components/common/ErrorScreen'
import LoadingArea from './components/common/LoadingArea'
import AppLayout from './components/layout/AppLayout'
import NotFoundPage from './pages/NotFound/NotFoundPage'

// Loaded on demand, because the map, chart and table code is large.
const page = (load) => async () => ({ Component: (await load()).default })

export const router = createBrowserRouter(
  [
    {
      element: <AppLayout />,
      errorElement: <ErrorScreen />,
      hydrateFallbackElement: <LoadingArea label="Loading" />,
      children: [
        { index: true, element: <Navigate to="/plan" replace /> },
        {
          path: 'plan',
          lazy: page(() => import('./pages/TripPlanning/TripPlanningPage')),
        },
        {
          path: 'trips/:tripId',
          lazy: page(() => import('./pages/TripResults/TripResultsPage')),
        },
        {
          path: 'history',
          lazy: page(() => import('./pages/TripHistory/TripHistoryPage')),
        },
        {
          path: 'analytics',
          lazy: page(() => import('./pages/Analytics/AnalyticsPage')),
        },
        {
          path: 'timeline',
          lazy: page(() => import('./pages/Timeline/TimelinePage')),
        },
        {
          path: 'weather',
          lazy: page(() => import('./pages/Weather/WeatherPage')),
        },
        { path: '*', element: <NotFoundPage /> },
      ],
    },
  ],
  {
    basename: import.meta.env.BASE_URL,
  },
)
