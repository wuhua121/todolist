import TodoItem from "./TodoItem";
import VirtualScroll from "./VirtualScroll";
import type { TodoItem as TodoItemType } from "../types";

interface TodoListProps {
  list: TodoItemType[];
  onDelete: (id: string) => void;
  onToggleStatus: (id: string, currentStatus: boolean) => void;
  onUpdate: (id: string, content: string) => void;
}

export default function TodoList({ list, onDelete, onToggleStatus, onUpdate }: TodoListProps) {

  const row = (<div className="todo-list">

    <VirtualScroll
      data={list}
      itemHeight={50}
      containerHeight={800}
      renderItem={(item: TodoItemType) => (
        <TodoItem key={item.id} item={item} onDelete={onDelete} onToggleStatus={onToggleStatus} onUpdate={onUpdate} />
      )}
    />
  </div>
  );
  return <>
    {row}
  </>;
}
