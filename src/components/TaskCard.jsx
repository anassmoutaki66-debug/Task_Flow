import { Link } from 'react-router-dom';

function TaskCard({ task, onToggle, onDelete, delai }) {
  return (
    <div className={`task-card ${task.completed ? 'done' : ''}`}>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id)}
      />
      <span className="task-title">{task.title}  
        {delai && <span className="task-delai">{delai}</span>}  
      </span>
      <span className={`badge ${task.priority}`}>{task.priority}</span>
      <button className="delete-btn" onClick={() => onDelete(task.id)}>🗑️</button>
        <Link to={`/task/${task.id}`} className="edit-btn">✏️</Link>
    </div>
  );
}
export default TaskCard;