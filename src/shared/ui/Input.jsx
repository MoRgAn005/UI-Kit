export default function Input({ label, id, icon: Icon, error, ...props }) {
  return (
    <div className="input-group">
      <label htmlFor={id}>{label}</label>
      <div className={'input-control' + (Icon ? ' input-control--icon' : '')}>
        {Icon && <Icon className="input-icon" size={17} aria-hidden="true" />}
        <input id={id} aria-invalid={Boolean(error)} aria-describedby={error ? id + '-error' : undefined} {...props} />
      </div>
      {error && <span className="input-error" id={id + '-error'}>{error}</span>}
    </div>
  );
}
