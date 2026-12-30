import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { updateTask } from '../components/tasksSlice';

export default function TaskDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const task = useSelector(state => state.tasks.tasks.find(t => t.id === Number(id)));

  const [title, setTitle] = useState(task ? task.title : "");
  const [priority, setPriority] = useState(task ? task.priority : "moyenne");
  const [datefinal, setDatefinal] = useState(task ? task.datefinal : "");

  if (!task) return <p>Tâche introuvable. <button onClick={() => navigate('/')}>Retour</button></p>;

  const handleSave = (e) => {
    e.preventDefault();
    dispatch(updateTask({ id: task.id, title, priority }));
    navigate('/');
  };

  return (
    <form className="form" onSubmit={handleSave}>
      <h2>Modifier la tâche</h2>
      <input value={title} onChange={(e) => setTitle(e.target.value)} required />
      <select value={priority} onChange={(e) => setPriority(e.target.value)}>
        <option value="basse">Basse</option>
        <option value="moyenne">Moyenne</option>
        <option value="haute">Haute</option>
      </select>
       <input
        type="date"
        value={datefinal}
        onChange={(e) => setDatefinal(e.target.value)}
      />
      <button type="submit">Mettre à jour</button>
    </form>
  );
}