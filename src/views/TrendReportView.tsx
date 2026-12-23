import {
  IMAGES,
  PRODUCTS,
  ProductId,
  TREND_CHAPTERS,
  TREND_METRICS,
} from '../data/magazineData';
import { PopImage } from '../components/PopImage';

interface TrendReportViewProps {
  danceOn: boolean;
  onOpenProduct: (id: ProductId) => void;
}

const RECOMMENDED_IDS: ProductId[] = ['jacket', 'bag'];

export function TrendReportView({ danceOn, onOpenProduct }: TrendReportViewProps) {
  return (
    <main className="flex-1 flex flex-col gap-gutter-xl px-page-margin md:px-6 lg:px-8 py-gutter-md lg:py-8">
      {/* Feature Hero */}
      <article className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md lg:gap-8 items-start">
        <div className="lg:col-span-6 flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between gap-gutter-sm">
            <span className="pop-shadow-sm inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs bg-pop-yellow text-comic-ink border-2 border-comic-ink rounded-full font-label text-label-lg whitespace-nowrap">
              <span className="material-symbols-outlined" aria-hidden="true">
                trending_up
              </span>
              <span>2026 冬季趨勢</span>
            </span>
            <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums whitespace-nowrap">
              6 分鐘閱讀 • 2026.12
            </span>
          </div>

          <h1 className="font-headline font-black text-headline-lg-mobile lg:text-[36px] lg:leading-[46px] text-comic-ink text-balance">
            2026 千禧迴響：三大 Y2K 街頭關鍵字
          </h1>

          <p className="font-label text-label-sm text-light-on-surface-variant">
            趨勢觀察 / POP! 2K 時尚研究室 • 台北 / 首爾 / 東京
          </p>

          <p className="font-body text-body-md lg:text-[16px] lg:leading-[28px] text-comic-ink text-pretty max-w-prose">
            當極簡主義逐漸退居二線，2026 年冬季的亞洲街頭正迎來一場高飽和度的普普風反撲。從台北東區到首爾聖水洞，千禧世代的未來感銀色材質與高調糖果漆皮，正在重新定義日常穿搭的視覺張力。
          </p>
        </div>

        <figure className="lg:col-span-6 pop-shadow border-2 border-comic-ink rounded-md overflow-hidden bg-pop-cyan">
          <div className="overflow-hidden border-b-2 border-comic-ink">
            <PopImage
              src={IMAGES.trendHeroRunway}
              alt="兩位身穿銀色金屬褲與桃紅漆皮夾克的模特兒走在台北街頭"
              fallbackLabel="台北東區街拍"
              fallbackBg="bg-pop-cyan"
              className={`celeb-alive ${danceOn ? '' : 'celeb-paused'} w-full aspect-[4/3] object-cover block`}
            />
          </div>
          <figcaption className="px-gutter-md py-gutter-sm bg-pop-yellow flex items-center justify-between gap-gutter-sm">
            <span className="font-label text-label-sm text-comic-ink">
              STREET SNAP // 台北東區街拍
            </span>
            <span className="font-label text-label-sm text-comic-ink tabular-nums">
              ISSUE // 04
            </span>
          </figcaption>
        </figure>
      </article>

      {/* Trend Radar / Popularity Metrics */}
      <section className="pop-shadow halftone-bg bg-pop-yellow border-2 border-comic-ink rounded-md p-gutter-md">
        <div className="bg-comic-paper border-2 border-comic-ink rounded p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between border-b-2 border-comic-ink pb-gutter-xs">
            <span className="font-label text-label-sm text-light-primary">
              TREND RADAR // 街頭熱度指數
            </span>
            <span className="font-label text-label-sm text-comic-ink tabular-nums">
              12 月統計
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
            {TREND_METRICS.map((metric) => (
              <div key={metric.label} className="flex flex-col gap-gutter-xs">
                <div className="flex items-center justify-between">
                  <span className="font-label text-label-lg text-comic-ink">
                    {metric.label}
                  </span>
                  <span
                    className={`font-label text-label-sm tabular-nums ${metric.textColor}`}
                  >
                    {metric.percent}%
                  </span>
                </div>
                <div className="w-full h-3.5 bg-light-surface-container border-2 border-comic-ink rounded-full overflow-hidden">
                  <div className={`h-full ${metric.barBg} ${metric.widthClass}`} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3 Key Trend Breakdowns */}
      <section className="flex flex-col gap-gutter-lg">
        <div className="flex items-center justify-between border-b-2 border-comic-ink pb-gutter-xs">
          <h2 className="font-headline font-bold text-headline-md text-comic-ink">
            關鍵字解析 // 3 TRENDS
          </h2>
          <span className="font-label text-label-sm text-light-secondary whitespace-nowrap">
            必收重點
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-md items-stretch">
          {TREND_CHAPTERS.map((chapter) => (
            <article
              key={chapter.kicker}
              className="pop-shadow bg-light-surface-container-lowest border-2 border-comic-ink rounded-md overflow-hidden flex flex-col"
            >
              <header
                className={`px-gutter-md py-gutter-sm border-b-2 border-comic-ink flex items-center justify-between gap-gutter-sm ${chapter.headerBg} ${chapter.headerText}`}
              >
                <span className="font-label text-label-sm">{chapter.kicker}</span>
                <span className="font-label text-label-sm whitespace-nowrap">
                  {chapter.label}
                </span>
              </header>
              <div className="p-gutter-md flex flex-col gap-gutter-sm">
                <h3 className="font-title font-bold text-title-md text-comic-ink">
                  {chapter.title}
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {chapter.body}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Detail Visual Break + Recommended Items */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md items-stretch">
          <figure className="lg:col-span-7 pop-shadow border-2 border-comic-ink rounded-md overflow-hidden bg-comic-paper flex flex-col">
            <div className="overflow-hidden border-b-2 border-comic-ink flex-1">
              <PopImage
                src={IMAGES.trendMetallicDetail}
                alt="液態銀金屬鏈條與桃紅漆皮材質細節特寫"
                fallbackLabel="漆皮 × 鍍鉻金屬"
                fallbackBg="bg-pop-pink"
                className={`celeb-alive ${danceOn ? '' : 'celeb-paused'} w-full aspect-video h-full object-cover block`}
              />
            </div>
            <figcaption className="px-gutter-md py-gutter-sm bg-comic-paper flex items-center justify-between gap-gutter-sm">
              <span className="font-label text-label-sm text-comic-ink">
                MATERIAL // 漆皮 × 鍍鉻金屬
              </span>
              <span className="font-label text-label-sm text-light-primary">DETAIL</span>
            </figcaption>
          </figure>

          <div className="lg:col-span-5 flex flex-col gap-gutter-sm justify-center">
            {RECOMMENDED_IDS.map((pid) => {
              const item = PRODUCTS[pid];
              return (
                <article
                  key={pid}
                  className="pop-shadow bg-light-surface-container-lowest border-2 border-comic-ink rounded-md p-gutter-sm flex items-center gap-gutter-md"
                >
                  <PopImage
                    src={item.img}
                    alt={item.name}
                    fallbackLabel={item.shortName}
                    fallbackBg={item.bgTone}
                    className={`w-16 h-16 md:w-20 md:h-20 rounded border-2 border-comic-ink object-cover shrink-0 ${item.bgTone}`}
                  />
                  <div className="flex-1 min-w-0">
                    <span className="font-label text-label-sm text-light-secondary block">
                      {item.brand}
                    </span>
                    <h3 className="font-title font-bold text-title-md text-comic-ink truncate">
                      {item.name}
                    </h3>
                    <span className="font-label text-label-lg text-light-primary tabular-nums">
                      {item.price}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenProduct(pid)}
                    className="pop-btn pop-shadow-sm shrink-0 px-gutter-md py-gutter-xs bg-pop-cyan text-light-on-secondary-container border-2 border-comic-ink rounded-full font-label text-label-lg whitespace-nowrap"
                  >
                    查看
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
