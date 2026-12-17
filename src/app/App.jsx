import { useEffect } from 'react';
import { HashRouter } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Header } from '@/widgets/header';
import AppRoutes from './router/AppRoutes.jsx';

export default function App() {
  const { t, i18n } = useTranslation();

  useEffect(() => {
    document.documentElement.lang = i18n.language;
    document.title = t('app.name');
    try {
      localStorage.setItem('language', i18n.language);
    } catch {
      // Приложение продолжит работать без сохранения языка.
    }
  }, [i18n.language, t]);

  return (
    <HashRouter>
      <Header />
      <main className="container">
        <AppRoutes />
      </main>
    </HashRouter>
  );
}
