import { Navbar } from '@/components/navbar'
import { MenuManager } from '@/components/admin/menu-manager'
import { DEFAULT_SITE_MENUS } from '@/lib/site-menu-shape'

export default async function Page({ searchParams }: { searchParams: Promise<{ m?: string }> }) {
  const { m } = await searchParams
  const menus = { ...DEFAULT_SITE_MENUS, marketing: { name: m === 'rename' ? '마케팅' : '마케팅 대행', visible: m !== 'hide' } }
  return (
    <div className="pt-40">
      <div id="h"><Navbar menus={menus} /></div>
      <div className="mx-auto max-w-2xl p-6"><MenuManager menus={DEFAULT_SITE_MENUS} loadError={null} /></div>
    </div>
  )
}
