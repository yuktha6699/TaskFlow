
import { CalendarDays, CheckCircle, Trash2 } from "lucide-react";

function TaskCard({ task, onComplete, onDelete }) {
  return (
    <div className="task-card">
      <div className="task-info">
        <h3>
          {task.title}

          {task.completed && (
            <span
              style={{
                color: "green",
                fontSize: "14px",
                marginLeft: "10px"
              }}
            >
              ✓ Completed
            </span>
          )}
        </h3>

        <p>{task.description}</p>

        <div className="task-meta">
          <span className={`priority ${task.priority?.toLowerCase()}`}>
            {task.priority}
          </span>

          <span>
            <CalendarDays size={15} />
            {task.dueDate
              ? new Date(task.dueDate).toLocaleDateString()
              : "No due date"}
          </span>
        </div>
      </div>

      <div className="task-actions">
        {!task.completed && (
          <button
            onClick={() => onComplete(task._id)}
            title="Mark as completed"
          >
            <CheckCircle size={18} />
          </button>
        )}

        <button
          onClick={() => onDelete(task._id)}
          title="Delete task"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  );
}

export default TaskCard;
