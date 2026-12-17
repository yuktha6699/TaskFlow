
import { useEffect, useState } from "react";
import axios from "axios";
import TaskCard from "../components/TaskCard";

function Completed() {
  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/tasks"
      );

      setTasks(response.data.filter(task => task.completed));
    } catch (error) {
      console.error("Error fetching completed tasks:", error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const deleteTask = async (id) => {
    try {
      await axios.delete(
        `http://localhost:5000/api/tasks/${id}`
      );
      fetchTasks();
    } catch (error) {
      console.error("Error deleting task:", error);
    }
  };

  return (
    <div className="tasks-page">
      <h1>Completed Tasks</h1>
      <p>Here are the tasks you have finished.</p>

      {tasks.length === 0 ? (
        <p>No completed tasks yet. Keep going!</p>
      ) : (
        tasks.map(task => (
          <TaskCard
            key={task._id}
            task={task}
            onComplete={() => {}}
            onDelete={deleteTask}
          />
        ))
      )}
    </div>
  );
}

export default Completed;
