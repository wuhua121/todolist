interface TodoInputProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onAdd: (value: string) => void;
}

export default function TodoInput({ value, onChange, onAdd }: TodoInputProps) {
  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Enter') {
      onAdd(value);
    }
  }
  return <>
    <div className="todo-inputs">
      <input value={value} onChange={onChange} onKeyDown={handleKeyDown} />
      <button onClick={() => onAdd(value)}>添加</button>
    </div>
  </>;
}
