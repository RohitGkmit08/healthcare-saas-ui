import PatientCard from '../components/PatientCard.jsx'
import PatientListItem from '../components/PatientListItem.jsx'
import ViewToggle from '../components/ViewToggle.jsx'
import { useAppContext } from '../context/AppContext.jsx'
import './PatientDetailsPage.css'

function PatientDetailsPage() {
  const {
    filteredPatients,
    patientView,
    setPatientView,
    searchQuery,
    setSearchQuery,
  } = useAppContext()

  return (
    <section>
      <div className="patients-header">
        <div>
          <h2>Patient Details</h2>
          <p className="muted">Search and track patient records.</p>
        </div>
        <ViewToggle value={patientView} onChange={setPatientView} />
      </div>

      <input
        className="search-input"
        placeholder="Search by patient name or condition"
        value={searchQuery}
        onChange={(event) => setSearchQuery(event.target.value)}
      />

      {patientView === 'grid' ? (
        <div className="patients-grid">
          {filteredPatients.map((patient) => (
            <PatientCard key={patient.id} patient={patient} />
          ))}
        </div>
      ) : (
        <div className="patients-list">
          {filteredPatients.map((patient) => (
            <PatientListItem key={patient.id} patient={patient} />
          ))}
        </div>
      )}
    </section>
  )
}

export default PatientDetailsPage
