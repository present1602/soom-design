import type { HomePrice } from './home-cta'
import { discountPercent } from '@/lib/landing-package'

/* 플랜 카드의 가격 블록 — 훅이 없어 서버·클라이언트 어디서 불러도 된다.

   두 줄로 읽힌다.
     1) 줄 그은 원래 가격(was)과 할인율 — 원래 가격이 없으면 높이만 지킨다
     2) 판매가(price)를 가장 크게
   금액은 어드민 설정의 분야 가격에서 온다(site-prices.ts). 할인율은 두 금액으로 계산한다. */
const won = (n: number) => n.toLocaleString('ko-KR')

export function PriceStack({
  price,
  was,
  startingAt,
  vat = false,
}: Pick<HomePrice, 'price' | 'was' | 'startingAt'> & {
  vat?: boolean
}) {
  const tilde = startingAt ? '~' : ''
  const pct = discountPercent({ price, was: was ?? null })

  return (
    <div className="text-left">
      <p className="flex min-h-5 flex-wrap items-baseline gap-x-2 text-xs tabular-nums text-ink-faint">
        {pct != null && was != null && (
          <>
            <s className="decoration-ink-faint">
              <span className="sr-only">할인 전 </span>
              {won(was)}원
            </s>
            <span className="font-semibold text-plum">{pct}% 할인</span>
          </>
        )}
      </p>
      <p className="mt-1 flex flex-wrap items-baseline gap-1.5">
        <b className="text-[2rem] leading-[1.15] font-semibold tracking-[-0.04em] tabular-nums text-ink">{won(price)}</b>
        <small className="text-sm text-ink-soft">원{tilde}</small>
      </p>
      {vat && <p className="mt-0.5 text-[11px] text-ink-faint">VAT 별도</p>}
    </div>
  )
}
