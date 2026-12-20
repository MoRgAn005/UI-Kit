export default function Form({ children, onSubmit }) {
  function handleSubmit(event) {
    event.preventDefault();
    onSubmit?.(event);
  }

  return <form className="ui-form" onSubmit={handleSubmit}>{children}</form>;
}
