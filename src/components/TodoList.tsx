import TodoItem from "./TodoItem";
import VirtualScroll from "./VirtualScroll";

export default function TodoList({ list, onDelete, onToggleStatus, onUpdate }) {

  const row = (<div className="todo-list">

    <VirtualScroll
      data={list}
      itemHeight={50}
      containerHeight={800}
      renderItem={(item) => (
        <TodoItem key={item.id} item={item} onDelete={onDelete} onToggleStatus={onToggleStatus} onUpdate={onUpdate} />
      )}
    />
  </div>
  )
  return <>
    {row}

  </>;
}
