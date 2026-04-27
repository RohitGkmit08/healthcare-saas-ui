import './PatientListItem.css'

function PatientListItem({ patient }) {
  return (
    <div className="patient-row">
      <strong>{patient.name}</strong>
      <span>{patient.condition}</span>
      <span>{patient.age} years</span>
      <span className={`risk-tag ${patient.riskLevel.toLowerCase()}`}>
        {patient.riskLevel}
      </span>
      <span>Last visit: {patient.lastVisitDays} days ago</span>
    </div>
  )
}

export default PatientListItem
