import { useEffect, useState } from 'react'
import sample from './sample.json'

export { sample }
export const API = 'https://pokeapi.co/api/v2'
export const STATS = ['HP', 'Attack', 'Defense', 'Sp. Atk', 'Sp. Def', 'Speed']
export const pretty = (s) => s.replace(/(^|-)(\w)/g, (_, a, b) => (a ? ' ' : '') + b.toUpperCase())
export const total = (p) => p.stats.reduce((a, b) => a + b, 0)
export const art = (id) =>
  id <= 25
    ? `${import.meta.env.BASE_URL}pokemon/${id}.png`
    : `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`

const cache = new Map()

export async function getJson(url, signal) {
  if (cache.has(url)) return cache.get(url)
  const res = await fetch(url, { signal: AbortSignal.any([signal, AbortSignal.timeout(8000)]) })
  if (!res.ok) throw Object.assign(new Error('Request failed'), { status: res.status })
  const data = await res.json()
  cache.set(url, data)
  return data
}

export async function getPokemon(id, signal) {
  const local = sample.find((p) => p.id === id)
  if (local) return local
  const d = await getJson(`${API}/pokemon/${id}`, signal)
  return { id, name: d.name, types: d.types.map((t) => t.type.name), stats: d.stats.map((s) => s.base_stat) }
}

export function useAsync(load, key) {
  const [state, setState] = useState({})
  const [attempt, setAttempt] = useState(0)
  const id = `${key}|${attempt}`
  useEffect(() => {
    const controller = new AbortController()
    load(controller.signal).then(
      (data) => !controller.signal.aborted && setState({ id, data }),
      (error) => !controller.signal.aborted && setState({ id, error })
    )
    return () => controller.abort()
  }, [id])
  const current = state.id === id ? state : {}
  return { ...current, loading: state.id !== id, retry: () => setAttempt((n) => n + 1) }
}
