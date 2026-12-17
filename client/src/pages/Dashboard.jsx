
import { useEffect, useState } from "react";
import axios from "axios";
import {
  CheckCircle,
  Clock,
  ListTodo,
  TrendingUp
} from "lucide-react";

function Dashboard() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/api/tasks"
        );
        setTasks(response.data);
      } catch (error) {
        console.error("Error fetching tasks:", error);
      }
    };

    fetchTasks();
  }, []);

  const total = tasks.length;
  const completed = tasks.filter(task => task.completed).length;
  const pending = total - completed;

  const productivity = total > 0
    ? Math.round((completed / total) * 100)
    : 0;

  const stats = [
    { title: "Total Tasks", value: total, icon: <ListTodo /> },
    { title: "Completed", value: completed, icon: <CheckCircle /> },
    { title: "Pending", value: pending, icon: <Clock /> },
    { title: "Productivity", value: `${productivity}%`, icon: <TrendingUp /> }
  ];

  return (
    <div className="dashboard">
      <div className="welcome">
        <h1>Welcome to TaskFlow!</h1>
        <p>Manage your work and achieve your goals.</p>
      </div>

      <div className="stats-grid">
        {stats.map((item, index) => (
          <div className="stat-card" key={index}>
            <div className="stat-icon">{item.icon}</div>
            <p>{item.title}</p>
            <h2>{item.value}</h2>
          </div>
        ))}
      </div>

      <div className="recent-tasks">
        <h2>Your Workspace</h2>
        <p>You have {pending} pending tasks and {completed} completed tasks.</p>
      </div>
    </div>
  );
}

export default Dashboard;
