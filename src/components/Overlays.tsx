import { FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import {
  INTERVIEW_KAI_INFO,
  IMAGES,
  PRODUCTS,
  ProductId,
  RouteId,
  SEARCH_INDEX,
} from '../data/magazineData';
import { PopImage } from './PopImage';

interface SearchOverlayProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (route: RouteId) => void;
  onOpenProduct: (id: ProductId) => void;
}

export function SearchOverlay({
  open,
  onClose,
  onNavigate,
  onOpenProduct,
}: SearchOverlayProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    const t = window.setTimeout(() => inputRef.current?.focus(), 40);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SEARCH_INDEX.slice(0, 6);
    return SEARCH_INDEX.filter(
      (entry) =>
        entry.title.toLowerCase().includes(q) ||
        entry.subtitle.toLowerCase().includes(q) ||
        entry.keywords.toLowerCase().includes(q),
    );
  }, [query]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="搜尋雜誌內容"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-light-scrim/60 flex items-start justify-center p-gutter-md pt-14 animate-fade-in"
    >
      <div className="pop-shadow-lg w-full max-w-lg bg-comic-paper border-2 border-comic-ink rounded-lg p-gutter-md flex flex-col gap-gutter-md max-h-[80vh] animate-sheet-in">
        <div className="flex items-center justify-between gap-gutter-sm">
          <span className="font-label text-label-sm text-light-primary">
            SEARCH // 搜尋雜誌內容
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="關閉搜尋"
            className="pop-btn pop-shadow-sm w-10 h-10 rounded-full bg-pop-yellow border-2 border-comic-ink flex items-center justify-center"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <div className="flex items-center gap-2 border-2 border-comic-ink rounded-md bg-white px-gutter-sm py-2 pop-shadow-sm">
          <span className="material-symbols-outlined text-light-on-surface-variant">
            search
          </span>
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜尋 LINDA、Y2K、墨鏡、NEON TOKYO..."
            className="w-full bg-transparent font-body text-body-md text-comic-ink placeholder:text-light-on-surface-variant/70 focus:outline-none"
          />
        </div>

        <div className="flex flex-col gap-gutter-sm overflow-y-auto pr-1">
          {results.length === 0 ? (
            <div className="text-center py-8 border-2 border-dashed border-comic-ink/30 rounded-md">
              <p className="font-title text-title-md text-comic-ink">找不到相符結果</p>
              <p className="font-body text-body-md text-light-on-surface-variant mt-1">
                試試關鍵字：LINDA、墨鏡、漆皮、法棍包、MINJI
              </p>
            </div>
          ) : (
            results.map((entry) => (
              <button
                key={entry.id}
                type="button"
                onClick={() => {
                  onClose();
                  if (entry.productId) {
                    onOpenProduct(entry.productId);
                  } else if (entry.route) {
                    onNavigate(entry.route);
                  }
                }}
                className="pop-card-interactive pop-shadow-sm text-left bg-white border-2 border-comic-ink rounded-md p-gutter-sm flex items-center justify-between gap-gutter-sm hover:bg-pop-yellow"
              >
                <div className="min-w-0">
                  <div className="font-label text-label-sm text-light-secondary">
                    {entry.typeLabel}
                  </div>
                  <div className="font-title text-title-md text-comic-ink truncate">
                    {entry.title}
                  </div>
                  <div className="font-body text-[13px] text-light-on-surface-variant truncate">
                    {entry.subtitle}
                  </div>
                </div>
                <span className="material-symbols-outlined shrink-0">arrow_forward</span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

interface MenuDrawerProps {
  open: boolean;
  route: RouteId;
  bookmarks: string[];
  savedProducts: ProductId[];
  onClose: () => void;
  onNavigate: (route: RouteId) => void;
  onOpenProduct: (id: ProductId) => void;
  onOpenNewsletter: () => void;
}

const MENU_ITEMS: { id: RouteId; title: string; subtitle: string; bg: string }[] = [
  { id: 'home', title: '雜誌首頁', subtitle: '本期封面與互動 Lookbook', bg: 'bg-pop-yellow' },
  { id: 'celebrities', title: '明星穿搭檔案庫', subtitle: 'LINDA / MINJI / KAI / YUNA', bg: 'bg-pop-cyan' },
  { id: 'interview', title: '封面人物專訪：LINDA', subtitle: '《NEON BOOM》造型與私服', bg: 'bg-comic-paper' },
  { id: 'trend', title: 'Y2K 趨勢專題', subtitle: '三大冬季街頭關鍵字解析', bg: 'bg-comic-paper' },
  { id: 'catalog', title: '單品與品牌目錄', subtitle: '4 大品牌與 6 件嚴選單品', bg: 'bg-comic-paper' },
];

export function MenuDrawer({
  open,
  route,
  bookmarks,
  savedProducts,
  onClose,
  onNavigate,
  onOpenProduct,
  onOpenNewsletter,
}: MenuDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="雜誌單元選單"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-light-scrim/60 flex justify-end animate-fade-in"
    >
      <div className="w-full max-w-sm h-full bg-comic-paper border-l-2 border-comic-ink p-gutter-md flex flex-col gap-gutter-lg overflow-y-auto animate-sheet-in">
        <div className="flex items-center justify-between border-b-2 border-comic-ink pb-gutter-sm">
          <div>
            <span className="font-display text-headline-md text-comic-ink block leading-none">
              POP! 2K
            </span>
            <span className="font-label text-label-sm text-light-primary">
              ISSUE // 04 目錄導覽
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="關閉單元選單"
            className="pop-btn pop-shadow-sm w-10 h-10 rounded-full bg-pop-yellow border-2 border-comic-ink flex items-center justify-center"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          {MENU_ITEMS.map((item) => {
            const active = route === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onClose();
                  onNavigate(item.id);
                }}
                className={`pop-card-interactive pop-shadow-sm text-left border-2 border-comic-ink rounded-md p-gutter-sm flex items-center justify-between gap-2 ${
                  active ? 'bg-pop-pink text-white' : `${item.bg} text-comic-ink`
                }`}
              >
                <div>
                  <div className="font-title text-title-md">{item.title}</div>
                  <div
                    className={`font-body text-[13px] ${
                      active ? 'text-white/90' : 'text-light-on-surface-variant'
                    }`}
                  >
                    {item.subtitle}
                  </div>
                </div>
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>
            );
          })}
        </div>

        <div className="border-t-2 border-comic-ink pt-gutter-md flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between">
            <span className="font-label text-label-sm text-light-primary">
              SAVED // 我的收藏
            </span>
            <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
              {bookmarks.length + savedProducts.length} 項
            </span>
          </div>

          {bookmarks.length === 0 && savedProducts.length === 0 ? (
            <p className="font-body text-body-md text-light-on-surface-variant">
              尚未收藏文章或單品，點擊書籤或愛心即可加入清單。
            </p>
          ) : (
            <div className="flex flex-col gap-2">
              {bookmarks.includes('interview') && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onNavigate('interview');
                  }}
                  className="text-left px-gutter-sm py-2 bg-white border-2 border-comic-ink rounded font-label text-label-sm hover:bg-pop-yellow"
                >
                  已收藏專訪 • LINDA 林達
                </button>
              )}
              {bookmarks.includes('trend') && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onNavigate('trend');
                  }}
                  className="text-left px-gutter-sm py-2 bg-white border-2 border-comic-ink rounded font-label text-label-sm hover:bg-pop-yellow"
                >
                  已收藏專題 • Y2K 趨勢報導
                </button>
              )}
              {savedProducts.map((pid) => {
                const p = PRODUCTS[pid];
                return (
                  <button
                    key={pid}
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenProduct(pid);
                    }}
                    className="text-left px-gutter-sm py-2 bg-white border-2 border-comic-ink rounded font-label text-label-sm flex items-center justify-between hover:bg-pop-yellow"
                  >
                    <span className="truncate">{p.shortName}</span>
                    <span className="text-light-primary tabular-nums">{p.price}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={() => {
            onClose();
            onOpenNewsletter();
          }}
          className="pop-btn pop-shadow mt-auto inline-flex items-center justify-center gap-2 px-gutter-md py-3 bg-pop-pink text-white border-2 border-comic-ink rounded-full font-label text-label-lg"
        >
          <span className="material-symbols-outlined">mail</span>
          <span>訂閱 POP! 2K 週報</span>
        </button>
      </div>
    </div>
  );
}

