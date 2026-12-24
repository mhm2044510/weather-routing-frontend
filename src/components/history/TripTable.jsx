import { Table } from 'antd'
import { Link } from 'react-router'
import { formatDateTime } from '../../utils/dateUtils'
import { formatNumber } from '../../utils/formatters'

const columns = (timeZone) => [
  {
    title: 'Trip',
    key: 'trip',
    render: (_, trip) => (
      <Link
        to={`/trips/${trip.tripId}`}
        className="font-semibold text-accentSoft underline-offset-4 hover:underline"
      >
        {trip.origin} to {trip.destination}
      </Link>
    ),
  },
  {
    title: 'Departure',
    dataIndex: 'departureDateTime',
    render: (value) => formatDateTime(value, timeZone),
  },
  {
    title: 'Load',
    key: 'load',
    responsive: ['lg'],
    render: (_, trip) => formatNumber(trip.loadWeight, trip.loadUnit),
  },
  {
    title: 'Route recommended',
    dataIndex: 'recommendedRouteId',
    responsive: ['md'],
    render: (value) => (value === null ? 'No' : 'Yes'),
  },
  {
    title: 'Planned',
    dataIndex: 'createdAt',
    responsive: ['lg'],
    render: (value) => formatDateTime(value, timeZone),
  },
]

export default function TripTable({
  trips,
  total,
  page,
  pageSize,
  loading,
  timeZone,
  onPageChange,
}) {
  return (
    <Table
      rowKey="tripId"
      columns={columns(timeZone)}
      dataSource={trips}
      loading={loading}
      pagination={{
        current: page,
        pageSize,
        total,
        showSizeChanger: false,
        hideOnSinglePage: true,
        onChange: onPageChange,
      }}
    />
  )
}
