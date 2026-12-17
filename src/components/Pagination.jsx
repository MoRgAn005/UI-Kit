import Button from './Button.jsx';

export default function Pagination({ page, totalPages, onChange }) {
  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

  if (totalPages <= 1) return null;

  return (
    <nav className="pagination" aria-label="Страницы каталога">
      <Button variant="secondary" disabled={page === 1} onClick={() => onChange(page - 1)}>
        Назад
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
      <Button variant="secondary" disabled={page === totalPages} onClick={() => onChange(page + 1)}>
        Далее
      </Button>
    </nav>
  );
}
