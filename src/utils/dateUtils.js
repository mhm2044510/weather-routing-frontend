import dayjs from 'dayjs'
import timezone from 'dayjs/plugin/timezone'
import utc from 'dayjs/plugin/utc'

dayjs.extend(utc)
dayjs.extend(timezone)

// Open-Meteo covers 16 days, counting today in UTC.
const FORECAST_DAYS = 16

/**
 * Turn a picked date and time into UTC, reading them as clock time in timeZone.
 * Returns null when the clock skips that time (start of daylight saving).
 */
export function toUtcIso(date, time, timeZone) {
  const clock = `${date.format('YYYY-MM-DD')} ${time.format('HH:mm')}`
  const moment = dayjs.tz(clock, timeZone)
  if (moment.tz(timeZone).format('YYYY-MM-DD HH:mm') !== clock) return null
  return moment.utc().format('YYYY-MM-DDTHH:mm:ss[Z]')
}

export function isPast(iso, now = dayjs()) {
  return dayjs(iso).isBefore(now)
}

export function isBeyondForecast(iso, now = dayjs()) {
  const end = now.utc().startOf('day').add(FORECAST_DAYS, 'day')
  return !dayjs(iso).isBefore(end)
}

export function formatDateTime(iso, timeZone) {
  return iso ? dayjs(iso).tz(timeZone).format('ddd D MMM YYYY, HH:mm') : 'Unknown'
}

export function formatShortTime(iso, timeZone) {
  return dayjs(iso).tz(timeZone).format('ddd HH:mm')
}

export const formatDay = (iso, timeZone) => dayjs(iso).tz(timeZone).format('dddd D MMMM YYYY')

export const formatTime = (iso, timeZone) => dayjs(iso).tz(timeZone).format('HH:mm')

/** Calendar day in a time zone, such as 2026-12-25. */
export const dayKey = (iso, timeZone) => dayjs(iso).tz(timeZone).format('YYYY-MM-DD')

export function minutesBetween(start, end) {
  return start && end ? Math.round((Date.parse(end) - Date.parse(start)) / 60_000) : null
}
