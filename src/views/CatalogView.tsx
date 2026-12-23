import { useState } from 'react';
import {
  BRANDS,
  BrandName,
  PRODUCT_LIST,
  ProductCategory,
  ProductId,
} from '../data/magazineData';
import { PopImage } from '../components/PopImage';

type CategoryFilter = 'all' | ProductCategory;

interface CatalogViewProps {
  danceOn: boolean;
  savedProducts: ProductId[];
  onOpenProduct: (id: ProductId) => void;
}

const CAT_CHIPS: { id: CategoryFilter; label: string }[] = [
  { id: 'all', label: '全部單品' },
  { id: 'apparel', label: '外套服飾' },
  { id: 'bags', label: '包款配件' },
  { id: 'eyewear', label: '墨鏡鞋履' },
];

export function CatalogView({
  danceOn,
  savedProducts,
  onOpenProduct,
}: CatalogViewProps) {
  const [activeCat, setActiveCat] = useState<CategoryFilter>('all');
  const [activeBrand, setActiveBrand] = useState<BrandName | null>(null);

  const visibleItems = PRODUCT_LIST.filter((item) => {
    const matchCat = activeCat === 'all' || item.category === activeCat;
    const matchBrand = !activeBrand || item.brand === activeBrand;
    return matchCat && matchBrand;
  });

  const selectedBrandInfo = BRANDS.find((b) => b.name === activeBrand);

  return (
    <div className="flex flex-col">
      {/* Category Filter Chips */}
      <nav
        aria-label="單品分類篩選"
        className="px-page-margin md:px-6 lg:px-8 py-gutter-sm border-b-2 border-comic-ink bg-light-surface-container-low flex items-center gap-gutter-sm overflow-x-auto no-scrollbar"
      >
        {CAT_CHIPS.map((chip) => {
          const active = activeCat === chip.id;
          return (
            <button
              key={chip.id}
              type="button"
              aria-pressed={active}
              onClick={() => setActiveCat(chip.id)}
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
      <main className="flex-1 flex flex-col gap-gutter-xl px-page-margin md:px-6 lg:px-8 py-gutter-md lg:py-8">
        {/* Page Heading */}
        <section className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-sm text-light-primary">
            CATALOG // 2026 冬季嚴選
          </span>
          <h1 className="font-headline font-black text-headline-lg-mobile lg:text-headline-lg text-comic-ink text-balance">
            時尚單品與品牌目錄
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty max-w-2xl">
            收錄本期明星穿搭同款與 Y2K 獨立品牌限量單品，點擊「+」立即查看詳細規格與試穿資訊。
          </p>
        </section>

        {/* Brand Directory Strip */}
        <section className="flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between border-b-2 border-comic-ink pb-gutter-xs">
            <h2 className="font-headline font-bold text-headline-md text-comic-ink">
              精選品牌 // BRANDS
            </h2>
            <button
              type="button"
              onClick={() => setActiveBrand(null)}
              className="font-label text-label-sm text-light-secondary hover:underline whitespace-nowrap"
            >
              顯示全部
            </button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-sm">
            {BRANDS.map((brand) => {
              const selected = activeBrand === brand.name;
              return (
                <button
                  key={brand.name}
                  type="button"
                  aria-pressed={selected}
                  onClick={() =>
                    setActiveBrand((prev) => (prev === brand.name ? null : brand.name))
                  }
                  className={`pop-card-interactive pop-shadow-sm text-left border-2 border-comic-ink rounded p-gutter-sm flex flex-col gap-0.5 ${
                    selected
                      ? 'bg-pop-yellow text-comic-ink'
                      : 'bg-light-surface-container-lowest text-comic-ink hover:bg-pop-yellow'
                  }`}
                >
                  <span className="font-label text-label-lg text-comic-ink">
                    {brand.name}
                  </span>
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    {brand.subtitle}
                  </span>
                </button>
              );
            })}
          </div>

          {selectedBrandInfo && (
            <div className="bg-pop-yellow/35 border-2 border-comic-ink rounded-md px-gutter-md py-gutter-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <p className="font-body text-body-md text-comic-ink">
                <strong className="font-label mr-2">{selectedBrandInfo.name}</strong>
                {selectedBrandInfo.description}
              </p>
              <span className="font-label text-label-sm text-light-primary whitespace-nowrap">
                據點：{selectedBrandInfo.origin}
              </span>
            </div>
          )}
        </section>

        {/* Product Grid */}
        <section className="flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between border-b-2 border-comic-ink pb-gutter-xs">
            <h2 className="font-headline font-bold text-headline-md text-comic-ink">
              單品總覽 // ITEMS
            </h2>
            <span className="font-label text-label-sm text-light-primary tabular-nums whitespace-nowrap">
              共 {visibleItems.length} 件
            </span>
          </div>

          {visibleItems.length === 0 ? (
            <div className="pop-shadow bg-comic-paper border-2 border-dashed border-comic-ink rounded-md p-gutter-xl text-center flex flex-col items-center gap-gutter-sm">
              <p className="font-title font-bold text-title-md text-comic-ink">
                此篩選條件下目前沒有單品
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCat('all');
                  setActiveBrand(null);
                }}
                className="pop-btn pop-shadow-sm px-gutter-md py-gutter-xs bg-pop-yellow border-2 border-comic-ink rounded-full font-label text-label-sm"
              >
                重設所有篩選
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-gutter-md items-stretch">
              {visibleItems.map((item) => {
                const isSaved = savedProducts.includes(item.id);
                return (
                  <article
                    key={item.id}
                    className="pop-shadow h-full bg-light-surface-container-lowest border-2 border-comic-ink rounded-md overflow-hidden flex flex-col"
                  >
                    <div
                      onClick={() => onOpenProduct(item.id)}
                      className={`relative overflow-hidden border-b-2 border-comic-ink cursor-pointer ${item.bgTone}`}
                    >
                      <PopImage
                        src={item.img}
                        alt={item.name}
                        fallbackLabel={item.shortName}
                        fallbackBg={item.bgTone}
                        className={`celeb-alive ${danceOn ? '' : 'celeb-paused'} w-full aspect-square object-cover block`}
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
                      {isSaved && (
                        <span
                          aria-label="已收藏"
                          className="absolute top-2 right-2 w-7 h-7 rounded-full bg-pop-yellow border-2 border-comic-ink flex items-center justify-center"
                        >
                          <span className="material-symbols-outlined material-symbols-filled !text-[15px] text-pop-pink">
                            favorite
                          </span>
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
                          onClick={() => onOpenProduct(item.id)}
                          aria-label={`查看${item.name}`}
                          className="pop-btn pop-shadow-sm w-9 h-9 rounded-full border-2 border-comic-ink bg-pop-yellow flex items-center justify-center hover:bg-pop-pink hover:text-light-on-primary"
                        >
                          <span className="material-symbols-outlined">add</span>
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
