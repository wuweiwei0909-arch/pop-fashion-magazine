import { useState } from 'react';
import {
  CELEBRITY_LOOKS,
  CelebVibe,
  PRODUCTS,
  ProductId,
  RouteId,
} from '../data/magazineData';
import { PopImage } from '../components/PopImage';

type VibeFilter = 'all' | CelebVibe;

interface CelebritiesViewProps {
  danceOn: boolean;
  onOpenProduct: (id: ProductId) => void;
  onNavigate: (route: RouteId) => void;
}

const VIBE_CHIPS: { id: VibeFilter; label: string }[] = [
  { id: 'all', label: '全部造型' },
  { id: 'stage', label: '舞台打歌' },
  { id: 'street', label: '街拍私服' },
  { id: 'party', label: '派對紅毯' },
];

export function CelebritiesView({
  danceOn,
  onOpenProduct,
  onNavigate,
}: CelebritiesViewProps) {
  const [vibe, setVibe] = useState<VibeFilter>('all');

  const visibleLooks = CELEBRITY_LOOKS.filter(
    (look) => vibe === 'all' || look.vibe === vibe,
  );

  return (
    <div className="flex flex-col">
      {/* Occasion Filter Chips */}
      <nav
        aria-label="場合造型篩選"
        className="px-page-margin md:px-6 lg:px-8 py-gutter-sm border-b-2 border-comic-ink bg-light-surface-container-low flex items-center gap-gutter-sm overflow-x-auto no-scrollbar"
      >
        {VIBE_CHIPS.map((chip) => {
          const active = vibe === chip.id;
          return (
            <button
              key={chip.id}
              type="button"
              aria-pressed={active}
              onClick={() => setVibe(chip.id)}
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
      </nav>

      {/* Main Content */}
      <main className="flex-1 flex flex-col gap-gutter-lg px-page-margin md:px-6 lg:px-8 py-gutter-md lg:py-8">
        <section className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-sm text-light-primary">
            CELEB ARCHIVE // 明星造型資料庫
          </span>
          <h1 className="font-headline font-black text-headline-lg-mobile lg:text-headline-lg text-comic-ink text-balance">
            明星穿搭檔案庫
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty max-w-2xl">
            完整收錄亞洲潮流偶像的 Y2K 造型解析，點擊單品標籤即可檢視同款資訊。
          </p>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
          {visibleLooks.map((look) => (
            <article
              key={look.id}
              className="pop-shadow bg-light-surface-container-lowest border-2 border-comic-ink rounded-md overflow-hidden flex flex-col"
            >
              <header
                className={`px-gutter-md py-gutter-sm border-b-2 border-comic-ink flex items-center justify-between gap-gutter-sm ${look.headerBg} ${look.headerText}`}
              >
                <span className="font-label text-label-sm">{look.name}</span>
                <span className="font-label text-label-sm whitespace-nowrap">
                  {look.vibeLabel}
                </span>
              </header>

              <div className="overflow-hidden border-b-2 border-comic-ink bg-light-surface-container">
                <PopImage
                  src={look.img}
                  alt={look.alt}
                  fallbackLabel={look.title}
                  fallbackBg={look.headerBg}
                  className={`celeb-alive ${danceOn ? '' : 'celeb-paused'} w-full aspect-[4/3] object-cover object-top block`}
                />
              </div>

              <div className="p-gutter-md flex-1 flex flex-col justify-between gap-gutter-sm">
                <div className="flex flex-col gap-1">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-title font-bold text-title-md text-comic-ink">
                      {look.title}
                    </h2>
                    <span className="font-label text-label-sm text-light-on-surface-variant whitespace-nowrap">
                      {look.location}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-gutter-sm pt-1">
                  <div className="flex flex-wrap gap-gutter-xs">
                    {look.productIds.map((pid, idx) => {
                      const product = PRODUCTS[pid];
                      return (
                        <button
                          key={pid}
                          type="button"
                          onClick={() => onOpenProduct(pid)}
                          className={`pop-btn px-gutter-sm py-gutter-xs rounded-full border-2 border-comic-ink font-label text-label-sm text-comic-ink whitespace-nowrap ${
                            idx === 0
                              ? 'bg-pop-yellow hover:bg-pop-pink hover:text-light-on-primary'
                              : 'bg-comic-paper hover:bg-pop-yellow'
                          }`}
                        >
                          {product.shortName}
                        </button>
                      );
                    })}
                  </div>

                  {look.interviewRoute && (
                    <button
                      type="button"
                      onClick={() => onNavigate(look.interviewRoute!)}
                      className="font-label text-label-sm text-light-primary inline-flex items-center gap-0.5 hover:underline whitespace-nowrap"
                    >
                      <span>看專訪</span>
                      <span className="material-symbols-outlined !text-[15px]" aria-hidden="true">
                        arrow_forward
                      </span>
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}
