import './PatientCard.css'

function PatientCard({ patient }) {
  return (
    <article className="patient-card">
      <p className="patient-id">{patient.id}</p>
      <h3>{patient.name}</h3>
      <p>{patient.condition}</p>
      <div className="patient-meta">
        <span>Age: {patient.age}</span>
        <span className={`risk ${patient.riskLevel.toLowerCase()}`}>
          {patient.riskLevel} Risk
        </span>
      </div>
    </article>
  )
}

export default PatientCard
