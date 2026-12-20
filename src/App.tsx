import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Layout } from './components/Layout';
import { useTheme } from './hooks/useTheme';
import { useFavorites } from './hooks/useFavorites';
import { HomePage } from './pages/HomePage';
import { DrugDetailPage } from './pages/DrugDetailPage';
import { EmergencyPage } from './pages/EmergencyPage';
import { FavoritesPage } from './pages/FavoritesPage';
import { AboutPage } from './pages/AboutPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export function App() {
  const { theme, toggleTheme } = useTheme();
  const { favorites, isFavorite, toggleFavorite } = useFavorites();

  return (
    <BrowserRouter>
      <ScrollToTop />
      <Layout theme={theme} onToggleTheme={toggleTheme} favoritesCount={favorites.length}>
        <Routes>
          <Route
            path="/"
            element={<HomePage isFavorite={isFavorite} onToggleFavorite={toggleFavorite} />}
          />
          <Route
            path="/drug/:slug"
            element={<DrugDetailPage isFavorite={isFavorite} onToggleFavorite={toggleFavorite} />}
          />
          <Route
            path="/emergency"
            element={<EmergencyPage isFavorite={isFavorite} onToggleFavorite={toggleFavorite} />}
          />
          <Route
            path="/favorites"
            element={
              <FavoritesPage
                favorites={favorites}
                isFavorite={isFavorite}
                onToggleFavorite={toggleFavorite}
              />
            }
          />
          <Route path="/about" element={<AboutPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
