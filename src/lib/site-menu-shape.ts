export const MAX_MENU_NAME = 20

export const SITE_MENU_ITEMS = [
  { key: 'about', href: '/about', label: '소개' },
  { key: 'explore', href: '/explore', label: '탐색' },
  { key: 'faq', href: '/faq', label: 'FAQ' },
  // 상단 바에서는 테두리 단추로 따로 그린다(navbar.tsx). 0040 전 DB 에는 저장할 수 없다.
  { key: 'marketing', href: '/marketing', label: '마케팅 대행' },
] as const

export type SiteMenuKey = (typeof SITE_MENU_ITEMS)[number]['key']
export type SiteMenus = Record<SiteMenuKey, { name: string; visible: boolean }>

export const DEFAULT_SITE_MENUS: SiteMenus = {
  about: { name: '소개', visible: true },
  explore: { name: '탐색', visible: true },
  faq: { name: 'FAQ', visible: true },
  marketing: { name: '마케팅 대행', visible: true },
}
