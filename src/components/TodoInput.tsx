export default function TodoInput({ value, onChange, onAdd }) {
  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Enter') {
      onAdd(value)
    }
  }
  return <>
    <div className="todo-inputs">
      <input value={value} onChange={onChange} onKeyDown={handleKeyDown} />
      <button onClick={() => onAdd(value)}>添加</button>
    </div>
  </>;
}
