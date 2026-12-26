import { useEffect } from 'react'
import { pretty, STATS, total } from './api.js'
import { multiplier, TYPES } from './types.js'
import { MAX, useTeam } from './useTeam.jsx'

export const useTitle = (title) => {
  useEffect(() => {
    document.title = `${title} | Pokédex Field Guide`
  }, [title])
}

export const Types = ({ types }) => (
  <p className="types">{types.map((t) => <span key={t} className={`type ${t}`}>{pretty(t)}</span>)}</p>
)

export function TeamButton({ id, name }) {
  const { team, toggle } = useTeam()
  const on = team.includes(id)
  const full = !on && team.length >= MAX
  return (
    <button onClick={() => toggle(id)} disabled={full} aria-label={`${on ? 'Remove' : 'Add'} ${name}`}>
      {on ? '✓ Remove' : full ? 'Team full (6 of 6)' : '+ Add to team'}
    </button>
  )
}

export const Stats = ({ stats }) => (
  <ul className="stats">
    {STATS.map((label, i) => (
      <li key={label}>
        <span>{label}</span>
        <meter min="0" max="255" value={stats[i]} aria-label={label} />
        <b>{stats[i]}</b>
      </li>
    ))}
    <li><span>Total</span><span /><b>{total({ stats })}</b></li>
  </ul>
)

export function Matchups({ types }) {
  const all = TYPES.map((t) => [t, multiplier(t, types)])
  const groups = [['Weak to', (m) => m > 1], ['Resistant to', (m) => m > 0 && m < 1], ['Immune to', (m) => m === 0]]
  return groups.map(([label, test]) => (
    <p key={label}>
      <strong>{label}: </strong>
      {all.filter(([, m]) => test(m)).map(([t, m]) => `${pretty(t)} ${m}×`).join(', ') || 'None'}
    </p>
  ))
}
