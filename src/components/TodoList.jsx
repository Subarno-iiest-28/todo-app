import TodoItem from "./TodoItem";

function TodoList({ tasks, setTasks, dark }) {
  return (
    <div>
      {tasks.map((task) => (
        <TodoItem key={task.id} task={task} tasks={tasks} setTasks={setTasks} dark={dark}/>
      ))}
    </div>
  );
}

export default TodoList;