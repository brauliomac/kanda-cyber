export type Player = {
  name: string
  province: string
  xp: number
  level: string
}

// Ranking nacional simulado (demo) — povoado para mostrar competição entre províncias.
export const seedLeaderboard: Player[] = [
  { name: 'Nzinga M.', province: 'Luanda', xp: 4820, level: 'Embaixador Cyber' },
  { name: 'Kambata J.', province: 'Benguela', xp: 4310, level: 'Embaixador Cyber' },
  { name: 'Domingos C.', province: 'Huambo', xp: 3990, level: 'Guardião' },
  { name: 'Esperança T.', province: 'Huíla', xp: 3640, level: 'Guardião' },
  { name: 'Mateus L.', province: 'Cabinda', xp: 3120, level: 'Guardião' },
  { name: 'Aurora P.', province: 'Uíge', xp: 2870, level: 'Guardião' },
  { name: 'Kudissanga A.', province: 'Malanje', xp: 2510, level: 'Guardião' },
  { name: 'Bento S.', province: 'Namibe', xp: 2180, level: 'Iniciado' },
  { name: 'Lukeny F.', province: 'Lunda-Norte', xp: 1940, level: 'Iniciado' },
  { name: 'Teresa M.', province: 'Cuanza-Sul', xp: 1605, level: 'Iniciado' },
]

export type ProvinceScore = { province: string; xp: number; players: number }

export const provinceRanking: ProvinceScore[] = [
  { province: 'Luanda', xp: 184200, players: 5120 },
  { province: 'Benguela', xp: 96300, players: 2740 },
  { province: 'Huambo', xp: 71800, players: 2110 },
  { province: 'Huíla', xp: 64500, players: 1880 },
  { province: 'Cabinda', xp: 41200, players: 1230 },
  { province: 'Uíge', xp: 33800, players: 980 },
  { province: 'Malanje', xp: 28100, players: 760 },
  { province: 'Lunda-Norte', xp: 19400, players: 540 },
]
