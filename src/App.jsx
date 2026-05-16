import { useState, useRef } from "react";
import "./App.css";

function App() {
  const [todoList, setTodoList] = useState([]);
  const [currentTask, setCurrentTask] = useState("");
  const inputRef = useRef(null);

  function addTask() {
    setTodoList([...todoList, { task: currentTask, completed: false }]);
    setCurrentTask("");
    inputRef.current.value = "";
  }
  function deleteTask(taskToDelete) {
    setTodoList(todoList.filter((task) => task.task !== taskToDelete));
  }
  function completeTask(taskToComplete) {
    setTodoList(
      todoList.map((task) =>
        task.task === taskToComplete
          ? { task: taskToComplete, completed: true }
          : { task: task.task, completed: task.completed ? true : false },
      ),
    );
  }
  return (
    <div>
      <h1>Todo List</h1>
      <input
        ref={inputRef}
        type='text'
        className='inputA'
        onKeyDown={(event) => {
          if (event.key === "Enter") {
            addTask();
          }
        }}
        onChange={(event) => setCurrentTask(event.target.value)}
        value={currentTask}
        placeholder='Task...'
      />
      <button onClick={addTask}>Add Task</button>
      <hr />
      <ul>
        {todoList.map((value, key) => (
          <div className='task'>
            <li key={key}>{value.task}</li>
            <button onClick={() => completeTask(value.task)}>
              Complete Task
            </button>
            <button onClick={() => deleteTask(value.task)}>Delete Task</button>
            {value.completed ? (
              <h3>Task Completed</h3>
            ) : (
              <h3>Task Not Completed</h3>
            )}
          </div>
        ))}
      </ul>
    </div>
  );
}

export default App;
