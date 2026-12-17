import type { Metadata } from 'next'
import { AboutInquiryButton } from '@/components/about-inquiry-button'
import { DeviceMockup } from '@/components/about/device-mockup'
import { EstimateBuilder } from '@/components/about/estimate-builder'
import Image from 'next/image'
import appShot from '@/assets/about/app-nople.png'
import { ServiceTabs } from '@/components/about/service-tabs'
import { DetailShowcase } from '@/components/about/detail-showcase'
import {
  APP_INQUIRY_CATEGORY,
  DETAIL_INQUIRY_CATEGORY,
} from '@/lib/landing-package'
import { ABOUT_INQUIRY_CATEGORY, SITE_KINDS, OPEN_EVENT_LABEL, LANDING_INCLUDES, SAMPLE_SITE_URL, discountPercent, won, type SitePrices } from '@/lib/landing-package'
import { getSitePrices } from '@/lib/site-prices'

export const metadata: Metadata = {
  title: '소개',
  description: '전문 디자이너의 감각에 개발자의 교육과 검수를 더합니다. SOOM의 디자인, 비용, 개발에 대한 세 가지 약속을 소개합니다.',
  alternates: { canonical: '/about' },
}

const container = 'mx-auto max-w-[1200px] px-5 md:px-10'
const eyebrow = 'eyebrow'

/* description 은 문단 배열이다 — 한 칸이 한 문단으로 나간다.
   예전에는 한 줄에 <br/> 를 적었는데, React 는 문자열 안의 태그를 글자
   그대로 그리므로 화면에 "<br/>" 이 보였다. 줄을 나누려면 여기서 쪼갠다. */
const PROMISES = [
  {
    label: 'DESIGN',
    title: '브랜드의 개성을 담습니다.',
    description: [
      '전문 디자이너가 브랜드와 상품, 고객을 이해하고 화면을 설계합니다.',
      '보기 좋은 디자인에서 한 걸음 더 나아가, 문의와 구매로 이어지는 경험을 고민합니다.',
    ],
    detail: '브랜드 · 타겟 · 사용자 경험',
  },
  {
    label: 'PRICE',
    title: '비용은 합리적으로.',
    description: [
      'SOOM은 디자이너 친화적 수익모델로 디자이너에게 프로젝트(디자인 + 개발) 의뢰 건은 최소 50% 이상, 디자인 의뢰 건은 90% 이상의 수익을 배분합니다.',
      '플랫폼 수수료도 낮추고 ai 효율적 활용을 장려해 비용을 낮춥니다.',
    ],
    detail: '효율적인 제작 · 낮은 수수료',
  },
  {
    label: 'DEVELOPMENT',
    title: '완성도를 보장합니다.',
    description: [
      '리드개발자가 꼼꼼히 코드품질과 기능을 검수하고 코드를 개선해 클라이언트에게 전달합니다.',
    ],
    detail: '코드 품질 보장',
  },
]

const RESPONSIBILITIES = [
  {
    title: '심사를 거친 디자이너',
    description: [
      'SOOM의 디자이너는 심사를 거쳐 등록됩니다.',
      '심사를 통과한 전문 디자이너가 프로젝트를 진행합니다.',
    ],
  },
  {
    title: 'SOOM이 책임지는 결과물',
    description: [
      'SOOM은 디자이너와 고객을 연결하는 단순 중개 플랫폼이 아닙니다.',
      '결과물의 품질을 직접 확인하고, SOOM이 책임지고 보장합니다.',
    ],
  },
  {
    title: '사후 관리도 SOOM이 직접',
    description: [
      '제작이 끝난 뒤에도 SOOM이 사후 관리의 주체가 됩니다.',
      '필요한 소통과 관리를 직접 이끌며, 완성 이후까지 책임 있게 함께합니다.',
    ],
  },
]

const STEPS = [
  {
    title: '의뢰·상담 & 디자이너 선정',
    description: '필요한 작업과 브랜드의 방향을 함께 정리합니다.\n디자이너를 직접 선택해 의뢰도 가능합니다.',
  },
  { title: '디자인 · 개발', description: '' },
  { title: '검수 · 배포', description: '개발자의 코드·기능 검수를 거쳐 서비스를 공개합니다.' },
]

