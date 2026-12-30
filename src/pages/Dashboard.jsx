import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { toggleTask, deleteTask, setSearch, setFilter } from '../components/tasksSlice';
import TaskCard from '../components/TaskCard';

export default function Dashboard() {
  const dispatch = useDispatch();
  const { tasks, search, filter } = useSelector(state => state.tasks);

  useEffect(() => {
    document.title = `TaskFlow - ${tasks.length} tâches`;
  }, [tasks.length]);
  const delai = (task) => {
    const today = new Date();
    if (task.datefinal < today && !task.completed) {
      return '⚠️';
    }
    return null;
  };
  const filteredTasks = tasks
    .filter(t => filter === 'all' ? true : filter === 'active' ? !t.completed : t.completed)
    .filter(t => t.title.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => a.priority - b.priority);

  return (
    <div>
      <h2>Tableau de bord</h2>
      <div className="stats-grid">
        <div className="stat-card">
          <span className="stat-label">Total</span>
          <span className="stat-value">{tasks.length}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Terminées</span>
          <span className="stat-value success">{tasks.filter(t => t.completed).length}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">En cours</span>
          <span className="stat-value warning">{tasks.filter(t => !t.completed).length}</span>
        </div>
      </div>

      <div className="filters">
        <input
          type="text"
          placeholder="Rechercher..."
          value={search}
          onChange={(e) => dispatch(setSearch(e.target.value))}
        />
        <select value={filter} onChange={(e) => dispatch(setFilter(e.target.value))}>
          <option value="all">Toutes</option>
          <option value="active">En cours</option>
          <option value="completed">Terminées</option>
        </select>
      </div>

      <div className="task-list">
        {filteredTasks.map(task => (
          <TaskCard
            key={task.id}
            delai={delai(task)}
            task={task}
            onToggle={(id) => dispatch(toggleTask(id))}
            onDelete={(id) => dispatch(deleteTask(id))}
          />
        ))}
      </div>
    </div>
  );
}