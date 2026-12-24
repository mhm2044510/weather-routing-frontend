// Checked for colour-blind separation and contrast on the card colour.
export const SERIES = { wind: '#199e70', rain: '#3987e5', snow: '#c98500' }

export const axisStyle = {
  stroke: 'var(--app-line)',
  tick: { fill: 'var(--app-muted)', fontSize: 13 },
  tickLine: false,
}

export const tooltipStyle = {
  contentStyle: {
    background: 'var(--app-raised)',
    border: `1px solid var(--app-line)`,
    borderRadius: 6,
  },
  labelStyle: { color: 'var(--app-ink)' },
  itemStyle: { color: 'var(--app-ink)' },
}
