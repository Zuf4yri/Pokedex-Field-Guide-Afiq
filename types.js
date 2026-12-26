const chart = {
  normal: ['', 'rock steel', 'ghost'],
  fire: ['grass ice bug steel', 'fire water rock dragon', ''],
  water: ['fire ground rock', 'water grass dragon', ''],
  electric: ['water flying', 'electric grass dragon', 'ground'],
  grass: ['water ground rock', 'fire grass poison flying bug dragon steel', ''],
  ice: ['grass ground flying dragon', 'fire water ice steel', ''],
  fighting: ['normal ice rock dark steel', 'poison flying psychic bug fairy', 'ghost'],
  poison: ['grass fairy', 'poison ground rock ghost', 'steel'],
  ground: ['fire electric poison rock steel', 'grass bug', 'flying'],
  flying: ['grass fighting bug', 'electric rock steel', ''],
  psychic: ['fighting poison', 'psychic steel', 'dark'],
  bug: ['grass psychic dark', 'fire fighting poison flying ghost steel fairy', ''],
  rock: ['fire ice flying bug', 'fighting ground steel', ''],
  ghost: ['psychic ghost', 'dark', 'normal'],
  dragon: ['dragon', 'steel', 'fairy'],
  dark: ['psychic ghost', 'fighting dark fairy', ''],
  steel: ['ice rock fairy', 'fire water electric steel', ''],
  fairy: ['fighting dragon dark', 'fire poison steel', ''],
}

export const TYPES = Object.keys(chart)

const has = (list, type) => list.split(' ').includes(type)
const hit = (attack, defend) => {
  const [strong, weak, none] = chart[attack]
  return has(none, defend) ? 0 : has(strong, defend) ? 2 : has(weak, defend) ? 0.5 : 1
}

export const multiplier = (attack, types) => types.reduce((m, t) => m * hit(attack, t), 1)

export const coverage = (members) =>
  TYPES.filter((d) => members.some((p) => p.types.some((a) => hit(a, d) === 2)))

export const sharedWeaknesses = (members) =>
  TYPES.filter((a) => members.filter((p) => multiplier(a, p.types) > 1).length >= 2)
