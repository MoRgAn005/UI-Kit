import { useTranslation } from 'react-i18next';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Button from './Button.jsx';

export default function Pagination({ page, totalPages, onChange }) {
  const { t } = useTranslation();
  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

  if (totalPages <= 1) return null;

  return (
    <nav className="pagination" aria-label={t('pagination.label')}>
      <Button icon={ChevronLeft} variant="secondary" disabled={page === 1} onClick={() => onChange(page - 1)}>
        {t('pagination.prev')}
      </Button>
      {pages.map((number) => (
        <Button
          key={number}
          variant={number === page ? 'primary' : 'secondary'}
          aria-current={number === page ? 'page' : undefined}
          onClick={() => onChange(number)}
        >
          {number}
        </Button>
      ))}
      <Button icon={ChevronRight} variant="secondary" disabled={page === totalPages} onClick={() => onChange(page + 1)}>
        {t('pagination.next')}
      </Button>
    </nav>
  );
}
