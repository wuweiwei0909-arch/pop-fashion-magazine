import { useState } from 'react';
import {
  HOTSPOT_PRODUCT_IDS,
  IMAGES,
  PRODUCTS,
  ProductId,
  RouteId,
} from '../data/magazineData';
import { PopImage } from '../components/PopImage';

type HomeFilter = 'all' | 'lookbook' | 'interview' | 'product';

interface HomeViewProps {
  danceOn: boolean;
  bgmPlaying: boolean;
  subscribedEmail: string | null;
  onToggleDance: () => void;
  onToggleBgm: () => void;
  onNavigate: (route: RouteId) => void;
  onOpenProduct: (id: ProductId) => void;
  onOpenNewsletter: () => void;
  onOpenKai: () => void;
}

const HOME_FILTERS: { id: HomeFilter; label: string }[] = [
  { id: 'all', label: '全部焦點' },
  { id: 'lookbook', label: '明星穿搭' },
  { id: 'interview', label: '人物專訪' },
  { id: 'product', label: '單品情報' },
];

export function HomeView({
  danceOn,
  bgmPlaying,
  subscribedEmail,
  onToggleDance,
  onToggleBgm,
  onNavigate,
  onOpenProduct,
  onOpenNewsletter,
  onOpenKai,
}: HomeViewProps) {
  const [filter, setFilter] = useState<HomeFilter>('all');
  const [activeHotspot, setActiveHotspot] = useState<ProductId>('sunglasses');

  const activeProduct = PRODUCTS[activeHotspot];
  const showSection = (id: Exclude<HomeFilter, 'all'>) =>
    filter === 'all' || filter === id;

  return (
    <div className="flex flex-col">
      {/* Category Filter Chips */}
      <nav
        aria-label="雜誌單元分類"
        className="px-page-margin md:px-6 lg:px-8 py-gutter-sm border-b-2 border-comic-ink bg-light-surface-container-low flex items-center gap-gutter-sm overflow-x-auto no-scrollbar"
      >
        {HOME_FILTERS.map((chip) => {
          const active = filter === chip.id;
          return (
            <button
              key={chip.id}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(chip.id)}
              className={`filter-chip pop-shadow-sm shrink-0 inline-flex items-center px-gutter-md py-gutter-xs border-2 border-comic-ink rounded-full font-label text-label-lg whitespace-nowrap ${
                active
                  ? 'bg-comic-ink text-pop-yellow'
                  : 'bg-comic-paper text-comic-ink hover:bg-pop-yellow'
              }`}
            >
              <span>{chip.label}</span>
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => onNavigate('trend')}
          className="filter-chip pop-shadow-sm shrink-0 ml-auto hidden sm:inline-flex items-center gap-1 px-gutter-md py-gutter-xs bg-pop-cyan text-light-on-secondary-container border-2 border-comic-ink rounded-full font-label text-label-sm whitespace-nowrap"
        >
          <span className="material-symbols-outlined !text-[16px]" aria-hidden="true">
            trending_up
          </span>
          <span>Y2K 趨勢專題</span>
        </button>
      </nav>

      {/* Main Content */}
      <main className="flex-1 flex flex-col gap-gutter-xl lg:gap-12 px-page-margin md:px-6 lg:px-8 py-gutter-md lg:py-8">
        {/* SECTION 1: Hero Celebrity Cover + Interactive Lookbook Product Tags */}
        {showSection('lookbook') && (
          <section className="flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="pop-shadow-sm inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs bg-pop-yellow text-comic-ink border-2 border-comic-ink rounded-full font-label text-label-lg whitespace-nowrap">
                <span className="material-symbols-outlined" aria-hidden="true">
                  bolt
                </span>
                <span>本期封面明星</span>
              </span>
              <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums whitespace-nowrap">
                2026.12 // 台北
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md lg:gap-8 items-start">
              {/* Left column on desktop: Interactive Cover Photo Frame */}
              <div className="lg:col-span-6 relative pop-shadow border-2 border-comic-ink rounded-md overflow-hidden bg-pop-cyan">
                <PopImage
                  src={IMAGES.heroCelebLookbook}
                  alt="封面明星 LINDA 林達穿著桃紅漆皮短版夾克、粉紅無框墨鏡與銀色迷你肩背包"
                  fallbackLabel="LINDA 林達 封面造型"
                  fallbackBg="bg-pop-cyan"
                  className={`celeb-alive ${danceOn ? '' : 'celeb-paused'} w-full aspect-[3/4] max-h-[580px] object-cover object-top block`}
                />

                {/* Top-left Comic Tag */}
                <div className="absolute top-3 left-3 bg-comic-ink text-pop-yellow px-gutter-sm py-gutter-xs rounded-sm border-2 border-comic-paper">
                  <span className="font-label text-label-sm whitespace-nowrap">
                    LOOKBOOK // 3 件單品
                  </span>
                </div>

                {/* Top-right Dance & BGM Controls */}
                <div className="absolute top-3 right-3 flex items-center gap-gutter-xs">
                  <button
                    type="button"
                    aria-pressed={bgmPlaying}
                    onClick={onToggleBgm}
                    className={`pop-btn pop-shadow-sm inline-flex items-center gap-1 px-gutter-sm py-gutter-xs rounded-full border-2 border-comic-ink font-label text-label-sm whitespace-nowrap ${
                      bgmPlaying
                        ? 'bg-pop-cyan text-light-on-secondary-container'
                        : 'bg-pop-yellow text-comic-ink'
                    }`}
                  >
                    <span className="material-symbols-outlined !text-[16px]" aria-hidden="true">
                      {bgmPlaying ? 'volume_up' : 'volume_off'}
                    </span>
                    <span>{bgmPlaying ? 'BGM ON' : 'BGM'}</span>
                  </button>
                  <button
                    type="button"
                    aria-pressed={danceOn}
                    onClick={onToggleDance}
                    className={`pop-btn pop-shadow-sm inline-flex items-center gap-1 px-gutter-sm py-gutter-xs rounded-full border-2 border-comic-ink font-label text-label-sm whitespace-nowrap ${
                      danceOn
                        ? 'bg-pop-pink text-light-on-primary'
                        : 'bg-comic-paper text-comic-ink'
                    }`}
                  >
                    <span className="material-symbols-outlined !text-[16px]" aria-hidden="true">
                      music_note
                    </span>
                    <span>{danceOn ? 'DANCE ON' : 'PAUSED'}</span>
                  </button>
                </div>

                {/* Hotspot Pins */}
                {HOTSPOT_PRODUCT_IDS.map((pid) => {
                  const p = PRODUCTS[pid];
                  if (!p.hotspot) return null;
                  const active = activeHotspot === pid;
                  return (
                    <button
                      key={pid}
                      type="button"
                      onClick={() => setActiveHotspot(pid)}
                      aria-label={`查看單品 ${p.hotspot.num}：${p.name}`}
                      aria-pressed={active}
                      style={{ top: p.hotspot.top, left: p.hotspot.left }}
                      className={`hotspot-pin pop-shadow-sm absolute -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full border-2 border-comic-ink font-label text-label-lg flex items-center justify-center ${
                        active
                          ? 'bg-pop-yellow text-comic-ink ring-4 ring-pop-pink scale-110'
                          : 'bg-comic-paper text-comic-ink hover:bg-pop-yellow'
                      }`}
                    >
                      {p.hotspot.num}
                    </button>
                  );
                })}
              </div>

              {/* Right column on desktop: Headline + Active Tagged Product Card + Quick Trend Teaser */}
              <div className="lg:col-span-6 flex flex-col gap-gutter-md lg:gap-6">
                <div className="flex flex-col gap-gutter-xs">
                  <h1 className="font-headline font-black text-headline-lg-mobile lg:text-[40px] lg:leading-[48px] text-comic-ink text-balance">
                    千禧閃耀：LINDA 林達的霓虹街頭宣言
                  </h1>
                  <p className="font-body text-body-md lg:text-[16px] lg:leading-[26px] text-light-on-surface-variant text-pretty max-w-prose">
                    點擊照片上的黃色標註點，立即查看封面明星身上每件 Y2K 單品資訊。
                  </p>
                </div>

                {/* Active Tagged Product Info Card */}
                <article className="pop-shadow bg-light-surface-container-lowest border-2 border-comic-ink rounded-md p-gutter-md flex flex-col gap-gutter-sm">
                  <div className="flex items-center gap-gutter-md">
                    <PopImage
                      src={activeProduct.img}
                      alt={activeProduct.name}
                      fallbackLabel={activeProduct.shortName}
                      fallbackBg={activeProduct.bgTone}
                      className={`w-20 h-20 md:w-24 md:h-24 object-cover rounded border-2 border-comic-ink shrink-0 ${activeProduct.bgTone}`}
                    />
                    <div className="flex-1 min-w-0 flex flex-col gap-gutter-xs">
                      <div className="flex items-center justify-between gap-gutter-xs">
                        <span className="font-label text-label-sm text-light-secondary">
                          {activeProduct.brand}
                        </span>
                        <span className="font-label text-label-lg text-light-primary tabular-nums whitespace-nowrap">
                          {activeProduct.price}
                        </span>
                      </div>
                      <h3 className="font-title font-bold text-title-md text-comic-ink">
                        {activeProduct.name}
                      </h3>
                      <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                        {activeProduct.desc}
                      </p>
                    </div>
                  </div>

                  <footer className="pt-gutter-sm border-t-2 border-comic-ink flex flex-wrap items-center justify-between gap-gutter-sm">
                    <div className="flex items-center gap-gutter-xs">
                      {HOTSPOT_PRODUCT_IDS.map((pid) => {
                        const p = PRODUCTS[pid];
                        if (!p.hotspot) return null;
                        const active = activeHotspot === pid;
                        return (
                          <button
                            key={pid}
                            type="button"
                            onClick={() => setActiveHotspot(pid)}
                            aria-pressed={active}
                            className={`hotspot-pill px-gutter-sm py-gutter-xs rounded-full border-2 border-comic-ink font-label text-label-sm text-comic-ink whitespace-nowrap ${
                              active ? 'bg-pop-yellow' : 'bg-comic-paper hover:bg-pop-yellow/60'
                            }`}
                          >
                            {p.hotspot.pillLabel}
                          </button>
                        );
                      })}
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenProduct(activeProduct.id)}
                      className="pop-btn pop-shadow-sm inline-flex items-center justify-center px-gutter-md py-gutter-xs bg-light-primary text-light-on-primary border-2 border-comic-ink rounded-full font-label text-label-lg hover:bg-pop-pink whitespace-nowrap"
                    >
                      <span>查看單品</span>
                    </button>
                  </footer>
                </article>

                {/* Feature Trend Report Shortcut Card */}
                <button
                  type="button"
                  onClick={() => onNavigate('trend')}
                  className="pop-card-interactive pop-shadow text-left halftone-bg bg-pop-cyan border-2 border-comic-ink rounded-md p-gutter-sm sm:p-gutter-md"
                >
                  <div className="bg-comic-paper border-2 border-comic-ink rounded p-gutter-sm sm:p-gutter-md flex items-center gap-gutter-md">
                    <PopImage
                      src={IMAGES.trendHeroRunway}
                      alt="2026 千禧迴響：三大 Y2K 街頭關鍵字"
                      fallbackLabel="Y2K 趨勢專題"
                      fallbackBg="bg-pop-yellow"
                      className="w-20 h-20 rounded border-2 border-comic-ink object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0 flex flex-col gap-0.5">
                      <span className="font-label text-label-sm text-light-primary">
                        TREND REPORT // 2026 冬季專題
                      </span>
                      <span className="font-title font-bold text-title-md text-comic-ink">
                        2026 千禧迴響：三大 Y2K 街頭關鍵字
                      </span>
                      <span className="font-label text-label-sm text-light-secondary inline-flex items-center gap-1 mt-0.5">
                        閱讀趨勢報告
                        <span className="material-symbols-outlined !text-[15px]" aria-hidden="true">
                          arrow_forward
                        </span>
                      </span>
                    </div>
                  </div>
                </button>
              </div>
            </div>
          </section>
        )}

        {/* SECTION 2: Exclusive Interviews (人物專訪) */}
        {showSection('interview') && (
          <section className="flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between border-b-2 border-comic-ink pb-gutter-xs">
              <h2 className="font-headline font-bold text-headline-md text-comic-ink">
                人物專訪 // INTERVIEWS
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('celebrities')}
                className="font-label text-label-sm text-light-primary hover:underline whitespace-nowrap"
              >
                2 篇特輯 · 查看明星庫
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md items-stretch">
              {/* Interview Card 1 */}
              <article className="lg:col-span-7 pop-shadow bg-light-surface-container-lowest border-2 border-comic-ink rounded-md overflow-hidden flex flex-col">
                <header className="px-gutter-md py-gutter-sm border-b-2 border-comic-ink bg-pop-yellow flex items-center justify-between gap-gutter-sm">
                  <span className="font-label text-label-sm text-comic-ink">
                    COVER STORY // 封面人物對談
                  </span>
                  <span className="font-label text-label-sm text-comic-ink tabular-nums whitespace-nowrap">
                    5 分鐘閱讀
                  </span>
                </header>
                <div className="p-gutter-md flex-1 flex flex-col justify-between gap-gutter-md">
                  <div className="flex items-center gap-gutter-md">
                    <PopImage
                      src={IMAGES.interviewLinda}
                      alt="歌手 LINDA 林達專訪肖像"
                      fallbackLabel="LINDA"
                      fallbackBg="bg-pop-yellow"
                      className={`avatar-alive ${danceOn ? '' : 'celeb-paused'} w-20 h-20 md:w-24 md:h-24 rounded-full object-cover border-2 border-comic-ink shrink-0`}
                    />
                    <div className="flex flex-col gap-gutter-xs">
                      <h3 className="font-title font-bold text-title-md md:text-[18px] text-comic-ink text-balance">
                        LINDA：「穿得越亮，越不怕被看見」
                      </h3>
                      <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                        聊新專輯造型靈感、私藏二手古著店，以及為什麼低腰褲永遠不會退流行。
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-end">
                    <button
                      type="button"
                      onClick={() => onNavigate('interview')}
                      className="pop-btn pop-shadow-sm inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-xs bg-pop-cyan text-light-on-secondary-container border-2 border-comic-ink rounded-full font-label text-label-lg hover:bg-pop-yellow whitespace-nowrap"
                    >
                      <span>閱讀專訪</span>
                      <span className="material-symbols-outlined !text-[18px]" aria-hidden="true">
                        arrow_forward
                      </span>
                    </button>
                  </div>
                </div>
              </article>

              {/* Interview Card 2 */}
              <button
                type="button"
                onClick={onOpenKai}
                className="lg:col-span-5 pop-card-interactive pop-shadow text-left bg-light-surface-container-lowest border-2 border-comic-ink rounded-md p-gutter-md flex items-center gap-gutter-md hover:bg-pop-yellow/30"
              >
                <PopImage
                  src={IMAGES.interviewKai}
                  alt="DJ 與設計師 KAI 陳凱肖像"
                  fallbackLabel="KAI"
                  fallbackBg="bg-pop-pink"
                  className={`avatar-alive ${danceOn ? '' : 'celeb-paused'} w-20 h-20 md:w-24 md:h-24 rounded-md object-cover border-2 border-comic-ink shrink-0`}
                />
                <div className="flex-1 flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-light-primary">
                    DESIGNER TALK
                  </span>
                  <h3 className="font-title font-bold text-title-md md:text-[18px] text-comic-ink text-balance">
                    KAI 陳凱：從派對到伸展台
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    解構金屬光澤網布與電子音樂的跨界實驗。
                  </p>
                </div>
              </button>
            </div>
          </section>
        )}

        {/* SECTION 3: Trending Products & Celeb Picks (單品情報) */}
        {showSection('product') && (
          <section className="flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between border-b-2 border-comic-ink pb-gutter-xs">
              <h2 className="font-headline font-bold text-headline-md text-comic-ink">
                編輯嚴選單品 // DROPS
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('catalog')}
                className="font-label text-label-sm text-light-secondary hover:underline whitespace-nowrap"
              >
                本週新品 · 查看全部 6 件
              </button>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
              {(['jacket', 'bag', 'sunglasses', 'headphones'] as ProductId[]).map(
                (pid, index) => {
                  const item = PRODUCTS[pid];
                  // Keep 2 items visible on mobile to match Stitch home screen, 4 on desktop spread
                  const mobileVisibility = index >= 2 ? 'hidden lg:flex' : 'flex';
                  return (
                    <article
                      key={pid}
                      className={`pop-shadow h-full bg-light-surface-container-lowest border-2 border-comic-ink rounded-md overflow-hidden flex-col ${mobileVisibility}`}
                    >
                      <div
                        className={`relative border-b-2 border-comic-ink ${item.bgTone} cursor-pointer overflow-hidden`}
                        onClick={() => onOpenProduct(pid)}
                      >
                        <PopImage
                          src={item.img}
                          alt={item.name}
                          fallbackLabel={item.shortName}
                          fallbackBg={item.bgTone}
                          className="w-full aspect-square object-cover block hover:scale-105 transition-transform duration-200"
                        />
                        {item.badge && (
                          <span
                            className={`absolute top-2 left-2 border-2 px-gutter-xs rounded-sm font-label text-label-sm ${
                              item.badgeTone === 'pink'
                                ? 'bg-pop-pink text-light-on-primary border-comic-ink'
                                : item.badgeTone === 'ink'
                                  ? 'bg-comic-ink text-pop-yellow border-comic-paper'
                                  : 'bg-pop-yellow text-comic-ink border-comic-ink'
                            }`}
                          >
                            {item.badge}
                          </span>
                        )}
                      </div>
                      <div className="p-gutter-sm flex-1 flex flex-col justify-between gap-gutter-xs">
                        <div>
                          <span className="font-label text-label-sm text-light-secondary">
                            {item.brand}
                          </span>
                          <h3 className="font-title font-bold text-title-md text-comic-ink">
                            {item.shortName}
                          </h3>
                        </div>
                        <div className="flex items-center justify-between pt-gutter-xs">
                          <span className="font-label text-label-lg text-light-primary tabular-nums">
                            {item.price}
                          </span>
                          <button
                            type="button"
                            onClick={() => onOpenProduct(pid)}
                            aria-label={`查看${item.name}`}
                            className="pop-btn pop-shadow-sm w-9 h-9 rounded-full border-2 border-comic-ink bg-pop-yellow flex items-center justify-center hover:bg-pop-pink hover:text-light-on-primary"
                          >
                            <span className="material-symbols-outlined">add</span>
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                },
              )}
            </div>
          </section>
        )}

        {/* Comic Halftone Newsletter / Issue Banner */}
        <section className="pop-shadow halftone-bg bg-pop-yellow border-2 border-comic-ink rounded-md p-gutter-md">
          <div className="bg-comic-paper border-2 border-comic-ink rounded p-gutter-md md:p-gutter-lg flex flex-col md:flex-row md:items-center md:justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs max-w-xl">
              <span className="font-label text-label-sm text-light-primary">
                WEEKLY ZINE // 週報訂閱
              </span>
              <h3 className="font-headline font-bold text-headline-md text-comic-ink">
                不錯過任何一場千禧派對
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {subscribedEmail
                  ? `已訂閱 POP! 2K 週報（${subscribedEmail}），每週五準時送達。`
                  : '每週五寄送最新明星私服解析與獨立設計師限量單品情報。'}
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenNewsletter}
              className={`pop-btn pop-shadow-sm self-start md:self-center shrink-0 inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm border-2 border-comic-ink rounded-full font-label text-label-lg whitespace-nowrap ${
                subscribedEmail
                  ? 'bg-pop-cyan text-light-on-secondary-container'
                  : 'bg-pop-pink text-light-on-primary'
              }`}
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                {subscribedEmail ? 'check_circle' : 'mail'}
              </span>
              <span>{subscribedEmail ? '已訂閱週報' : '訂閱 POP! 2K 週報'}</span>
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
