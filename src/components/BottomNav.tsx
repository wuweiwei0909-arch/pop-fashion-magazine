import { RouteId } from '../data/magazineData';

interface BottomNavProps {
  route: RouteId;
  onNavigate: (route: RouteId) => void;
}

const TABS: { id: RouteId; label: string; icon: string; matchRoutes: RouteId[] }[] = [
  { id: 'home', label: '首頁', icon: 'home', matchRoutes: ['home', 'trend'] },
  { id: 'celebrities', label: '明星', icon: 'auto_awesome', matchRoutes: ['celebrities'] },
  { id: 'interview', label: '專訪', icon: 'mic', matchRoutes: ['interview'] },
  { id: 'catalog', label: '單品', icon: 'shopping_bag', matchRoutes: ['catalog'] },
];

export function BottomNav({ route, onNavigate }: BottomNavProps) {
  return (
    <nav
      aria-label="主要導覽"
      className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-comic-paper border-t-2 border-comic-ink px-gutter-md py-1.5 grid grid-cols-4 gap-gutter-xs"
    >
      {TABS.map((tab) => {
        const active = tab.matchRoutes.includes(route);
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onNavigate(tab.id)}
            aria-current={active ? 'page' : undefined}
            className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 py-1 rounded transition-colors ${
              active
                ? 'bg-pop-yellow border-2 border-comic-ink text-comic-ink'
                : 'border-2 border-transparent text-light-on-surface-variant hover:text-comic-ink'
            }`}
          >
            <span
              className={`material-symbols-outlined ${active ? 'material-symbols-filled' : ''}`}
            >
              {tab.icon}
            </span>
            <span className="font-label text-label-sm whitespace-nowrap leading-none">
              {tab.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
