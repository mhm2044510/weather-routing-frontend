import { MenuFoldOutlined, MenuUnfoldOutlined } from '@ant-design/icons'
import { Button } from 'antd'
import MapArea from './MapArea'
import ResultsPanel from './ResultsPanel'

/** Routes, risks and recommendation: the main tab of the results. */
export default function Overview({ results, ui }) {
  return (
    <div className="flex min-h-0 flex-1 flex-col border-t border-line lg:flex-row-reverse">
      <MapArea results={results} ui={ui} />
      <aside
        aria-label="Trip results"
        className={`border-line lg:overflow-y-auto lg:border-r ${ui.panelOpen ? 'px-4 pt-1 pb-4 lg:w-96 lg:shrink-0' : 'p-1'}`}
      >
        <Button
          className="hidden! lg:inline-flex!"
          type="text"
          icon={ui.panelOpen ? <MenuFoldOutlined /> : <MenuUnfoldOutlined />}
          aria-label={ui.panelOpen ? 'Hide the results panel' : 'Show the results panel'}
          onClick={() => ui.setPanelOpen(!ui.panelOpen)}
        >
          {ui.panelOpen && 'Hide panel'}
        </Button>
        <div className={ui.panelOpen ? '' : 'px-3 lg:hidden'}>
          <ResultsPanel results={results} ui={ui} />
        </div>
      </aside>
    </div>
  )
}
