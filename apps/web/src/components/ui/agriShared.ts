export type Tone = 'green' | 'red' | 'blue'
export type PeriodKey = '24h' | '7 jours' | '30 jours'
export type LatLngTuple = [number, number]

export interface ParcelItem {
  id: string
  name: string
  note: string
  soil: string
  area: string
  hum: number
  status: string
  tone: Tone
  last: string
  action?: boolean
  harvest?: string
  coords: LatLngTuple[]
  custom?: boolean
}

export interface NotifItem {
  id: number
  t: string
  s: string
  read: boolean
}

export interface ChatMsg {
  id: number
  from: 'ai' | 'me'
  diag?: boolean
  body?: string
}

export const CARD =
  'glass-card rounded-[20px]'

export const PILL_TONES: Record<Tone, string> = {
  green: 'bg-[var(--primary-soft-strong)] text-[#2f4b0c] border border-[var(--primary-border)]',
  red: 'bg-red-500/15 text-[#991b1b] border border-red-500/25',
  blue: 'bg-sky-500/15 text-[#075985] border border-sky-500/25',
}

export const STATUS_TONES: Record<Tone, string> = {
  red: 'bg-red-500/15 text-[#991b1b] border border-red-500/25',
  green: 'bg-[var(--primary-soft-strong)] text-[#2f4b0c] border border-[var(--primary-border)]',
  blue: 'bg-sky-500/15 text-[#075985] border border-sky-500/25',
}

export const MAP_PARCEL_COLORS: Record<Tone, { fill: string; stroke: string; badge: string }> = {
  red: { fill: '#ef4444', stroke: '#fecaca', badge: '#dc2626' },
  green: { fill: '#84cc16', stroke: '#d9f99d', badge: '#4d7c0f' },
  blue: { fill: '#38bdf8', stroke: '#bae6fd', badge: '#0284c7' },
}

export const MOUILA_CENTER: LatLngTuple = [-1.8686, 11.0558]

export const INITIAL_PARCELS: ParcelItem[] = [
  {
    id: 'A',
    name: 'Manioc',
    note: 'Variété locale améliorée',
    soil: 'Ferrallitique',
    area: '3,5 ha',
    hum: 24,
    status: 'À irriguer',
    tone: 'red',
    last: "Aujourd'hui, 10:15",
    action: true,
    harvest: 'Nov 2024',
    coords: [
      [-1.8674, 11.0544],
      [-1.8671, 11.0563],
      [-1.8686, 11.0566],
      [-1.8689, 11.0547],
    ],
  },
  {
    id: 'B',
    name: 'Maïs doux',
    note: 'Stade végétatif V6',
    soil: 'Sableux',
    area: '2,0 ha',
    hum: 48,
    status: 'Normal',
    tone: 'green',
    last: "Aujourd'hui, 10:12",
    harvest: 'Août 2024',
    coords: [
      [-1.8676, 11.0525],
      [-1.8674, 11.0541],
      [-1.8690, 11.0543],
      [-1.8692, 11.0527],
    ],
  },
  {
    id: 'C',
    name: 'Banane plantain',
    note: 'Plantation dense',
    soil: 'Argileux',
    area: '4,2 ha',
    hum: 62,
    status: 'À surveiller (Fort)',
    tone: 'blue',
    last: "Aujourd'hui, 09:55",
    harvest: 'Oct 2024',
    coords: [
      [-1.8669, 11.0567],
      [-1.8666, 11.0587],
      [-1.8684, 11.0590],
      [-1.8687, 11.0570],
    ],
  },
  {
    id: 'D',
    name: 'Riz pluvial',
    note: 'Bas-fonds hydromorphes',
    soil: 'Hydromorphe',
    area: '2,8 ha',
    hum: 55,
    status: 'Optimal',
    tone: 'green',
    last: "Aujourd'hui, 09:40",
    harvest: 'Sept 2024',
    coords: [
      [-1.8691, 11.0548],
      [-1.8689, 11.0568],
      [-1.8704, 11.0571],
      [-1.8706, 11.0550],
    ],
  },
]

