import { createContext, useContext, useState } from 'react'

const IntentContext = createContext({ intent: 'site', ver: 0, setIntent: () => {} })

export function IntentProvider({ children }) {
  // `ver` bumps on every selection so re-picking the same intent re-renders (resets) the form, as before.
  const [state, set] = useState({ intent: 'site', ver: 0 })
  const setIntent = (k) => set((s) => ({ intent: k, ver: s.ver + 1 }))
  return <IntentContext.Provider value={{ intent: state.intent, ver: state.ver, setIntent }}>{children}</IntentContext.Provider>
}

export const useIntent = () => useContext(IntentContext)
