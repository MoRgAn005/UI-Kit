import { LoaderCircle } from 'lucide-react';

export default function Button({ children, icon: Icon, loading = false, disabled = false, variant = 'primary', type = 'button', ...props }) {
  return (
    <button
      type={type}
      className={'ui-button ui-button--' + variant}
      disabled={disabled || loading}
      aria-busy={loading}
      {...props}
    >
      {loading ? <LoaderCircle className="ui-spinner" size={16} aria-hidden="true" /> : Icon && <Icon size={16} aria-hidden="true" />}
      {children}
    </button>
  );
}
