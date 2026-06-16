export default function TodoFooter({ list }) {
  return <>
    <div className="todo-footer">
      <p>当前任务数量：{list.length}</p>
      <p>未完成任务数量：{list.filter((item) => !item.status).length}</p>
    </div>
  </>;
}
