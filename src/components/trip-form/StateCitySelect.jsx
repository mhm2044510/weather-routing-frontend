import { Button, Form, Select } from 'antd'
import { useCityOptions } from '../../hooks/ui/useCityOptions'

export default function StateCitySelect({
  field,
  label,
  states,
  onCityChange,
  cityRules = [],
  cityDependencies,
}) {
  const state = Form.useWatch([field, 'stateCode'])
  const { cities, loading, message, onSearch, retry } = useCityOptions(state)

  return (
    <>
      <Form.Item
        name={[field, 'stateCode']}
        label={`${label} state`}
        rules={[{ required: true, message: 'Choose a state.' }]}
      >
        <Select
          showSearch={{ optionFilterProp: 'label' }}
          loading={states.isFetching}
          placeholder="Choose a state"
          options={states.data?.map(({ code, name }) => ({ value: code, label: name }))}
        />
      </Form.Item>
      <Form.Item
        name={[field, 'city']}
        label={`${label} city`}
        dependencies={cityDependencies}
        rules={[{ required: true, message: 'Choose a city from the list.' }, ...cityRules]}
      >
        <Select
          // A new state starts a new search.
          key={state}
          disabled={!state}
          showSearch={{ filterOption: false, onSearch }}
          loading={loading}
          placeholder={state ? 'Search for a city' : 'Choose a state first'}
          options={cities.map(({ name }) => ({ value: name, label: name }))}
          onSelect={(name) => onCityChange(cities.find((city) => city.name === name))}
          notFoundContent={
            <div className="flex items-center justify-between gap-2 py-1" role="status">
              <span>{message}</span>
              {retry && (
                <Button size="small" onClick={() => retry()}>
                  Try again
                </Button>
              )}
            </div>
          }
        />
      </Form.Item>
    </>
  )
}
