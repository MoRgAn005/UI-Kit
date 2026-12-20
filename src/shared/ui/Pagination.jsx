import Button from './Button.jsx';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Pagination({ page, totalPages, onChange, previousLabel = 'Previous', nextLabel = 'Next' }) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <nav className="ui-pagination">
      <Button variant="secondary" icon={ChevronLeft} disabled={page === 1} onClick={() => onChange(page - 1)}>
        {previousLabel}
      </Button>
      {pages.map((number) => (
        <Button key={number} variant={page === number ? 'primary' : 'secondary'}
          aria-current={page === number ? 'page' : undefined} onClick={() => onChange(number)}>
          {number}
        </Button>
      ))}
      <Button variant="secondary" icon={ChevronRight} disabled={page === totalPages} onClick={() => onChange(page + 1)}>
        {nextLabel}
      </Button>
    </nav>
  );
}
