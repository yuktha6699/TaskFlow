
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";
import TaskCard from "../components/TaskCard";

function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const location = useLocation();
  const search = location.state?.search || "";

  const fetchTasks = async () => {
    try {
      setError("");

      const response = await axios.get(
        "http://localhost:5000/api/tasks"
      );

      setTasks(response.data);
    } catch (error) {
      console.error("Error fetching tasks:", error);
      setError("Unable to load tasks. Please check your server connection.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const completeTask = async (id) => {
    try {
      await axios.put(`http://localhost:5000/api/tasks/${id}`, {
        completed: true
      });

      await fetchTasks();
    } catch (error) {
      console.error("Error completing task:", error);
      alert("Unable to complete task. Please try again.");
    }
  };

  const deleteTask = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/tasks/${id}`);

      await fetchTasks();
    } catch (error) {
      console.error("Error deleting task:", error);
      alert("Unable to delete task. Please try again.");
    }
  };

  const filteredTasks = tasks.filter(task =>
    task.title.toLowerCase().includes(search.toLowerCase()) ||
    (task.description || "").toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return <p>Loading tasks...</p>;
  }

  if (error) {
    return (
      <div className="tasks-page">
        <h1>My Tasks</h1>
        <p>{error}</p>
        <button onClick={fetchTasks}>Try Again</button>
      </div>
    );
  }

  return (
    <div className="tasks-page">
      <h1>My Tasks</h1>
      <p>Manage all your tasks in one place.</p>

      {filteredTasks.length === 0 ? (
        <p>No matching tasks found.</p>
      ) : (
        filteredTasks.map(task => (
          <TaskCard
            key={task._id}
            task={task}
            onComplete={completeTask}
            onDelete={deleteTask}
          />
        ))
      )}
    </div>
  );
}

export default Tasks;
