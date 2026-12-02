export type BoardStatus = 'exploring' | 'ready' | 'signed-off' | 'engineering' | 'parked'

export type BoardItem = {
  id: string
  date: string
  title: string
  area: string
  status: BoardStatus
  links: number
}

export const STATUS_COLUMNS: { id: BoardStatus; label: string; dot: string }[] = [
  { id: 'exploring', label: 'Exploring', dot: 'bg-muted-foreground' },
  { id: 'ready', label: 'Ready for review', dot: 'bg-warning' },
  { id: 'signed-off', label: 'Signed off', dot: 'bg-success' },
  { id: 'engineering', label: 'With engineering', dot: 'bg-foreground' },
  { id: 'parked', label: 'Parked', dot: 'bg-border' },
]

export const AREA_ORDER = [
  'Sportsbook',
  'Combos',
  'Event page',
  'Betslip',
  'Navigation',
  'Mobile',
  'Homepage',
  'Casino',
  'Search',
  'Tooling',
] as const

export const VERSIONS: { id: string; label: string; count?: number; live?: boolean }[] = [
  { id: 'v1', label: 'Current site', count: 109, live: true },
  { id: 'v2', label: 'Next site' },
  { id: 'v3', label: 'Markets' },
  { id: 'v5', label: 'Combos', count: 17 },
]

const ready = (id: string, date: string, title: string, area: string, links = 0): BoardItem => ({
  id,
  date,
  title,
  area,
  status: 'ready',
  links,
})

export const BOARD_ITEMS: BoardItem[] = [
  ready('DS-0028', '2 Dec', 'Shareable URLs for the changelog, journeys and the Intercom layer', 'Tooling'),
  ready('DS-0027', '2 Dec', 'Intercom: Design library links', 'Navigation', 1),
  ready('DS-0026', '2 Dec', 'Demo library: versions, elements and scenarios', 'Tooling', 2),
  ready('DS-0025', '2 Dec', 'Changelog with isolated components', 'Tooling'),
  ready('DS-0024', '1 Dec', 'iPhone status bar and quick-link taps', 'Mobile'),
  ready('DS-0023', '1 Dec', 'Casino search guardrails', 'Search'),
  ready('DS-0022', '1 Dec', 'Game page for logged-out players', 'Casino'),
  ready('DS-0021', '26 Nov', 'Casino games open without forcing a deposit', 'Casino'),
  ready('DS-0020', '26 Nov', 'Homepage on V5 sports parts', 'Homepage', 4),
  ready('DS-0019', '26 Nov', 'Edge fades on carousels and banners', 'Navigation', 1),
  ready('DS-0018', '26 Nov', 'Combos in the navigation, Mega Combos', 'Combos', 1),
  ready('DS-0017', '26 Nov', 'All leagues dropdown and tap feedback', 'Navigation', 1),
  ready('DS-0016', '26 Nov', 'Bet stack fixes in the builder', 'Betslip'),
  ready('DS-0015', '26 Nov', 'Combo builder slip on phones', 'Combos', 1),
  ready('DS-0014', '26 Nov', 'Whole-card press on market cards', 'Sportsbook', 1),
  ready('DS-0013', '26 Nov', 'Readable spread rows', 'Sportsbook', 1),
  ready('DS-0012', '26 Nov', 'Mobile pass (sportsbook)', 'Mobile', 1),
  ready('DS-0011', '26 Nov', 'Betslip: combo header, bet-type filter, stake cue', 'Betslip', 1),
  ready('DS-0010', '26 Nov', 'Combo boost meter', 'Combos', 1),
  ready('DS-0009', '26 Nov', 'Ticket-style bet receipt', 'Betslip', 1),
  ready('DS-0008', '26 Nov', 'Match trackers for every sport', 'Event page', 1),
  ready('DS-0007', '26 Nov', 'Sports Activity feed', 'Sportsbook', 1),
  ready('DS-0006', '26 Nov', 'League pages and league switching', 'Navigation'),
  ready('DS-0005', '25 Nov', 'Bet stack after placing', 'Betslip'),
  ready('DS-0004', '25 Nov', 'Event page: chance chart and sticky rail', 'Event page'),
  ready('DS-0003', '25 Nov', 'Market views, sort and shelves', 'Sportsbook', 1),
  ready('DS-0002', '25 Nov', 'Combo builder', 'Combos', 2),
  ready('DS-0001', '25 Nov', 'Sportsbook as a prediction exchange (V5 Combos)', 'Sportsbook', 1),
]

export function countBy<T>(items: T[], key: (item: T) => string): Record<string, number> {
  return items.reduce<Record<string, number>>((acc, item) => {
    const k = key(item)
    acc[k] = (acc[k] ?? 0) + 1
    return acc
  }, {})
}
