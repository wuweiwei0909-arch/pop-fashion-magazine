import { RouteId } from '../data/magazineData';

interface HeaderProps {
  route: RouteId;
  onNavigate: (route: RouteId) => void;
  onOpenSearch: () => void;
  onOpenMenu: () => void;
  isBookmarked?: boolean;
  onToggleBookmark?: () => void;
  bookmarkLabel?: string;
}

const DESKTOP_LINKS: { id: RouteId; label: string }[] = [
  { id: 'home', label: '首頁' },
  { id: 'celebrities', label: '明星穿搭' },
  { id: 'interview', label: '人物專訪' },
  { id: 'trend', label: '趨勢專題' },
  { id: 'catalog', label: '單品目錄' },
];

export function Header({
  route,
  onNavigate,
  onOpenSearch,
  onOpenMenu,
  isBookmarked = false,
  onToggleBookmark,
  bookmarkLabel = '收藏這篇文章',
}: HeaderProps) {
  const isDetail = route === 'interview' || route === 'trend';

  if (isDetail) {
    const centerLabel =
      route === 'interview' ? 'COVER STORY // 人物專訪' : 'TREND REPORT // 趨勢專題';

    return (
      <header className="sticky top-0 z-30 bg-comic-paper border-b-2 border-comic-ink px-page-margin md:px-6 lg:px-8 py-gutter-sm flex items-center justify-between gap-gutter-sm">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          aria-label="返回雜誌首頁"
          className="pop-btn pop-shadow-sm inline-flex items-center justify-center w-11 h-11 bg-comic-paper text-comic-ink border-2 border-comic-ink rounded-full hover:bg-pop-yellow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pop-cyan shrink-0"
        >
          <span className="material-symbols-outlined">arrow_back</span>
        </button>

        <div className="flex items-center gap-gutter-md">
          <span className="font-label text-label-sm bg-pop-yellow text-comic-ink border-2 border-comic-ink px-gutter-sm py-gutter-xs rounded-sm whitespace-nowrap shrink-0">
            {centerLabel}
          </span>
          <nav
            aria-label="桌面主要導覽"
            className="hidden lg:flex items-center gap-5 pl-2"
          >
            {DESKTOP_LINKS.map((link) => {
              const active = link.id === route;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => onNavigate(link.id)}
                  className={`font-label text-label-lg whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                    active
                      ? 'border-pop-pink text-comic-ink'
                      : 'border-transparent text-light-on-surface-variant hover:text-comic-ink hover:border-comic-ink'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>
        </div>

        <button
          type="button"
          onClick={onToggleBookmark}
          aria-label={bookmarkLabel}
          aria-pressed={isBookmarked}
          className={`pop-btn pop-shadow-sm inline-flex items-center justify-center w-11 h-11 border-2 border-comic-ink rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pop-cyan shrink-0 ${
            isBookmarked
              ? 'bg-pop-yellow text-comic-ink'
              : 'bg-comic-paper text-comic-ink hover:bg-pop-yellow'
          }`}
        >
          <span
            className={`material-symbols-outlined ${
              isBookmarked ? 'material-symbols-filled' : ''
            }`}
          >
            bookmark
          </span>
        </button>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-30 bg-comic-paper border-b-2 border-comic-ink px-page-margin md:px-6 lg:px-8 py-gutter-sm flex items-center justify-between gap-gutter-sm lg:gap-8">
      <div className="flex items-center gap-gutter-sm shrink-0">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="inline-flex items-center gap-gutter-xs shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pop-cyan rounded"
        >
          <span className="font-display text-display-lg-mobile lg:text-[34px] text-comic-ink tracking-tight whitespace-nowrap shrink-0">
            POP! 2K
          </span>
        </button>
        <span className="hidden sm:inline-flex font-label text-label-sm bg-pop-yellow text-comic-ink border-2 border-comic-ink px-gutter-xs py-0.5 rounded-sm tabular-nums whitespace-nowrap shrink-0">
          ISSUE // 04
        </span>
      </div>

      <nav
        aria-label="桌面主要導覽"
        className="hidden lg:flex items-center gap-6"
      >
        {DESKTOP_LINKS.map((link) => {
          const active = link.id === route;
          return (
            <button
              key={link.id}
              type="button"
              onClick={() => onNavigate(link.id)}
              className={`font-label text-label-lg whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                active
                  ? 'border-pop-pink text-comic-ink'
                  : 'border-transparent text-light-on-surface-variant hover:text-comic-ink hover:border-comic-ink'
              }`}
            >
              {link.label}
            </button>
          );
        })}
      </nav>

      <div className="flex items-center gap-gutter-sm shrink-0">
        <button
          type="button"
          onClick={onOpenSearch}
          aria-label="搜尋雜誌內容"
          className="pop-btn pop-shadow-sm inline-flex items-center justify-center w-11 h-11 lg:w-auto lg:px-4 lg:gap-2 bg-comic-paper text-comic-ink border-2 border-comic-ink rounded-full hover:bg-pop-yellow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pop-cyan whitespace-nowrap shrink-0"
        >
          <span className="material-symbols-outlined">search</span>
          <span className="hidden lg:inline font-label text-label-sm">搜尋</span>
        </button>
        <button
          type="button"
          onClick={onOpenMenu}
          aria-label="開啟單元選單"
          className="pop-btn pop-shadow-sm inline-flex items-center justify-center w-11 h-11 bg-pop-pink text-light-on-primary border-2 border-comic-ink rounded-full hover:bg-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pop-cyan shrink-0"
        >
          <span className="material-symbols-outlined">menu</span>
        </button>
      </div>
    </header>
  );
}
