/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useMemo, useState } from 'react'
import { patientSeed } from '../services/patients.js'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [patients] = useState(patientSeed)
  const [patientView, setPatientView] = useState('grid')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredPatients = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    if (!query) return patients

    return patients.filter((patient) => {
      return (
        patient.name.toLowerCase().includes(query) ||
        patient.condition.toLowerCase().includes(query)
      )
    })
  }, [patients, searchQuery])

  const analytics = useMemo(() => {
    const totalPatients = patients.length
    const criticalCases = patients.filter(
      (patient) => patient.riskLevel === 'High',
    ).length
    const admittedThisWeek = patients.filter(
      (patient) => patient.lastVisitDays <= 7,
    ).length
    const activeMonitoring = patients.filter(
      (patient) => patient.monitoringEnabled,
    ).length

    return { totalPatients, criticalCases, admittedThisWeek, activeMonitoring }
  }, [patients])

  const value = useMemo(
    () => ({
      patients,
      filteredPatients,
      analytics,
      patientView,
      setPatientView,
      searchQuery,
      setSearchQuery,
    }),
    [analytics, filteredPatients, patientView, patients, searchQuery],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useAppContext() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useAppContext must be used inside AppProvider')
  }
  return context
}
