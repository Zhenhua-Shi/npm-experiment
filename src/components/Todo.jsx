import { useEffect, useRef, useState } from "react";
import { usePrevious } from "./CommonFunc";

function Todo(props) {
  const [isEditing, setEditing] = useState(false);  // track if Editing is active
  const [newName, setNewName] = useState("");       // track user input from editingTemplate
  const editFieldRef = useRef(null);                // store a reference to edit field
  const editButtonRef = useRef(null);               // store a reference to edit button
  const wasEditing = usePrevious(isEditing);        // track previous value of isEditing

  function handleChange(e) {
    setNewName(e.target.value);
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (newName === "") {
      alert("New name can not be empty!")
      return;
    }
    props.taskEdit(props.id, newName);
    setNewName("");
    setEditing(false);
  }

  const editingTemplate = (
    <form className="stack-small" onSubmit={handleSubmit}>
      <div className="form-group">
        <label className="todo-label" htmlFor={props.id}>New name for {props.name}</label>
        <input 
          id={props.id}
          className="todo-text"
          type="text"
          value={newName}           // This will keep HTML page updated
          onChange={handleChange}
          ref={editFieldRef}
        />
      </div>

      <div className="btn-group">
        <button type="button" className="btn todo-cancel" onClick={() => setEditing(false)}>
          Cancel
          <span className="visually-hidden">renaming {props.name}</span>
        </button>

        <button type="submit" className="btn btn__primary todo-edit">
          Save
          <span className="visually-hidden">new name for {props.name}</span>
        </button>
      </div>
    </form>
  );

  const viewTemplate = (
    <div className="stack-small">
      <div className="c-cb">
        <input
          id={props.id}
          type="checkbox"
          defaultChecked={props.completed}
          onChange={() => props.taskToggleCompleted(props.id)}
        />
        <label className="todo-label" htmlFor={props.id}>{props.name}</label>
      </div>

      <div className="btn-group">
        <button 
          type="button" 
          className="btn"
          onClick={() => setEditing(true)}
          ref={editButtonRef}>
          Edit <span className="visually-hidden">{props.name}</span>
        </button>

        <button
          type="button"
          className="btn btn__danger"
          onClick={() => props.taskDelete(props.id)}>
          Delete <span className="visually-hidden">{props.name}</span>
        </button>
      </div>
    </div>
  );

  // console.log(editButtonRef.current);
  // runs side effect after rendering, perfect for assistive technology focus management
  // second list of arguments let useEffect() only run when any argument changes

  useEffect(() => {
    if (!wasEditing && isEditing) {
      editFieldRef.current.focus();   // focus on the editing field
    } else if (wasEditing && !isEditing) {
      editButtonRef.current.focus();  // focus back on Edit button
    }
  }, [wasEditing, isEditing]);  // the logic of useEffect depends on both wasEditing and isEditing

  return <li className="todo">{isEditing ? editingTemplate : viewTemplate}</li>;
}

export default Todo;
