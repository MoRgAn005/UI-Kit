export default function Form({ children, onSubmit }) {
  function handleSubmit(event) {
    event.preventDefault();
    onSubmit();
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      {children}
    </form>
  );
}
