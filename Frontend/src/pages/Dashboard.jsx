import { useEffect, useState } from "react";
import API from "../api/api";

function Dashboard() {

  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const loadTasks = async () => {
    const res = await API.get("/tasks");
    setTasks(res.data);
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const createTask = async () => {

    await API.post("/tasks", {
      title,
      description
    });

    setTitle("");
    setDescription("");

    loadTasks();
  };

  const deleteTask = async (id) => {
    try {
      await API.delete(`/tasks/${id}`);
      loadTasks();
    } catch {
      alert("Only admin can delete tasks");
    }
  };

  return (
    <div>

      <h2>Dashboard</h2>

      <h3>Create Task</h3>

      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <br /><br />

      <input
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <br /><br />

      <button onClick={createTask}>Create Task</button>

      <h3>Your Tasks</h3>

      {tasks.map((task) => (
        <div key={task.id} style={{border:"1px solid #ccc", padding:"10px", margin:"10px"}}>

          <b>{task.title}</b>

          <p>{task.description}</p>

          <button onClick={() => deleteTask(task.id)}>
            Delete
          </button>

        </div>
      ))}

    </div>
  );
}

export default Dashboard;