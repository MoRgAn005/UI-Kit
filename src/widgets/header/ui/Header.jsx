import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Globe, MapPin, Package } from 'lucide-react';
import { useSelectionStore } from '@/entities/selection';

export default function Header() {
  const { t, i18n } = useTranslation();
  const count = useSelectionStore((state) => state.items.length);

  function changeLanguage(event) {
    const language = event.target.value;
    i18n.changeLanguage(language);
    localStorage.setItem('language', language);
  }

  return (
    <header className="header">
      <strong>UI Kit</strong>
      <nav className="menu">
        <NavLink to="/" end><Package size={16} aria-hidden="true" />{t('products')}</NavLink>
        <NavLink to="/map"><MapPin size={16} aria-hidden="true" />{t('map')}</NavLink>
      </nav>
      <span>{t('selected', { count })}</span>
      <label className="language">
        <Globe size={16} aria-hidden="true" />
        <select aria-label={t('language')} value={i18n.language} onChange={changeLanguage}>
          <option value="ru">Русский</option>
          <option value="en">English</option>
        </select>
      </label>
    </header>
  );
}
