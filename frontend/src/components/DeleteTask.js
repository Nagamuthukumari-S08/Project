import React from "react";

function DeleteTask({ id, deleteTask }) {
  return <button onClick={() => deleteTask(id)}>Delete</button>;
}

export default DeleteTask;