interface NewsletterModalProps {
  open: boolean;
  subscribedEmail: string | null;
  onClose: () => void;
  onSubscribe: (email: string) => void;
}

export function NewsletterModal({
  open,
  subscribedEmail,
  onClose,
  onSubscribe,
}: NewsletterModalProps) {
  const [email, setEmail] = useState(subscribedEmail ?? '');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open) return;
    setError('');
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !trimmed.includes('@') || !trimmed.includes('.')) {
      setError('請輸入有效的電子郵件地址。');
      return;
    }
    setError('');
    onSubscribe(trimmed);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="訂閱 POP! 2K 週報"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-light-scrim/60 flex items-center justify-center p-gutter-md animate-fade-in"
    >
      <div className="pop-shadow-lg halftone-bg bg-pop-yellow border-2 border-comic-ink rounded-lg p-gutter-md w-full max-w-md animate-sheet-in">
        <div className="bg-comic-paper border-2 border-comic-ink rounded p-gutter-md flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between border-b-2 border-comic-ink pb-gutter-xs">
            <span className="font-label text-label-sm text-light-primary">
              WEEKLY ZINE // 週報訂閱
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="關閉訂閱視窗"
              className="pop-btn pop-shadow-sm w-9 h-9 rounded-full bg-pop-yellow border-2 border-comic-ink flex items-center justify-center"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>

          {subscribedEmail ? (
            <div className="flex flex-col gap-gutter-sm py-2">
              <div className="inline-flex items-center gap-2 font-label text-label-lg text-light-secondary">
                <span className="material-symbols-outlined material-symbols-filled">
                  check_circle
                </span>
                <span>已完成訂閱</span>
              </div>
              <p className="font-body text-body-md text-comic-ink">
                感謝加入 POP! 2K！我們會在每週五寄送最新一期到{' '}
                <strong className="font-bold">{subscribedEmail}</strong>。
              </p>
              <button
                type="button"
                onClick={onClose}
                className="pop-btn pop-shadow-sm self-start px-gutter-lg py-2 bg-pop-cyan text-light-on-secondary-container border-2 border-comic-ink rounded-full font-label text-label-lg"
              >
                繼續閱讀
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-sm" noValidate>
              <h3 className="font-headline text-headline-md text-comic-ink">
                不錯過任何一場千禧派對
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                每週五寄送最新明星私服解析與獨立設計師限量單品情報。
              </p>
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-comic-ink">Email 信箱</span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@pop2k.zine"
                  className="w-full border-2 border-comic-ink rounded px-gutter-sm py-2.5 bg-white font-body text-body-md text-comic-ink focus:outline-none focus:ring-2 focus:ring-pop-cyan"
                />
              </label>
              {error && (
                <p className="font-label text-label-sm text-light-error">{error}</p>
              )}
              <button
                type="submit"
                className="pop-btn pop-shadow-sm mt-1 inline-flex items-center justify-center gap-2 px-gutter-lg py-2.5 bg-pop-pink text-white border-2 border-comic-ink rounded-full font-label text-label-lg"
              >
                <span className="material-symbols-outlined">mail</span>
                <span>確認訂閱</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

interface KaiModalProps {
  open: boolean;
  onClose: () => void;
  onOpenProduct: (id: ProductId) => void;
}

export function KaiModal({ open, onClose, onOpenProduct }: KaiModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={INTERVIEW_KAI_INFO.title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-light-scrim/60 flex items-center justify-center p-gutter-md animate-fade-in"
    >
      <div className="pop-shadow-lg w-full max-w-md bg-comic-paper border-2 border-comic-ink rounded-lg p-gutter-md flex flex-col gap-gutter-md animate-sheet-in">
        <div className="flex items-center justify-between border-b-2 border-comic-ink pb-gutter-xs">
          <span className="font-label text-label-sm text-light-primary">
            {INTERVIEW_KAI_INFO.kicker} // 設計師對談
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="關閉專訪視窗"
            className="pop-btn pop-shadow-sm w-9 h-9 rounded-full bg-pop-yellow border-2 border-comic-ink flex items-center justify-center"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <div className="flex items-center gap-gutter-md">
          <PopImage
            src={IMAGES.interviewKai}
            alt="DJ 與設計師 KAI 陳凱肖像"
            fallbackLabel="KAI"
            fallbackBg="bg-pop-cyan"
            className="w-20 h-20 rounded-md object-cover border-2 border-comic-ink shrink-0"
          />
          <div>
            <h3 className="font-headline text-headline-md text-comic-ink leading-tight">
              {INTERVIEW_KAI_INFO.title}
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant mt-1">
              {INTERVIEW_KAI_INFO.summary}
            </p>
          </div>
        </div>

        <blockquote className="halftone-bg bg-pop-pink border-2 border-comic-ink rounded p-3">
          <div className="bg-comic-paper border-2 border-comic-ink rounded p-3 font-title text-title-md text-comic-ink">
            {INTERVIEW_KAI_INFO.quote}
          </div>
        </blockquote>

        <p className="font-body text-body-md text-light-on-surface text-pretty">
          {INTERVIEW_KAI_INFO.body}
        </p>

        <div className="flex items-center gap-gutter-sm">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenProduct('headphones');
            }}
            className="pop-btn pop-shadow-sm flex-1 px-gutter-md py-2 bg-pop-yellow border-2 border-comic-ink rounded-full font-label text-label-sm text-comic-ink"
          >
            查看同款糖果粉耳機
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenProduct('bag');
            }}
            className="pop-btn pop-shadow-sm flex-1 px-gutter-md py-2 bg-pop-cyan border-2 border-comic-ink rounded-full font-label text-label-sm text-light-on-secondary-container"
          >
            查看同款液態銀包
          </button>
        </div>
      </div>
    </div>
  );
}
