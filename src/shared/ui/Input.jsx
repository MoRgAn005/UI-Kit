export default function Input({ id, label, icon: Icon, error, ...props }) {
  return (
    <div className="ui-field">
      {label && <label htmlFor={id}>{label}</label>}
      <div className={'ui-input-wrap' + (Icon ? ' ui-input-wrap--icon' : '')}>
        {Icon && <Icon className="ui-input-icon" size={16} aria-hidden="true" />}
        <input id={id} className="ui-input" aria-invalid={Boolean(error)}
          aria-describedby={error ? id + '-error' : undefined} {...props} />
      </div>
      {error && <span className="ui-error" id={id + '-error'}>{error}</span>}
    </div>
  );
}
