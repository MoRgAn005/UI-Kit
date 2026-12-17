import { LoaderCircle } from 'lucide-react';

export default function Button({ children, icon: Icon, variant = 'primary', type = 'button', loading = false, disabled = false, ...props }) {
  return (
    <button type={type} className={'button button--' + variant} disabled={disabled || loading} aria-busy={loading} {...props}>
      {loading ? <LoaderCircle className="spinner" size={17} aria-hidden="true" /> : Icon && <Icon size={17} aria-hidden="true" />}
      {children}
    </button>
  );
}
