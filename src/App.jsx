import { nanoid } from "nanoid";
import { useEffect, useRef, useState } from "react";
import Todo from "./components/Todo";
import Form from "./components/Form";
import FilterButton from "./components/FilterButton";
import { usePrevious } from "./components/CommonFunc";

const FILTER_MAP = {
  All: () => true,
  Active: (task) => !task.completed,
  Completed: (task) => task.completed,
}
const FILTER_NAMES = Object.keys(FILTER_MAP);


function App(props) {
  const [tasks, setTasks] = useState(props.tasks);
  const [filterBtn, setFilterBtn] = useState("All");

  function taskAdd(name) {
    const newTask = { id: `todo-${nanoid()}`, name, completed: false };
    setTasks([...tasks, newTask]);
  }

  function taskToggleCompleted(id) {
    const updatedTasks = tasks.map((task) => {
      if (id === task.id) {
        return { ...task, completed: !task.completed };
      }
      return task;
    })
    setTasks(updatedTasks);
  }

  function taskEdit(id, newName) {
    const updatedTasks = tasks.map((task) => {
      if (id === task.id) {
        return { ...task, name: newName };
      }
      return task;
    });
    setTasks(updatedTasks);
  }

  function taskDelete(id) {
    setTasks(tasks.filter((task) => id !== task.id));
  }

  const todoComponents = tasks.filter(FILTER_MAP[filterBtn]).map((task) => (
    <Todo 
      id={task.id} 
      name={task.name} 
      completed={task.completed} 
      key={task.id}
      taskToggleCompleted={taskToggleCompleted}
      taskEdit={taskEdit}
      taskDelete={taskDelete}
    />
  ));

  const filterBtnComponents = FILTER_NAMES.map((name) => (
    <FilterButton 
      key={name} 
      name={name} 
      isPressed={name === filterBtn} 
      setFilterBtn={setFilterBtn}
    />
  ));

  const tasksNoun = todoComponents.length === 1 ? "task" : "tasks";
  const headingText = `${todoComponents.length} ${tasksNoun} (✓: completed)`;  
  const listHeadingRef = useRef(null);
  const prevTaskLength = usePrevious(tasks.length);

  useEffect(() => {
    if (tasks.length < prevTaskLength) {
      listHeadingRef.current.focus();
    }
  }, [tasks.length, prevTaskLength]);

  return (
    <div className="todoapp stack-large">
      <h1>Simple Todo App</h1>
      <Form taskAdd={taskAdd} />
      <div className="filters btn-group stack-exception">{filterBtnComponents}</div>
      <h2 id="list-heading" tabIndex="-1" ref={listHeadingRef}>{headingText}</h2>
      <ul
        role="list"
        className="todo-list stack-large stack-exception"
        aria-labelledby="list-heading">
        {todoComponents}
      </ul>
    </div>
  );
}

export default App;