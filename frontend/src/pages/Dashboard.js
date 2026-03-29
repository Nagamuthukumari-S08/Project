// import { useEffect, useState } from "react";
// import API from "../api/axios";
// import { useNavigate } from "react-router-dom";

// function Dashboard() {
//   const [tasks, setTasks] = useState([]);
//   const [title, setTitle] = useState("");
//   const [description, setDescription] = useState("");
//   const [editId, setEditId] = useState(null); // Track editing task
//   const navigate = useNavigate();

//   // Fetch Tasks
//   const fetchTasks = async () => {
//     try {
//       const res = await API.get("/tasks");
//       setTasks(res.data);
//     } catch (err) {
//       console.log(err);
//     }
//   };

//   useEffect(() => {
//     fetchTasks();
//   }, []);

//   // Add or Update Task
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       if (editId) {
//         // UPDATE
//         await API.put(`/tasks/${editId}`, { title, description });
//         setEditId(null);
//       } else {
//         // CREATE
//         await API.post("/tasks", { title, description });
//       }
//       setTitle("");
//       setDescription("");
//       fetchTasks();
//     } catch (err) {
//       console.log(err);
//     }
//   };

//   // Delete Task
//   const handleDelete = async (id) => {
//     try {
//       await API.delete(`/tasks/${id}`);
//       fetchTasks();
//     } catch (err) {
//       console.log(err);
//     }
//   };

//   // Edit Task
//   const handleEdit = (task) => {
//     setTitle(task.title);
//     setDescription(task.description);
//     setEditId(task._id);
//   };

//   // Logout
//   const handleLogout = () => {
//     localStorage.removeItem("token");
//     navigate("/");
//   };

//   return (
//     <div style={styles.container}>
//       {/* NAVBAR */}
//       <div style={styles.navbar}>
//         <h2>Task Dashboard</h2>
//         <button style={styles.logoutBtn} onClick={handleLogout}>
//           Logout
//         </button>
//       </div>

//       {/* ADD / EDIT TASK CARD */}
//       <div style={styles.card}>
//         <h3>{editId ? "Edit Task" : "Add New Task"}</h3>
//         <form onSubmit={handleSubmit} style={styles.form}>
//           <input
//             style={styles.input}
//             placeholder="Task Title"
//             value={title}
//             onChange={(e) => setTitle(e.target.value)}
//             required
//           />
//           <input
//             style={styles.input}
//             placeholder="Task Description"
//             value={description}
//             onChange={(e) => setDescription(e.target.value)}
//             required
//           />
//           <button style={styles.addBtn}>
//             {editId ? "Update Task" : "Add Task"}
//           </button>
//           {editId && (
//             <button
//               type="button"
//               style={{
//                 ...styles.addBtn,
//                 background: "#ef4444",
//                 marginTop: "5px",
//               }}
//               onClick={() => {
//                 setEditId(null);
//                 setTitle("");
//                 setDescription("");
//               }}
//             >
//               Cancel Edit
//             </button>
//           )}
//         </form>
//       </div>

//       {/* TASK LIST */}
//       <div style={styles.taskGrid}>
//         {tasks.length === 0 ? (
//           <p>No Tasks Found</p>
//         ) : (
//           tasks.map((task) => (
//             <div key={task._id} style={styles.taskCard}>
//               <h4>{task.title}</h4>
//               <p>{task.description}</p>
//               <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
//                 <button style={styles.editBtn} onClick={() => handleEdit(task)}>
//                   Edit
//                 </button>
//                 <button
//                   style={styles.deleteBtn}
//                   onClick={() => handleDelete(task._id)}
//                 >
//                   Delete
//                 </button>
//               </div>
//             </div>
//           ))
//         )}
//       </div>
//     </div>
//   );
// }

// export default Dashboard;

// import React, { useState } from "react";
// import AddTask from "../components/AddTask";
// import UpdateTask from "../components/UpdateTask";
// import DeleteTask from "../components/DeleteTask";

// function Dashboard() {
//   const [tasks, setTasks] = useState([]);
//   const [showAdd, setShowAdd] = useState(false);
//   const [editTask, setEditTask] = useState(null);

//   // ADD TASK
//   const addTask = (task) => {
//     setTasks([...tasks, { id: Date.now(), text: task }]);
//     setShowAdd(false);
//   };

//   // DELETE TASK
//   const deleteTask = (id) => {
//     setTasks(tasks.filter((t) => t.id !== id));
//   };

//   // UPDATE TASK
//   const updateTask = (id, newText) => {
//     setTasks(tasks.map((t) => (t.id === id ? { ...t, text: newText } : t)));
//     setEditTask(null);
//   };

//   return (
//     <div style={{ padding: "20px" }}>
//       <h2>Todo Dashboard</h2>

//       <button onClick={() => setShowAdd(true)}>Add Task</button>

//       {/* ADD COMPONENT */}
//       {showAdd && <AddTask addTask={addTask} />}

//       {/* UPDATE COMPONENT */}
//       {editTask && <UpdateTask task={editTask} updateTask={updateTask} />}

//       <ul>
//         {tasks.map((task) => (
//           <li key={task.id}>
//             {task.text}

//             <button onClick={() => setEditTask(task)}>Update</button>

//             <DeleteTask id={task.id} deleteTask={deleteTask} />
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// export default Dashboard;

// /* ================= STYLES ================= */

// const styles = {
//   container: {
//     minHeight: "100vh",
//     background: "#f3f4f6",
//     fontFamily: "Arial, sans-serif",
//   },
//   navbar: {
//     background: "#4f46e5",
//     color: "white",
//     padding: "15px 30px",
//     display: "flex",
//     justifyContent: "space-between",
//     alignItems: "center",
//   },
//   logoutBtn: {
//     background: "#ef4444",
//     border: "none",
//     padding: "8px 14px",
//     color: "white",
//     borderRadius: "6px",
//     cursor: "pointer",
//   },
//   card: {
//     background: "white",
//     margin: "30px auto",
//     padding: "25px",
//     width: "400px",
//     borderRadius: "10px",
//     boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
//   },
//   form: { display: "flex", flexDirection: "column", gap: "12px" },
//   input: { padding: "10px", borderRadius: "6px", border: "1px solid #ccc" },
//   addBtn: {
//     background: "#4f46e5",
//     color: "white",
//     border: "none",
//     padding: "10px",
//     borderRadius: "6px",
//     cursor: "pointer",
//   },
//   taskGrid: {
//     display: "grid",
//     gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
//     gap: "20px",
//     padding: "20px 40px",
//   },
//   taskCard: {
//     background: "white",
//     padding: "20px",
//     borderRadius: "10px",
//     boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
//   },
//   editBtn: {
//     background: "#fbbf24",
//     border: "none",
//     padding: "6px 12px",
//     borderRadius: "6px",
//     cursor: "pointer",
//     color: "white",
//   },
//   deleteBtn: {
//     background: "#ef4444",
//     border: "none",
//     padding: "6px 12px",
//     borderRadius: "6px",
//     cursor: "pointer",
//     color: "white",
//   },
// };


// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";

// import { addtask } from "../components/Addtask";
// import { Updatetask } from "../components/Updatetask";
// // import { deleteTask } from "../components/DeleteTask";
// import API from "../api/axios";

// export default function Dashboard() {
//   const [tasks, setTasks] = useState([]);
//   const [title, setTitle] = useState("");
//   const [description, setDescription] = useState("");
//   const [editId, setEditId] = useState(null);
//   const navigate = useNavigate();

//   const fetchTasks = async () => {
//     const res = await API.get("/tasks");
//     setTasks(res.data);
//   };

//   useEffect(() => {
//     fetchTasks();
//   }, []);

//   // Called when clicking "Add" or "Update"
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       if (editId) {
//         const updated = await updateTask(editId, { title, description });
//         setTasks(tasks.map((t) => (t._id === editId ? updated : t)));
//         setEditId(null);
//       } else {
//         const created = await addTask({ title, description });
//         setTasks([created, ...tasks]);
//       }
//       setTitle("");
//       setDescription("");
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   const handleDelete = async (id) => {
//     try {
//       await deleteTask(id);
//       setTasks(tasks.filter((t) => t._id !== id));
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   const handleEdit = (task) => {
//     setTitle(task.title);
//     setDescription(task.description);
//     setEditId(task._id);
//   };

//   const handleLogout = () => {
//     localStorage.removeItem("token");
//     navigate("/");
//   };

//   return (
//     <div style={styles.container}>
//       <div style={styles.navbar}>
//         <h2>Dashboard</h2>
//         <button onClick={handleLogout} style={styles.logoutBtn}>Logout</button>
//       </div>

//       {/* Add / Update Form */}
//       <div style={styles.card}>
//         <h3>{editId ? "Edit Task" : "Add Task"}</h3>
//         <form onSubmit={handleSubmit} style={styles.form}>
//           <input
//             placeholder="Title"
//             value={title}
//             onChange={(e) => setTitle(e.target.value)}
//             required
//           />
//           <input
//             placeholder="Description"
//             value={description}
//             onChange={(e) => setDescription(e.target.value)}
//             required
//           />
//           <button>{editId ? "Update" : "Add"}</button>
//         </form>
//       </div>

//       {/* Task List */}
//       <div style={styles.taskGrid}>
//         {tasks.map((t) => (
//           <div key={t._id} style={styles.taskCard}>
//             <h4>{t.title}</h4>
//             <p>{t.description}</p>
//             <div style={{ display: "flex", gap: "10px" }}>
//               <button onClick={() => handleEdit(t)} style={styles.editBtn}>Edit</button>
//               <button onClick={() => handleDelete(t._id)} style={styles.deleteBtn}>Delete</button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// const styles = {
//   container: {
//     minHeight: "100vh",
//     background: "#f3f4f6",
//     fontFamily: "Arial, sans-serif",
//   },
//   navbar: {
//     background: "#4f46e5",
//     color: "white",
//     padding: "15px 30px",
//     display: "flex",
//     justifyContent: "space-between",
//     alignItems: "center",
//   },
//   logoutBtn: {
//     background: "#ef4444",
//     border: "none",
//     padding: "8px 14px",
//     color: "white",
//     borderRadius: "6px",
//     cursor: "pointer",
//   },
//   card: {
//     background: "white",
//     margin: "30px auto",
//     padding: "25px",
//     width: "400px",
//     borderRadius: "10px",
//     boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
//   },
//   form: { display: "flex", flexDirection: "column", gap: "12px" },
//   input: { padding: "10px", borderRadius: "6px", border: "1px solid #ccc" },
//   addBtn: {
//     background: "#4f46e5",
//     color: "white",
//     border: "none",
//     padding: "10px",
//     borderRadius: "6px",
//     cursor: "pointer",
//   },
//   taskGrid: {
//     display: "grid",
//     gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
//     gap: "20px",
//     padding: "20px 40px",
//   },
//   taskCard: {
//     background: "white",
//     padding: "20px",
//     borderRadius: "10px",
//     boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
//   },
//   editBtn: {
//     background: "#fbbf24",
//     border: "none",
//     padding: "6px 12px",
//     borderRadius: "6px",
//     cursor: "pointer",
//     color: "white",
//   },
//   deleteBtn: {
//     background: "#ef4444",
//     border: "none",
//     padding: "6px 12px",
//     borderRadius: "6px",
//     cursor: "pointer",
//     color: "white",
//   },
// };

import React, { useState } from "react";
import AddTask from "../components/AddTask";
import UpdateTask from "../components/UpdateTask";
import DeleteTask from "../components/DeleteTask";

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [showAdd, setShowAdd] = useState(false);
  const [editTask, setEditTask] = useState(null);

  // ADD TASK
  const addTask = (task) => {
    setTasks([...tasks, { id: Date.now(), text: task }]);
    setShowAdd(false);
  };

  // DELETE TASK
  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  // UPDATE TASK
  const updateTask = (id, newText) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, text: newText } : t)));
    setEditTask(null);
  };

  return (
    <div style={styles.container}>
      {/* NAVBAR */}
      <div style={styles.navbar}>
        <h2>Todo Dashboard</h2>
        <button style={styles.logoutBtn}>Logout</button>
      </div>

      {/* ADD BUTTON CARD */}
      <div style={styles.card}>
        <button style={styles.addBtn} onClick={() => setShowAdd(!showAdd)}>
          {showAdd ? "Close" : "Add Task"}
        </button>

        {showAdd && <AddTask addTask={addTask} />}
        {editTask && <UpdateTask task={editTask} updateTask={updateTask} />}
      </div>

      {/* TASK LIST */}
      <div style={styles.taskGrid}>
        {tasks.length === 0 ? (
          <p>No tasks added yet...</p>
        ) : (
          tasks.map((task) => (
            <div key={task.id} style={styles.taskCard}>
              <h3>{task.text}</h3>

              <div style={{ display: "flex", gap: "10px" }}>
                <button
                  style={styles.editBtn}
                  onClick={() => setEditTask(task)}
                >
                  Update
                </button>

                <DeleteTask
                  id={task.id}
                  deleteTask={deleteTask}
                  style={styles.deleteBtn}
                />
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Dashboard;

/* ================= STYLES ================= */

const styles = {
  container: {
    minHeight: "100vh",
    background: "#f3f4f6",
    fontFamily: "Arial, sans-serif",
  },

  navbar: {
    background: "#4f46e5",
    color: "white",
    padding: "15px 30px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },

  logoutBtn: {
    background: "#ef4444",
    border: "none",
    padding: "8px 14px",
    color: "white",
    borderRadius: "6px",
    cursor: "pointer",
  },

  card: {
    background: "white",
    margin: "30px auto",
    padding: "25px",
    width: "400px",
    borderRadius: "10px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
    textAlign: "center",
  },

  addBtn: {
    background: "#4f46e5",
    color: "white",
    border: "none",
    padding: "10px 20px",
    borderRadius: "6px",
    cursor: "pointer",
    marginBottom: "15px",
  },

  taskGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "20px",
    padding: "20px 40px",
  },

  taskCard: {
    background: "white",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  },

  editBtn: {
    background: "#fbbf24",
    border: "none",
    padding: "6px 12px",
    borderRadius: "6px",
    cursor: "pointer",
    color: "white",
  },

  deleteBtn: {
    background: "#ef4444",
    border: "none",
    padding: "6px 12px",
    borderRadius: "6px",
    cursor: "pointer",
    color: "white",
  },
};