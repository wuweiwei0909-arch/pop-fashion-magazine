import { useCallback, useEffect, useState } from 'react';
import { PRODUCTS, ProductId, RouteId } from './data/magazineData';
import { synthBgm } from './utils/synthBgm';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { ProductModal } from './components/ProductModal';
import {
  KaiModal,
  MenuDrawer,
  NewsletterModal,
  SearchOverlay,
} from './components/Overlays';
import { HomeView } from './views/HomeView';
import { CelebritiesView } from './views/CelebritiesView';
import { InterviewView } from './views/InterviewView';
import { TrendReportView } from './views/TrendReportView';
import { CatalogView } from './views/CatalogView';

const VALID_ROUTES: RouteId[] = ['home', 'celebrities', 'interview', 'trend', 'catalog'];
const STORAGE_KEY_BOOKMARKS = 'pop2k_bookmarks_v1';
const STORAGE_KEY_SAVED_PRODUCTS = 'pop2k_saved_products_v1';
const STORAGE_KEY_NEWSLETTER = 'pop2k_newsletter_email_v1';

function readRouteFromHash(): RouteId {
  if (typeof window === 'undefined') return 'home';
  const raw = window.location.hash.replace('#', '').trim() as RouteId;
  return VALID_ROUTES.includes(raw) ? raw : 'home';
}

