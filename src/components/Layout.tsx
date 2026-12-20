import { ReactNode } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { AlertTriangle, Bookmark, Home, Info, Moon, Plus, Sun, WifiOff } from 'lucide-react';
import { useEffect, useState } from 'react';

interface LayoutProps {
  children: ReactNode;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  favoritesCount: number;
}

export function Layout({ children, theme, onToggleTheme, favoritesCount }: LayoutProps) {
  const [isOffline, setIsOffline] = useState(
    typeof navigator !== 'undefined' ? !navigator.onLine : false,
  );

  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const navItemClass = ({ isActive }: { isActive: boolean }) =>
    `relative flex flex-1 flex-col items-center justify-center gap-1 py-2 text-[11px] font-medium transition-colors ${
      isActive
        ? 'text-clinical-700 dark:text-clinical-400'
        : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
    }`;

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85 dark:border-slate-800 dark:bg-slate-900/95 dark:supports-[backdrop-filter]:bg-slate-900/85">
        <div className="mx-auto flex h-14 max-w-3xl items-center justify-between px-4">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-clinical-700 text-white shadow-sm dark:bg-clinical-600">
              <Plus className="h-5 w-5 stroke-[2.75]" />
            </span>
            <div className="leading-tight">
              <div className="text-sm font-bold tracking-tight text-slate-900 dark:text-white">
                Pocket EDLIZ
              </div>
              <div className="text-[10px] font-medium text-clinical-700 dark:text-clinical-400">
                EDLIZ 2020 · Quick Reference
              </div>
            </div>
          </Link>

          <div className="flex items-center gap-2">
            {isOffline && (
              <span className="inline-flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-2 py-1 text-[11px] font-medium text-amber-800 dark:border-amber-800 dark:bg-amber-950/70 dark:text-amber-300">
                <WifiOff className="h-3 w-3" />
                Offline
              </span>
            )}
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              {theme === 'dark' ? <Sun className="h-4.5 w-4.5" /> : <Moon className="h-4.5 w-4.5" />}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-3xl flex-1 px-4 pb-24 pt-4">{children}</main>

      <nav
        aria-label="Primary navigation"
        className="fixed bottom-0 left-0 right-0 z-30 border-t border-slate-200 bg-white/95 backdrop-blur safe-bottom dark:border-slate-800 dark:bg-slate-900/95"
      >
        <div className="mx-auto flex h-14 max-w-3xl items-stretch">
          <NavLink to="/" end className={navItemClass}>
            <Home className="h-5 w-5" />
            <span>Home</span>
          </NavLink>
          <NavLink to="/emergency" className={navItemClass}>
            <AlertTriangle className="h-5 w-5" />
            <span>Emergency</span>
          </NavLink>
          <NavLink to="/favorites" className={navItemClass}>
            <span className="relative">
              <Bookmark className="h-5 w-5" />
              {favoritesCount > 0 && (
                <span className="absolute -right-2 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-clinical-700 px-1 text-[9px] font-bold text-white dark:bg-clinical-500">
                  {favoritesCount}
                </span>
              )}
            </span>
            <span>Favorites</span>
          </NavLink>
          <NavLink to="/about" className={navItemClass}>
            <Info className="h-5 w-5" />
            <span>About</span>
          </NavLink>
        </div>
      </nav>
    </div>
  );
}
