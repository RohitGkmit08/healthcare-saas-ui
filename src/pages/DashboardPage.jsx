import { useState } from 'react'
import { useAppContext } from '../context/AppContext.jsx'
import { triggerLocalNotification } from '../services/notificationService.js'
import './DashboardPage.css'

function DashboardPage() {
  const { analytics } = useAppContext()
  const [notificationMessage, setNotificationMessage] = useState('')

  const sendReminder = async () => {
    const result = await triggerLocalNotification(
      'CareOps Reminder',
      'Daily triage review starts in 15 minutes.',
    )
    setNotificationMessage(result.message)
  }

  return (
    <section>
      <h2>Dashboard</h2>
      <p className="muted">Quick overview of patient operations.</p>

      <div className="kpi-grid">
        <div className="kpi-card">
          <p>Total Patients</p>
          <h3>{analytics.totalPatients}</h3>
        </div>
        <div className="kpi-card">
          <p>Critical Cases</p>
          <h3>{analytics.criticalCases}</h3>
        </div>
        <div className="kpi-card">
          <p>Visited (7 Days)</p>
          <h3>{analytics.admittedThisWeek}</h3>
        </div>
        <div className="kpi-card">
          <p>On Monitoring</p>
          <h3>{analytics.activeMonitoring}</h3>
        </div>
      </div>

      <div className="notification-box">
        <h3>Notifications</h3>
        <p>Send an alert for operations team.</p>
        <button className="btn" onClick={sendReminder}>
          Trigger Local Notification
        </button>
        {notificationMessage && <p className="muted">{notificationMessage}</p>}
      </div>
    </section>
  )
}

export default DashboardPage