function readJsonArray<T extends string>(key: string): T[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [route, setRoute] = useState<RouteId>(() => readRouteFromHash());
  const [danceOn, setDanceOn] = useState(true);
  const [bgmPlaying, setBgmPlaying] = useState(false);

  const [bookmarks, setBookmarks] = useState<string[]>(() =>
    readJsonArray<string>(STORAGE_KEY_BOOKMARKS),
  );
  const [savedProducts, setSavedProducts] = useState<ProductId[]>(() =>
    readJsonArray<ProductId>(STORAGE_KEY_SAVED_PRODUCTS),
  );
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(() => {
    if (typeof window === 'undefined') return null;
    return window.localStorage.getItem(STORAGE_KEY_NEWSLETTER);
  });

  const [activeProductId, setActiveProductId] = useState<ProductId | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [newsletterOpen, setNewsletterOpen] = useState(false);
  const [kaiOpen, setKaiOpen] = useState(false);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(readRouteFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    return () => {
      synthBgm.stop();
    };
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY_BOOKMARKS, JSON.stringify(bookmarks));
    } catch {
      // ignore quota errors
    }
  }, [bookmarks]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY_SAVED_PRODUCTS,
        JSON.stringify(savedProducts),
      );
    } catch {
      // ignore quota errors
    }
  }, [savedProducts]);

  const navigate = useCallback((next: RouteId) => {
    setRoute(next);
    if (window.location.hash !== `#${next}`) {
      window.location.hash = next;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleToggleBgm = useCallback(() => {
    const playing = synthBgm.toggle();
    setBgmPlaying(playing);
  }, []);

  const handleToggleDance = useCallback(() => {
    setDanceOn((prev) => !prev);
  }, []);

  const handleToggleBookmark = useCallback((articleId: string) => {
    setBookmarks((prev) =>
      prev.includes(articleId)
        ? prev.filter((id) => id !== articleId)
        : [...prev, articleId],
    );
  }, []);

  const handleToggleSavedProduct = useCallback((productId: ProductId) => {
    setSavedProducts((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId],
    );
  }, []);

  const handleSubscribe = useCallback((email: string) => {
    setSubscribedEmail(email);
    try {
      window.localStorage.setItem(STORAGE_KEY_NEWSLETTER, email);
    } catch {
      // ignore quota errors
    }
  }, []);

  const activeProduct = activeProductId ? PRODUCTS[activeProductId] : null;
  const isDetailRoute = route === 'interview' || route === 'trend';

  return (
    <div className="min-h-screen bg-light-surface-container-low halftone-subtle text-comic-ink">
      <div className="min-h-screen max-w-6xl mx-auto bg-comic-paper flex flex-col pb-24 lg:pb-0 relative border-x-0 md:border-x-2 border-comic-ink">
        <Header
          route={route}
          onNavigate={navigate}
          onOpenSearch={() => setSearchOpen(true)}
          onOpenMenu={() => setMenuOpen(true)}
          isBookmarked={isDetailRoute ? bookmarks.includes(route) : false}
          onToggleBookmark={
            isDetailRoute ? () => handleToggleBookmark(route) : undefined
          }
          bookmarkLabel={route === 'interview' ? '收藏這篇專訪' : '收藏這篇專題'}
        />

        <div className="flex-1 flex flex-col">
          {route === 'home' && (
            <HomeView
              danceOn={danceOn}
              bgmPlaying={bgmPlaying}
              subscribedEmail={subscribedEmail}
              onToggleDance={handleToggleDance}
              onToggleBgm={handleToggleBgm}
              onNavigate={navigate}
              onOpenProduct={setActiveProductId}
              onOpenNewsletter={() => setNewsletterOpen(true)}
              onOpenKai={() => setKaiOpen(true)}
            />
          )}

          {route === 'celebrities' && (
            <CelebritiesView
              danceOn={danceOn}
              onOpenProduct={setActiveProductId}
              onNavigate={navigate}
            />
          )}

          {route === 'interview' && (
            <InterviewView danceOn={danceOn} onOpenProduct={setActiveProductId} />
          )}

          {route === 'trend' && (
            <TrendReportView danceOn={danceOn} onOpenProduct={setActiveProductId} />
          )}

          {route === 'catalog' && (
            <CatalogView
              danceOn={danceOn}
              savedProducts={savedProducts}
              onOpenProduct={setActiveProductId}
            />
          )}
        </div>

        {/* Footer */}
        <footer className="border-t-2 border-comic-ink bg-comic-paper px-page-margin md:px-6 lg:px-8 py-gutter-md flex flex-col sm:flex-row sm:items-center sm:justify-between gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm">
            <span className="font-display text-title-md text-comic-ink">POP! 2K</span>
            <span className="font-label text-label-sm text-light-on-surface-variant">
              © 2026 POP! 2K 編輯部 · ISSUE 04
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-gutter-md font-label text-label-sm text-light-on-surface-variant">
            <button
              type="button"
              onClick={() => navigate('home')}
              className="hover:text-comic-ink hover:underline"
            >
              首頁
            </button>
            <button
              type="button"
              onClick={() => navigate('celebrities')}
              className="hover:text-comic-ink hover:underline"
            >
              明星穿搭
            </button>
            <button
              type="button"
              onClick={() => navigate('interview')}
              className="hover:text-comic-ink hover:underline"
            >
              人物專訪
            </button>
            <button
              type="button"
              onClick={() => navigate('trend')}
              className="hover:text-comic-ink hover:underline"
            >
              趨勢專題
            </button>
            <button
              type="button"
              onClick={() => navigate('catalog')}
              className="hover:text-comic-ink hover:underline"
            >
              單品目錄
            </button>
          </div>
        </footer>
      </div>

      <BottomNav route={route} onNavigate={navigate} />

      <ProductModal
        product={activeProduct}
        onClose={() => setActiveProductId(null)}
        isSaved={activeProductId ? savedProducts.includes(activeProductId) : false}
        onToggleSave={handleToggleSavedProduct}
      />

      <SearchOverlay
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigate={navigate}
        onOpenProduct={setActiveProductId}
      />

      <MenuDrawer
        open={menuOpen}
        route={route}
        bookmarks={bookmarks}
        savedProducts={savedProducts}
        onClose={() => setMenuOpen(false)}
        onNavigate={navigate}
        onOpenProduct={setActiveProductId}
        onOpenNewsletter={() => setNewsletterOpen(true)}
      />

      <NewsletterModal
        open={newsletterOpen}
        subscribedEmail={subscribedEmail}
        onClose={() => setNewsletterOpen(false)}
        onSubscribe={handleSubscribe}
      />

      <KaiModal
        open={kaiOpen}
        onClose={() => setKaiOpen(false)}
        onOpenProduct={setActiveProductId}
      />
    </div>
  );
}
