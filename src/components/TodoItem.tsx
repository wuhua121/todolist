import { useState } from "react";

export default function TodoItem({ item, onDelete, onToggleStatus, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false)
  const [content, setContent] = useState(item.content)
  function handleOk(id: string, content: string) {
    console.log('handleOk', content)
    onUpdate(id, content.trim())
    setIsEditing(false)
  }
  function handleCancel() {
    setIsEditing(false)
    setContent(item.content)
  }
  return <>
    <div className="todo-item">
      <input type="checkbox" checked={item.status} onChange={() => onToggleStatus(item.id, item.status)} />
      {
        isEditing ? (
          <input className="todo-edit-input" type="text" value={content} onChange={(e) => setContent(e.target.value)} />
        ) : (
          <div className="todo-content">{item.content}</div>
        )
      }

      <div>
        <button className="delete-btn" onClick={() => onDelete(item.id)}>删除</button>
        {isEditing ? (
          <>
            <button className="delete-btn" onClick={() => handleOk(item.id, content)}>确定</button>
            <button className="delete-btn" onClick={handleCancel}>取消</button>
          </>
        ) : (
          <button className="delete-btn" onClick={() => setIsEditing(true)}>编辑</button>
        )}
      </div>
    </div>
  </>;
}
