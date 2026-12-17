import 'server-only'
import { cacheLife, cacheTag } from 'next/cache'
import { listSpecialtiesWithPrices } from './specialties'
import { DEFAULT_SITE_PRICES, PRICE_SPECIALTY, type SalePrice, type SiteKind, type SitePrices } from './landing-package'

/* 홈 플랜 카드·소개 견적표의 금액 — 어드민 설정 → 전문 분야의 '디자인 + 개발' 기본 칸을 읽는다.

   판매가(시작가)가 비었거나 분야를 못 찾으면 그 상품만 대비값(DEFAULT_SITE_PRICES)을 쓴다.
   원래 가격은 판매가보다 클 때만 줄을 긋는다 — 어드민 가격 칸과 같은 규칙이다.
   숨긴 분야도 읽는다(랜딩페이지 개발은 탐색에서만 숨겼다).

   홈·소개는 미리 그려 두는 화면이라 캐시한다. 어드민이 분야 가격·이름을 저장하면
   SITE_PRICES_TAG 를 지워 바로 다시 읽는다(admin/settings/actions.ts refreshSpecialties).
   DB 를 직접 고친 경우에도 몇 분 안에 따라오게 캐시는 분 단위로 둔다(marketing-models.ts 와 같다). */
export const SITE_PRICES_TAG = 'site-prices'

export async function getSitePrices(): Promise<SitePrices> {
  'use cache'
  cacheTag(SITE_PRICES_TAG)
  cacheLife('minutes')
  const prices: SitePrices = { ...DEFAULT_SITE_PRICES }
  let specialties: Awaited<ReturnType<typeof listSpecialtiesWithPrices>>
  try {
    specialties = await listSpecialtiesWithPrices()
  } catch (e) {
    console.error('[site-prices] 분야 가격 조회 실패:', e instanceof Error ? e.message : 'unknown')
    return prices
  }

  for (const [kind, name] of Object.entries(PRICE_SPECIALTY) as [SiteKind, string][]) {
    const basic = specialties.find((s) => s.name === name)?.prices.design_dev?.basic
    if (basic?.price == null) {
      console.warn(`[site-prices] '${name}' 디자인 + 개발 판매가가 없어 기본값을 씁니다.`)
      continue
    }
    const sale: SalePrice = {
      price: basic.price,
      was: basic.originalPrice != null && basic.originalPrice > basic.price ? basic.originalPrice : null,
    }
    prices[kind] = sale
  }
  return prices
}
