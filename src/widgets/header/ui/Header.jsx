import { useTranslation } from 'react-i18next';
import { NavLink } from 'react-router-dom';
import { ShoppingCart, MapPin, Package } from 'lucide-react';
import { useCartStore } from '@/entities/cart';
import { LanguageSwitcher } from '@/features/change-language';

export default function Header() {
  const { t } = useTranslation();
  const items = useCartStore((state) => state.items);
  const count = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="site-header">
      <div className="header-inner">
        <NavLink className="site-name" to="/"><Package size={22} aria-hidden="true" />{t('app.name')}</NavLink>
        <nav className="navigation" aria-label={t('app.catalog')}>
          <NavLink to="/" end><Package size={17} aria-hidden="true" />{t('app.catalog')}</NavLink>
          <NavLink to="/cart"><ShoppingCart size={17} aria-hidden="true" />{t('app.cart')} ({count})</NavLink>
          <NavLink to="/map"><MapPin size={17} aria-hidden="true" />{t('app.pickup')}</NavLink>
        </nav>
        <LanguageSwitcher />
      </div>
    </header>
  );
}
