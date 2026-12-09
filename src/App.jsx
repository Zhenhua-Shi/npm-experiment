import { nanoid } from "nanoid";
import { useEffect, useRef, useState } from "react";
import Todo from "./components/Todo";                     // Default export
import Form from "./components/Form";
import FilterButton from "./components/FilterButton";
import { usePrevious } from "./components/CommonFunc";    // Named export

// Named exports: suitable for a library of functions, multiple exports per file are allowed
// Default exports: when a module only does one main thing, only one export per file, 
// suitable for single component, class, or standalone helper

// Note that a single file can have one default export along with multiple named exports: 
// import mainFunc, { helperA, helperB } from './file.js'

// useState: track and update certain object, variable, element, etc. Syntax: [current, update] = useState(initial)
// useEffect: takes a function as an argument and runs it after rendering (side-effects)
// useRef: store references to target specific DOM elements
// add ref={editButtonRef} to element will link reference to the DOM element, but only after rendering

// Updating value={newName} via useState's setter function (e.g., setNewName('abc')) triggers a re-render, 
// React will automatically update the DOM element's .value property


// values of FILTER_MAP are booleans (true or false) which allows filtering the tasks
const FILTER_MAP = {
  All: () => true,
  Active: (task) => !task.completed,
  Completed: (task) => task.completed,
}
const FILTER_NAMES = Object.keys(FILTER_MAP);           // ['All', 'Active', 'Completed']


function App(props) {
  const [tasks, setTasks] = useState(props.tasks);      // track tasks, triggers re-render whenever tasks changes via setTasks
  const [filterBtn, setFilterBtn] = useState("All");    // track filter button, with initial value "All"

  function taskAdd(name) {
    const newTask = { id: `todo-${nanoid()}`, name, completed: false };   // key or value can be omitted if they are the same
    setTasks([...tasks, newTask]);    // spread operator copies existing array and append new item
  }

  function taskToggleCompleted(id) {
    const updatedTasks = tasks.map((task) => {
      if (id === task.id) {
        return { ...task, completed: !task.completed }; // return task with value of "completed" attribute overwritten (toggled)
      }
      return task;  // return the original task
    })
    setTasks(updatedTasks);
  }

  function taskEdit(id, newName) {
    const updatedTasks = tasks.map((task) => {
      if (id === task.id) {
        return { ...task, name: newName };  // return task with a new name, overwritten similarly as { ...task, completed: !task.completed }
      }
      return task;
    });
    setTasks(updatedTasks);
  }

  function taskDelete(id) {
    setTasks(tasks.filter((task) => id !== task.id));   // task with the provided id is filtered out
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
  const listHeadingRef = useRef(null);                  // reference to <h2> element via ref attribute
  const prevTaskLength = usePrevious(tasks.length);

  useEffect(() => {
    if (tasks.length < prevTaskLength) {
      listHeadingRef.current.focus();
    }
  }, [tasks.length, prevTaskLength]);   // the logic of useEffect depends on both tasks.length and prevTaskLength

  // tabindex="-1" makes heading element focusable
  // className="todoapp stack-large" will create two class names for the same element (for CSS manipulation)
  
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