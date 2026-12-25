import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { allOff, allOn, applyConsent, readConsent, writeConsent } from './store'

const ConsentContext = createContext(null)

export function ConsentProvider({ children }) {
  // null = no choice yet: every optional category stays off and the banner shows.
  const [record, setRecord] = useState(() => readConsent())
  const [panelOpen, setPanelOpen] = useState(false)

  useEffect(() => { applyConsent(record ? record.prefs : null) }, [record])

  const save = useCallback((prefs) => { setRecord(writeConsent(prefs)); setPanelOpen(false) }, [])

  const value = useMemo(() => ({
    decided: record !== null,
    prefs: record ? record.prefs : allOff(),
    acceptAll: () => save(allOn()),
    rejectAll: () => save(allOff()),
    save,
    allow: (category) => save({ ...(record ? record.prefs : allOff()), [category]: true }),
    panelOpen,
    openPanel: () => setPanelOpen(true),
    closePanel: () => setPanelOpen(false),
  }), [record, panelOpen, save])

  return <ConsentContext.Provider value={value}>{children}</ConsentContext.Provider>
}

export const useConsent = () => useContext(ConsentContext)
