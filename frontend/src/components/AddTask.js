// import './Addtask.css'
// import React ,{useState}from 'react'
// import axios from 'axios'
// function Addtask(props) {
//     const [task,Settask] = useState("")
//     const addtask = () => {
//         if(task.trim() === ''){
//             return 
//         } else {
//             axios.post('http://localhost:8000/api/tasks' , {
//                 todo : task,
//                 isComplete : false
//             }).then(res => {
//                 Settask("")
//                 props.addTask(res.data)
//             }).catch(err => console.log(err))
//         }
//     }
//     return (
//         <div className = 'addtask'>
//             <input type='text' placeholder = 'Add Task . . .' value = {task} onChange = {event => Settask(event.target.value)}/>
//             <button onClick = {() => addtask()}>Add Task</button>
//         </div>
//     )
// }

// export default Addtask


import React, { useState } from "react";

function AddTask({ addTask }) {
  const [text, setText] = useState("");

  const handleSubmit = () => {
    if (!text) return;
    addTask(text);
    setText("");
  };

  return (
    <div>
      <h3>Add Task</h3>

      <input
        type="text"
        placeholder="Enter task"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button onClick={handleSubmit}>Save</button>
    </div>
  );
}

export default AddTask;