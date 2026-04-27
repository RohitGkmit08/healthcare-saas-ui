import { useAppContext } from '../context/AppContext.jsx'
import './AnalyticsPage.css'

function AnalyticsPage() {
  const { analytics } = useAppContext()

  const chartData = [
    { label: 'Critical Cases', value: analytics.criticalCases, color: '#b23b3b' },
    {
      label: 'Active Monitoring',
      value: analytics.activeMonitoring,
      color: '#2f6fb2',
    },
    {
      label: 'Weekly Visits',
      value: analytics.admittedThisWeek,
      color: '#3b8f5a',
    },
  ]

  const maxValue = Math.max(...chartData.map((item) => item.value), 1)

  return (
    <section>
      <h2>Analytics</h2>
      <p className="muted">Simple operational insights for healthcare teams.</p>

      <div className="bar-chart">
        {chartData.map((item) => (
          <div key={item.label} className="bar-row">
            <span>{item.label}</span>
            <div className="bar-track">
              <div
                className="bar-fill"
                style={{
                  width: `${(item.value / maxValue) * 100}%`,
                  backgroundColor: item.color,
                }}
              />
            </div>
            <strong>{item.value}</strong>
          </div>
        ))}
      </div>
    </section>
  )
}

export default AnalyticsPage
