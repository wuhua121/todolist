import "./App.css";
import TodoHeader from "./components/TodoHeader";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";
import TodoFooter from "./components/TodoFooter";
import type { TodoItem } from "./types";
import { useState } from "react";

function App() {
  const [list, setList] = useState<TodoItem[]>([])
  const [inputValue, setInputValue] = useState('')
  // 创建唯一id
  function uniqueId() {
    const id = Date.now().toString(36).substring(2) + Math.random().toString(36).substring(2, 10).toUpperCase()
    return id
  }

  // 增加任务
  function addTodo(content: string) {
    if (content === '') {
      return
    }
    const item: TodoItem = {
      id: uniqueId(),
      content,
      status: false
    }
    setList([...list, item])
    console.log(list)
    setInputValue('')
  }

  // 批量添加测试数据
  function addBatchTestData(count: number) {
    const newItems: TodoItem[] = []
    for (let i = 0; i < count; i++) {
      newItems.push({
        id: uniqueId(),
        content: `待办事项 ${list.length + i + 1}`,
        status: Math.random() > 0.5
      })
    }
    setList([...list, ...newItems])
  }

  // 清空所有任务
  function clearAll() {
    setList([])
  }

  // 删除任务
  function deleteTodo(id: string) {
    setList(list.filter((item) => item.id !== id))
  }

  // 切换状态
  function toggleTodoStatus(id: string, status: boolean) {
    const newList = list.map((item) => {
      if (item.id === id) {
        return { ...item, status: !status }
      }
      return item
    })
    setList(newList)
  }

  // 处理输入todolist输入
  function handleInput(event: React.ChangeEvent<HTMLInputElement>) {
    const value = event.target.value.trim()
    setInputValue(value)
  }

  // todo编辑
  function handleUpdateTodo(id: string, content: string) {
    const newList = list.map((item) => {
      if (item.id === id) {
        return { ...item, content }
      }
      return item
    })
    setList(newList)
  }

  return (
    <>
      <TodoHeader />
      <TodoInput value={inputValue} onChange={handleInput} onAdd={addTodo} />
      <div className="test-controls">
        <button className="test-btn" onClick={() => addBatchTestData(100)}>添加100项</button>
        <button className="test-btn" onClick={() => addBatchTestData(1000)}>添加1000项</button>
        <button className="test-btn" onClick={() => addBatchTestData(10000)}>添加10000项</button>
        <button className="test-btn clear-btn" onClick={clearAll}>清空</button>
      </div>
      <TodoList list={list} onDelete={deleteTodo} onToggleStatus={toggleTodoStatus} onUpdate={handleUpdateTodo} />
      <TodoFooter list={list} />
    </>
  );
}

export default App;