export default async function AboutPage() {
  const prices = await getSitePrices()
  return (
    <main className="flex-1 bg-paper text-ink">
      <section aria-labelledby="about-title" className="relative isolate overflow-hidden bg-paper">
        {/* 오른쪽 위에서 옅게 번지는 장밋빛 — 홈 히어로와 같은 바탕 */}
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_85%_10%,rgb(236_217_212/0.6),transparent_55%)]" />
        <div className={`${container} py-16 md:py-24`}>
          <p className={eyebrow}>About SOOM</p>
          <div className="mt-6 grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-16">
            <h1 id="about-title" className="text-[1.6rem] font-medium leading-[1.35] sm:text-[clamp(1.75rem,3.4vw,2.6rem)] tracking-[-0.045em] text-balance">
              전문 디자이너의 감각적인 디자인에 더해
              <br />
              전문 개발자가 신뢰를 보장합니다.
              <span className="serif-i mt-1 block text-[1.35em] leading-[1.1]">Made by designers.</span>
            </h1>
            <div>
              {/* <p className="text-base font-semibold leading-relaxed md:text-lg">
                전문 디자이너가 만들고,
                <br />
                개발자가 함께 완성합니다.
              </p> */}
              <p className="mt-4 max-w-md text-[15px] leading-[1.85] text-neutral-600">
                AI가 만드는 속도에 전문가의 기획과 브랜딩 감각을 녹여냅니다.<br/>
                회사와 고객특성을 잘 반영한 <span className="text-violet-600">고객을 끌어드리는 감각적인 웹사이트 제작을 합리적인 비용</span>으로 의뢰하세요.
              </p>
            </div>
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-5 md:mt-12 md:gap-8">
            <AboutInquiryButton category={ABOUT_INQUIRY_CATEGORY} />
          </div>
        </div>
      </section>

      <section id="about-promises" aria-labelledby="promises-title" className="scroll-mt-24">
        <div className={`${container} py-16 md:py-20`}>
          <p className={eyebrow}>OUR PROMISES</p>
          <h2 id="promises-title" className="mt-4 text-[clamp(1.625rem,2.6vw,2.25rem)] font-medium leading-snug tracking-[-0.035em]">
            좋은 결과를 위한 세 가지 약속
          </h2>
          <div className="mt-10 grid gap-8 md:grid-cols-3 md:gap-10">
            {PROMISES.map((promise, index) => (
              <article key={promise.label} className="flex min-w-0 flex-col border-t border-line pt-6">
                <p className="flex items-baseline justify-between gap-3 text-[11px] font-medium tracking-[0.12em] text-neutral-500">
                  {promise.label}
                  <span className="font-serif text-2xl italic leading-none text-plum">0{index + 1}</span>
                </p>
                <h3 className="mt-5 text-xl font-semibold leading-snug tracking-[-0.02em]">{promise.title}</h3>
                {/* 문단마다 <p> 를 따로 둔다 — 두 번째 문단부터 위에 간격을 준다 */}
                <div className="mt-4 space-y-3 text-[15px] leading-[1.85] text-neutral-600">
                  {promise.description.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
                <p className="mt-auto pt-6 text-xs font-medium text-violet-700">{promise.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <LandingPackage prices={prices} />
      {/* 의뢰 유형 탭은 세 구역을 감싼 이 안에서만 따라 내려온다 */}
      <div className="relative">
        <ServiceTabs />
        <div id="service-website" className="scroll-mt-32">
          <AddOns prices={prices} />
        </div>
        <AppDesign />
        <DetailDesign />
      </div>

      {/* <section aria-labelledby="about-process-title" className="border-y border-line bg-[#f8f8fa]">
        <div className={`${container} py-16 md:py-20`}>
          <div className="grid gap-5 lg:grid-cols-2 lg:items-end lg:gap-16">
            <div>
              <p className={eyebrow}>HOW WE WORK</p>
            </div>
          </div>
          <ol className="mt-10 grid gap-x-8 gap-y-7 md:grid-cols-3">
            {STEPS.map((step, index) => (
              <li key={step.title} className="border-t border-neutral-300 pt-5">
                <p className="font-mono text-[11px] tracking-wide text-violet-600">STEP 0{index + 1}</p>
                <h3 className="mt-3 text-lg font-bold">{step.title}</h3>
                <p className="mt-2 whitespace-pre-line text-sm leading-[1.85] text-neutral-600">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section> */}

      <section aria-labelledby="about-responsibility-title" className="bg-night text-white">
        <div className={`${container} py-16 md:py-20`}>
          <p className="text-[11px] font-semibold tracking-[0.18em] text-violet-300">THE SOOM STANDARD</p>

          <h2
            id="about-responsibility-title"
            className="mt-4 max-w-3xl text-[clamp(1.5rem,2.6vw,2.125rem)] font-medium leading-[1.45] tracking-[-0.035em]"
          >
            디자이너 선정부터 사후 관리까지,
            <br />
            SOOM이 책임집니다.
          </h2>

          <div className="mt-10 grid gap-x-10 gap-y-8 md:mt-12 md:grid-cols-3">
            {RESPONSIBILITIES.map((item, index) => (
              <article key={item.title} className="min-w-0 border-t border-white/20 pt-6">
                <p className="font-serif text-2xl italic leading-none text-violet-300">0{index + 1}</p>
                <h3 className="mt-3 text-lg font-semibold leading-snug tracking-[-0.02em]">{item.title}</h3>
                <div className="mt-3 space-y-3 text-[15px] leading-[1.85] text-white/70">
                  {item.description.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

/* 랜딩페이지 기본형 — 샘플 사이트 목업 + 포함 내용 + 가격.
   가격은 홈 가격 카드와 같은 어드민 분야 가격(site-prices.ts)이다. 할인율은 두 금액으로 계산한다. */
function LandingPackage({ prices }: { prices: SitePrices }) {
  const { price, was } = prices.landing
  const pct = discountPercent(prices.landing)
  return (
    <section id="landing-package" aria-labelledby="landing-package-title" className="scroll-mt-24 border-t border-line bg-paper-2">
      <div className={`${container} py-16 md:py-24`}>
        <p className={eyebrow}>LANDING PACKAGE</p>
        <div className="mt-4 grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-center lg:gap-16">
          {/* 목업 — 넓은 화면에서는 오른쪽 글보다 먼저 눈에 들어오게 왼쪽에 */}
          <div className="order-2 lg:order-1">
            <DeviceMockup />
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-3">
              <a
                href={SAMPLE_SITE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-11 items-center gap-2 border border-ink bg-ink px-5 text-sm font-semibold text-paper transition hover:border-plum hover:bg-plum focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-500"
              >
                View sample web
                <span aria-hidden className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
                <span className="sr-only">(새 창)</span>
              </a>
              <span className="text-xs text-neutral-500">샘플 · 결 스페이스 (건축·인테리어 스튜디오)</span>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <h2 id="landing-package-title" className="text-[clamp(1.75rem,3vw,2.5rem)] font-medium leading-tight tracking-[-0.04em]">
              랜딩페이지 기본형
              <span className="serif-i block text-[1.2em] leading-[1.15]">Landing package.</span>
            </h2>
            <p className="mt-3 text-[15px] leading-[1.85] text-neutral-600">
              브랜드를 소개하고 문의를 받는 한 페이지 웹사이트.
              <br className="hidden sm:block" /> 이것만으로 바로 시작할 수 있습니다.
            </p>

            <ul className="mt-7 grid gap-x-6 gap-y-4 sm:grid-cols-2">
              {LANDING_INCLUDES.map((item) => (
                <li key={item.title} className="flex gap-3">
                  <span aria-hidden className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-violet-600 text-[10px] font-bold text-white">✓</span>
                  <div>
                    <p className="text-sm font-bold leading-snug text-neutral-900">{item.title}</p>
                    <p className="mt-1 text-[12.5px] leading-relaxed text-neutral-500">{item.note}</p>
                  </div>
                </li>
              ))}
            </ul>

            {/* 가격 — 판매가를 크게, 원래 가격(줄 그음)과 할인율은 위에 작게 */}
            <div className="mt-8 border border-line bg-card p-6 shadow-[0_24px_48px_-32px_rgb(91_42_61/0.4)]">
              {pct != null && (
                <p className="mb-3 flex items-start gap-1.5 text-xs font-semibold leading-snug text-violet-700">
                  <span aria-hidden className="text-orange-400">✦</span>
                  {OPEN_EVENT_LABEL}
                </p>
              )}
              <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-1">
                <div>
                  {pct != null && was != null && (
                    <p className="flex items-baseline gap-2 text-xs font-medium text-neutral-500">
                      <s className="tabular-nums text-neutral-400">
                        <span className="sr-only">할인 전 </span>최소 {won(was)}~
                      </s>
                      <span className="font-bold text-violet-600">{pct}% 할인</span>
                    </p>
                  )}
                  <p className="mt-1 text-[2.25rem] font-extrabold leading-none tracking-tight tabular-nums text-neutral-900">
                    {price.toLocaleString('ko-KR')}
                    <span className="ml-1 text-base font-bold">원~</span>
                  </p>
                </div>
                <p className="text-xs text-neutral-400">VAT 별도</p>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <AboutInquiryButton category={ABOUT_INQUIRY_CATEGORY} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* 앱디자인/개발 — 화면만이 아니라 UX 설계부터 한다는 점을 실제 작업 한 장으로 보여 준다 */
function AppDesign() {
  return (
    <section
      id="service-app"
      aria-labelledby="service-app-title"
      className="scroll-mt-32 overflow-hidden border-t border-line bg-paper-2"
    >
      <div className={`${container} grid items-center gap-10 py-16 md:py-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16`}>
        <div>
          <p className={eyebrow}>APP DESIGN · DEVELOPMENT</p>
          <h2
            id="service-app-title"
            className="mt-4 text-[clamp(1.75rem,3vw,2.5rem)] font-medium leading-tight tracking-[-0.04em]"
          >
            앱디자인/개발
          </h2>
          <p className="mt-5 max-w-md text-[17px] font-semibold leading-relaxed text-neutral-800 md:text-lg">
            단순한 화면 디자인이 아닌,
            <br />
            <span className="text-violet-600">UX 설계 경험이 있는 전문 디자이너</span>가 디자인합니다.
          </p>
          {/* 개발 방식 — 디자인 문장보다 한 단계 낮춰 덧붙인다 */}
          <p className="mt-4 flex max-w-md items-start gap-2.5 text-[15px] leading-relaxed text-neutral-600">
            <span aria-hidden className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-md bg-violet-600 font-mono text-[9px] font-bold text-white">
              {'</>'}
            </span>
            <span>
              크로스플랫폼 앱개발(리액트네이티브)과 웹뷰 방식 혼합으로
              유연하고 효율적으로 개발합니다.
            </span>
          </p>
          <div className="mt-8">
            <AboutInquiryButton category={APP_INQUIRY_CATEGORY} />
          </div>
        </div>

        <figure className="relative mx-auto w-4/5 max-w-[460px] lg:w-full">
          {/* 휴대폰 뒤에 은은한 보라 빛 — 배경과 사진의 경계를 지운다 */}
          <div
            aria-hidden
            className="absolute inset-[6%] rounded-full bg-[radial-gradient(circle,rgb(123_58_82/0.2),transparent_70%)] blur-2xl"
          />
          <Image
            src={appShot}
            alt="여행 앱 NO:PLE 의 홈 화면과 로그인 화면 디자인"
            sizes="(min-width: 1024px) 460px, 80vw"
            className="relative h-auto w-full"
          />
          <figcaption className="relative mt-3 text-center text-[11.5px] text-neutral-500">
            예) NO:PLE — 여행 일정 앱
          </figcaption>
        </figure>
      </div>
    </section>
  )
}

/* 상세페이지 디자인 — 왼쪽 글, 오른쪽 그림 무대(케이스 두 장 + 모션배너, detail-showcase.tsx).

   글 차례: 소개 문장 → 의뢰 버튼 → 다루는 종류 뱃지.
   좁은 화면에서도 버튼이 문장 바로 아래에 와서, 그림 무대까지 내려가지
   않아도 의뢰할 수 있다. */
function DetailDesign() {
  return (
    <section
      id="service-detail"
      aria-labelledby="service-detail-title"
      className="scroll-mt-32 overflow-hidden border-t border-line bg-[#f6eeea]"
    >
      <div className={`${container} grid gap-10 py-16 md:py-24 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-center lg:gap-12`}>
        <div>
          <p className={eyebrow}>DETAIL PAGE</p>
          <h2
            id="service-detail-title"
            className="mt-4 text-[clamp(1.75rem,3vw,2.5rem)] font-medium leading-tight tracking-[-0.04em]"
          >
            상세페이지 디자인
          </h2>
          <p className="mt-5 max-w-md text-[17px] font-semibold leading-relaxed text-neutral-800 md:text-lg">
            제품의 매력을 한눈에 담은 상세페이지부터,
            <br />
            <span className="text-violet-600">다이나믹한 모션배너</span>까지 의뢰할 수 있습니다.
          </p>
          <div className="mt-6 lg:mt-8">
            <AboutInquiryButton category={DETAIL_INQUIRY_CATEGORY} />
          </div>
          <ul className="mt-5 flex flex-wrap gap-2">
            {['상세페이지', '모션배너'].map((t) => (
              <li key={t} className="rounded-full border border-violet-100 bg-white px-3 py-1 text-xs font-semibold text-violet-700">
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="mx-auto w-full max-w-md lg:max-w-none">
          <DetailShowcase />
        </div>
      </div>
    </section>
  )
}

/* 추가 기능 — 기본형 위에 필요한 것만 더하는 구조를 견적표로 보여 준다 */
function AddOns({ prices }: { prices: SitePrices }) {
  return (
    <section id="add-ons" aria-labelledby="add-ons-title" className="scroll-mt-32 bg-paper">
      <div className={`${container} py-16 md:py-24`}>
        <p className={eyebrow}>ADD-ONS</p>
        <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <h2 id="add-ons-title" className="text-[clamp(1.625rem,2.6vw,2.25rem)] font-medium leading-snug tracking-[-0.035em]">
              기본형에, 필요한 기능만 더하세요.
            </h2>
            <p className="mt-3 max-w-2xl text-[15px] leading-[1.85] text-neutral-600">
              랜딩페이지는 기본형에 관리자페이지·회원가입·예약·챗봇·앱처럼 필요한 기능을 고르면 그만큼만
              더해집니다.{' '}
              <b className="font-semibold text-neutral-800">특화된 기능/복잡한 시스템도 개발 가능해요.</b>{' '}
              기업형 홈페이지, 프리미엄 맞춤형 홈페이지는 작업양과 기능 상담에 따라 견적이 정해집니다.
            </p>
          </div>
          {/* 구조를 한 줄로 — 기본 + 추가 = 견적 */}
          <p aria-hidden className="hidden items-center gap-2 text-xs font-semibold text-neutral-500 lg:flex">
            <span className="rounded-full bg-violet-600 px-3 py-1.5 text-white">기본형</span>+
            <span className="rounded-full border border-violet-300 px-3 py-1.5 text-violet-700">추가 기능</span>=
            <span className="rounded-full bg-night px-3 py-1.5 text-white">내 견적</span>
          </p>
        </div>

        {/* 웹사이트 개발은 아래 견적표에서 세 갈래로 나뉜다 */}
        <p className="mt-10 border border-violet-200 bg-violet-50/60 px-4 py-3.5 text-[13px] leading-relaxed text-neutral-600 md:px-5 md:text-sm">
          <b className="font-semibold text-violet-700">{ABOUT_INQUIRY_CATEGORY}</b>은{' '}
          <b className="font-semibold text-neutral-800">{SITE_KINDS.map((k) => k.label).join(' · ')}</b>{' '}
          세 가지로 나뉘고, 고른 유형에 따라 견적이 산정됩니다.
        </p>

        <div className="mt-6">
          <EstimateBuilder prices={prices} />
        </div>
      </div>
    </section>
  )
}
