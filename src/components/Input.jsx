export default function Input({ label, id, ...props }) {
  return (
    <div className="input-group">
      <label htmlFor={id}>{label}</label>
      <input id={id} {...props} />
    </div>
  );
}
