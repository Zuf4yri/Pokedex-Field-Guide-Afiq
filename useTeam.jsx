import { createContext, useContext, useEffect, useState } from 'react'

const Team = createContext()
const KEY = 'pokedex.team.v1'
export const MAX = 6

function load() {
  try {
    const ids = JSON.parse(localStorage.getItem(KEY))
    return [...new Set(ids.filter((id) => Number.isInteger(id) && id > 0 && id <= 1025))].slice(0, MAX)
  } catch {
    return []
  }
}

export function TeamProvider({ children }) {
  const [team, setTeam] = useState(load)
  useEffect(() => localStorage.setItem(KEY, JSON.stringify(team)), [team])
  const toggle = (id) =>
    setTeam((t) => (t.includes(id) ? t.filter((x) => x !== id) : t.length < MAX ? [...t, id] : t))
  return <Team.Provider value={{ team, toggle, clear: () => setTeam([]) }}>{children}</Team.Provider>
}

export const useTeam = () => useContext(Team)