export const FERT_COLORS = [
  '#b91c1c', '#c0261b', '#c62f1a', '#d24a16', '#e0661a', '#ea8118', '#f2a41a', '#f5c31c', '#f5d81e',
  '#e3e224', '#d9f99d', '#c6f26b', '#bef264', '#a3e635', '#84cc16', '#84cc16', '#65a30d', '#65a30d',
  '#4d7c0f', '#4d7c0f', '#c6f26b', '#c6f26b', '#c6f26b', '#c6f26b', '#c6f26b', 'rgba(22,22,22,0.08)', 'rgba(22,22,22,0.08)',
  'rgba(22,22,22,0.08)', 'rgba(22,22,22,0.08)', 'rgba(22,22,22,0.08)',
]

export const CHART_SETS: Record<PeriodKey, { sub: string; data: { d: string; label: string; h: number; r: number }[] }> = {
  '24h': {
    sub: 'Suivi continu sur 24 heures avec seuils de tolérance agronomique',
    data: [
      { d: '00h', label: "Aujourd'hui 00h", h: 46, r: 0 },
      { d: '03h', label: "Aujourd'hui 03h", h: 47, r: 0 },
      { d: '06h', label: "Aujourd'hui 06h", h: 49, r: 2 },
      { d: '09h', label: "Aujourd'hui 09h", h: 44, r: 0 },
      { d: '12h', label: "Aujourd'hui 12h", h: 36, r: 0 },
      { d: '15h', label: "Aujourd'hui 15h", h: 30, r: 0 },
      { d: '18h', label: "Aujourd'hui 18h", h: 52, r: 14 },
      { d: '21h', label: "Aujourd'hui 21h", h: 58, r: 20 },
    ],
  },
  '7 jours': {
    sub: 'Suivi continu sur 7 jours avec seuils de tolérance agronomique',
    data: [
      { d: 'Lun 18', label: 'Lundi 18 Mai', h: 43, r: 22 },
      { d: 'Mar 19', label: 'Mardi 19 Mai', h: 55, r: 40 },
      { d: 'Mer 20', label: 'Mercredi 20 Mai', h: 47, r: 6 },
      { d: 'Jeu 21', label: 'Jeudi 21 Mai (Pic)', h: 58, r: 24 },
      { d: 'Ven 22', label: 'Vendredi 22 Mai', h: 28, r: 12 },
      { d: 'Sam 23', label: 'Samedi 23 Mai', h: 62, r: 18 },
      { d: 'Dim 24', label: 'Dimanche 24 Mai', h: 50, r: 34 },
    ],
  },
  '30 jours': {
    sub: 'Suivi continu sur 30 jours avec seuils de tolérance agronomique',
    data: Array.from({ length: 10 }, (_, i) => ({
      d: `${3 * i + 1} Mai`,
      label: `${3 * i + 1} Mai`,
      h: Math.round(46 + 12 * Math.sin(i * 0.9) + (i % 3) * 2),
      r: Math.round(18 + 16 * Math.abs(Math.cos(i * 1.3))),
    })),
  },
}

export const humColor = (p: number) => (p < 30 ? '#dc2626' : p > 60 ? '#0284c7' : '#65a30d')

export function computeGeoCentroid(coords: LatLngTuple[]): LatLngTuple {
  if (!coords.length) return MOUILA_CENTER
  const sum = coords.reduce((acc, [lat, lng]) => [acc[0] + lat, acc[1] + lng], [0, 0])
  return [sum[0] / coords.length, sum[1] / coords.length]
}

export function computeLatLngAreaHa(coords: LatLngTuple[]): string {
  if (coords.length < 3) return '0,5 ha'
  const R = 6371000
  const lat0 = (coords[0][0] * Math.PI) / 180
  const pts = coords.map(([lat, lng]) => ({
    x: ((lng * Math.PI) / 180) * R * Math.cos(lat0),
    y: ((lat * Math.PI) / 180) * R,
  }))
  let area = 0
  for (let i = 0; i < pts.length; i++) {
    const j = (i + 1) % pts.length
    area += pts[i].x * pts[j].y - pts[j].x * pts[i].y
  }
  const ha = Math.max(0.1, +(Math.abs(area) / 2 / 10000).toFixed(2))
  return `${ha.toString().replace('.', ',')} ha`
}
