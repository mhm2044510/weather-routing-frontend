import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { WEATHER_FIELDS } from '../../config/weatherFields'
import { ThemeContext } from '../../context/ThemeContext'
import WeatherLegend from './WeatherLegend'

const render = (highest) =>
  renderToStaticMarkup(
    <ThemeContext value={{ name: 'dark' }}>
      <WeatherLegend field={WEATHER_FIELDS[0]} highest={highest} />
    </ThemeContext>,
  )

describe('weather legend', () => {
  it('says that the colours between checkpoints are estimates', () => {
    expect(render(30)).toContain(
      'Between checkpoints: an estimate from the two nearest ones, not a forecast or a measurement',
    )
  })

  it('explains missing forecasts and never calls them 0', () => {
    expect(render(30)).toContain('Forecast missing')
    expect(render(null)).toContain('No data')
    expect(render(0)).toContain('0 at every checkpoint that has a forecast')
  })
})
