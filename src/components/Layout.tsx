import { ReactNode } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { HeartPulse, Bookmark, Home, Info, Moon, Stethoscope, Sun, WifiOff } from 'lucide-react';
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
    isActive ? 'nav-link active' : 'nav-link';

  return (
    <div className="app flex min-h-screen flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <header className="masthead">
        <div className="shell flex h-16 items-center justify-between gap-2">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="brand-icon"><Stethoscope size={24} /></span>
            <div>
              <div className="text-xl font-semibold leading-tight tracking-tight">
                Pocket <span className="font-extrabold text-teal-200">EDLIZ</span>
              </div>
              <div className="text-[11px] font-medium tracking-wide text-teal-50/85">
                EDLIZ 2020 · Quick reference
              </div>
            </div>
          </Link>
          <nav
            aria-label="Primary navigation"
            className="main-nav safe-bottom"
          >
            <div className="flex">
              <NavLink to="/" end className={navItemClass}>
                <Home className="h-5 w-5" />
                <span>Home</span>
              </NavLink>
              <NavLink to="/emergency" className={navItemClass}>
                <HeartPulse className="h-5 w-5" />
                <span>Emergency</span>
              </NavLink>
              <NavLink to="/favorites" className={navItemClass}>
                <span className="relative">
                  <Bookmark className="h-5 w-5" />
                  {favoritesCount > 0 && (
                    <span className="absolute -right-2 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-teal-700 px-1 text-[9px] font-bold text-white dark:bg-clinical-500">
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
              className="theme-button"
            >
              {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      <main className="shell flex-1 pb-28 pt-5 md:pb-12">{children}</main>
    </div>
  );
}
