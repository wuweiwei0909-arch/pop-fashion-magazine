import {
  IMAGES,
  INTERVIEW_LINDA_QA,
  PRODUCTS,
  ProductId,
} from '../data/magazineData';
import { PopImage } from '../components/PopImage';

interface InterviewViewProps {
  danceOn: boolean;
  onOpenProduct: (id: ProductId) => void;
}

const LOOKBOOK_IDS: ProductId[] = ['sunglasses', 'jacket', 'bag'];

export function InterviewView({ danceOn, onOpenProduct }: InterviewViewProps) {
  return (
    <main className="flex-1 flex flex-col gap-gutter-xl px-page-margin md:px-6 lg:px-8 py-gutter-md lg:py-8">
      {/* Article Title & Hero Portrait */}
      <article className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md lg:gap-8 items-start">
        <div className="lg:col-span-6 flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between gap-gutter-sm">
            <span className="pop-shadow-sm inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs bg-pop-yellow text-comic-ink border-2 border-comic-ink rounded-full font-label text-label-lg whitespace-nowrap">
              <span className="material-symbols-outlined" aria-hidden="true">
                mic
              </span>
              <span>封面人物對談</span>
            </span>
            <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums whitespace-nowrap">
              5 分鐘閱讀 • 2026.12
            </span>
          </div>

          <h1 className="font-headline font-black text-headline-lg-mobile lg:text-[36px] lg:leading-[46px] text-comic-ink text-balance">
            LINDA 林達：「穿得越亮，越不怕被看見」
          </h1>

          <p className="font-label text-label-sm text-light-on-surface-variant">
            採訪撰文 / POP! 2K 編輯部 • 攝影 / STUDIO NEON
          </p>

          <p className="font-body text-body-md lg:text-[16px] lg:leading-[28px] text-comic-ink text-pretty max-w-prose">
            走進台北東區的攝影棚時，LINDA 正隨著耳機裡的千禧電子節拍輕輕點頭。身上那件高飽和桃紅漆皮短夾克在閃光燈下反射出近乎漫畫般的銳利線條——這正是她最新迷你專輯《NEON BOOM》想傳遞的能量：不躲在安全牌裡，用色彩先聲奪人。
          </p>
        </div>

        <figure className="lg:col-span-6 pop-shadow border-2 border-comic-ink rounded-md overflow-hidden bg-pop-yellow">
          <div className="overflow-hidden border-b-2 border-comic-ink">
            <PopImage
              src={IMAGES.interviewLinda}
              alt="LINDA 林達戴著 Y2K 髮夾與亮眼眼線的普普風專訪肖像"
              fallbackLabel="LINDA 封面專訪"
              fallbackBg="bg-pop-yellow"
              className={`celeb-alive ${danceOn ? '' : 'celeb-paused'} w-full aspect-square max-h-[500px] object-cover object-top block`}
            />
          </div>
          <figcaption className="px-gutter-md py-gutter-sm bg-pop-yellow flex items-center justify-between gap-gutter-sm">
            <span className="font-label text-label-sm text-comic-ink">
              LINDA // 2026 冬季封面專訪
            </span>
            <span className="font-label text-label-sm text-comic-ink whitespace-nowrap">
              台北攝影棚
            </span>
          </figcaption>
        </figure>
      </article>

      {/* Interview Q&A Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
        <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
          {/* Q1 */}
          <div className="flex flex-col gap-gutter-sm">
            <h2 className="font-title font-bold text-title-md lg:text-[19px] text-light-primary">
              {INTERVIEW_LINDA_QA[0].question}
            </h2>
            <p className="font-body text-body-md lg:text-[16px] lg:leading-[28px] text-light-on-surface text-pretty max-w-prose">
              {INTERVIEW_LINDA_QA[0].answer}
            </p>
          </div>

          {/* Pop Art Comic Pull Quote */}
          <aside className="pop-shadow halftone-bg bg-pop-pink border-2 border-comic-ink rounded-md p-gutter-md">
            <div className="bg-comic-paper border-2 border-comic-ink rounded p-gutter-md flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-light-primary">
                POP QUOTE // 明星金句
              </span>
              <blockquote className="font-headline font-bold text-headline-md text-comic-ink text-balance">
                「時尚不是為了討好誰，而是每天早上對鏡子裡的自己喊一聲 BOOM！」
              </blockquote>
            </div>
          </aside>

          {/* Q2 */}
          <div className="flex flex-col gap-gutter-sm">
            <h2 className="font-title font-bold text-title-md lg:text-[19px] text-light-primary">
              {INTERVIEW_LINDA_QA[1].question}
            </h2>
            <p className="font-body text-body-md lg:text-[16px] lg:leading-[28px] text-light-on-surface text-pretty max-w-prose">
              {INTERVIEW_LINDA_QA[1].answer}
            </p>
          </div>

          {/* Q3 */}
          <div className="flex flex-col gap-gutter-sm">
            <h2 className="font-title font-bold text-title-md lg:text-[19px] text-light-primary">
              {INTERVIEW_LINDA_QA[2].question}
            </h2>
            <p className="font-body text-body-md lg:text-[16px] lg:leading-[28px] text-light-on-surface text-pretty max-w-prose">
              {INTERVIEW_LINDA_QA[2].answer}
            </p>
          </div>
        </div>

        {/* Mid-article Backstage Photo */}
        <div className="lg:col-span-5 flex flex-col gap-gutter-md lg:sticky lg:top-24">
          <figure className="pop-shadow border-2 border-comic-ink rounded-md overflow-hidden bg-pop-cyan">
            <div className="overflow-hidden border-b-2 border-comic-ink">
              <PopImage
                src={IMAGES.interviewLindaBackstage}
                alt="LINDA 在後台霓虹鏡前手持底片相機的幕後花絮照"
                fallbackLabel="幕後底片花絮"
                fallbackBg="bg-pop-cyan"
                className={`celeb-alive ${danceOn ? '' : 'celeb-paused'} w-full aspect-[4/3] object-cover block`}
              />
            </div>
            <figcaption className="px-gutter-md py-gutter-sm bg-comic-paper flex items-center justify-between gap-gutter-sm">
              <span className="font-label text-label-sm text-comic-ink">
                BACKSTAGE // 幕後底片花絮
              </span>
              <span className="font-label text-label-sm text-light-secondary tabular-nums">
                02 / 02
              </span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Shop the Interview Look */}
      <section className="flex flex-col gap-gutter-md pt-gutter-md border-t-2 border-comic-ink">
        <div className="flex items-center justify-between">
          <h2 className="font-headline font-bold text-headline-md text-comic-ink">
            專訪同款單品 // LOOKBOOK
          </h2>
          <span className="font-label text-label-sm text-light-primary whitespace-nowrap tabular-nums">
            3 件單品
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-sm md:gap-gutter-md">
          {LOOKBOOK_IDS.map((pid) => {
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
                  className={`w-16 h-16 rounded border-2 border-comic-ink object-cover shrink-0 ${item.bgTone}`}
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
      </section>
    </main>
  );
}
