
import { LayoutDashboard, ListTodo, PlusCircle, CheckCircle, Settings } from "lucide-react";

function Sidebar() {
  return (
    <div className="sidebar">
      <h2>TaskFlow</h2>

      <p className="menu-title">MENU</p>

      <a href="/" className="active">
        <LayoutDashboard size={20} />
        Dashboard
      </a>

      <a href="/tasks">
        <ListTodo size={20} />
        My Tasks
      </a>

      <a href="/add-task">
        <PlusCircle size={20} />
        Add Task
      </a>

      <a href="/completed">
        <CheckCircle size={20} />
        Completed
      </a>

      <a href="/settings">
        <Settings size={20} />
        Settings
      </a>
    </div>
  );
}

export default Sidebar;
