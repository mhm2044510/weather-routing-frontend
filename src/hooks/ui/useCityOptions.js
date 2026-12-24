import { useState } from 'react'
import { MIN_CITY_LETTERS, useCitySearch } from '../queries/useCitySearch'
import { useDebouncedValue } from './useDebouncedValue'

const DEBOUNCE_MS = 400

/** Search text, options and messages of one city field. */
export function useCityOptions(state) {
  const [text, setText] = useState('')
  const typed = text.trim()
  const search = useDebouncedValue(typed, DEBOUNCE_MS)
  const { data = [], error, isFetching, refetch } = useCitySearch({ state, search })

  const waiting = typed !== search || isFetching
  const active = typed.length >= MIN_CITY_LETTERS

  // The backend plans with the most populated city of a name, which comes first.
  const cities = data.filter(
    (city, index) => data.findIndex((other) => other.name === city.name) === index,
  )

  let message = 'No city found in this state.'
  if (!active) message = `Type at least ${MIN_CITY_LETTERS} letters.`
  else if (waiting) message = 'Searching'
  else if (error) message = error.message

  return {
    cities: active && !error ? cities : [],
    loading: active && waiting,
    message,
    onSearch: setText,
    retry: active && error && !waiting ? refetch : null,
  }
}
