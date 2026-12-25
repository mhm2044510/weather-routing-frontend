import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const TRIP_SELECTION = {
  selectedRouteId: null, // null means the default route
  selectedCheckpointId: null,
  timelineTime: null,
  hiddenRouteIds: [],
  riskLayer: 'finalRisk',
  weatherField: 'windSpeed',
  weatherHour: 0, // hours after departure; null means each hour of arrival
}

// Shared interface state only. Backend data belongs to React Query.
export const useTripUIStore = create(
  persist(
    (set) => ({
      ...TRIP_SELECTION,
      mobileMenuOpen: false,
      panelOpen: true,
      displayTimeZone: 'UTC',

      setMobileMenuOpen: (mobileMenuOpen) => set({ mobileMenuOpen }),
      setPanelOpen: (panelOpen) => set({ panelOpen }),
      setDisplayTimeZone: (displayTimeZone) => set({ displayTimeZone }),
      setRiskLayer: (riskLayer) => set({ riskLayer }),
      setWeatherField: (weatherField) => set({ weatherField }),
      setWeatherHour: (weatherHour) => set({ weatherHour }),
      resetTrip: () => set(TRIP_SELECTION),

      selectRoute: (selectedRouteId) =>
        set((state) => ({
          selectedRouteId,
          selectedCheckpointId: null,
          timelineTime: null,
          hiddenRouteIds: state.hiddenRouteIds.filter((id) => id !== selectedRouteId),
        })),
      toggleRoute: (routeId) =>
        set(({ hiddenRouteIds: hidden }) => ({
          hiddenRouteIds: hidden.includes(routeId)
            ? hidden.filter((id) => id !== routeId)
            : [...hidden, routeId],
        })),
      selectCheckpoint: (selectedCheckpointId, timelineTime = null) =>
        set({ selectedCheckpointId, timelineTime }),
    }),
    {
      name: 'truck-routing-ui',
      // Only the time zone survives a page refresh.
      partialize: ({ displayTimeZone }) => ({ displayTimeZone }),
    },
  ),
)
