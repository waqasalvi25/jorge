export type NavItem = { label: string; href: string; ready: boolean }

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '/', ready: true },
  { label: 'Historical Journey', href: '/historical-journey', ready: true },
  { label: 'Satellite Missions', href: '/satellite-missions', ready: true },
  { label: 'Scientific Breakthroughs', href: '/scientific-breakthroughs', ready: false },
  { label: 'Earth Science', href: '/earth-science', ready: false },
  { label: 'NASA & JPL History', href: '/nasa-jpl-history', ready: false },
  { label: 'Satellite Technology', href: '/satellite-technology', ready: false },
  { label: 'GHRSST', href: '/ghrsst', ready: false },
  { label: 'Data Centers', href: '/data-centers', ready: false },
  { label: 'Weather Forecasting', href: '/weather-forecasting', ready: false },
  { label: 'Future of Earth Observation', href: '/future-of-earth-observation', ready: false },
  { label: 'About', href: '/about', ready: false },
]

export const COMING_SOON = NAV_ITEMS.filter((item) => !item.ready)

export function findComingSoon(slug: string) {
  return COMING_SOON.find((item) => item.href === `/${slug}`)
}
