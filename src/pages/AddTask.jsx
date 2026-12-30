import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { addTask } from '../components/tasksSlice';

export default function AddTask() {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("moyenne");
  const [datefinal, setDatefinal] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const validateTitle = title.trim().length >= 3;
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateTitle) return;
    dispatch(addTask({ title, priority, datefinal }));
    navigate('/');
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>Nouvelle tâche</h2>
      <input
        type="text"
        placeholder="Titre..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />     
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
      <button type="submit" disabled={!validateTitle}>Enregistrer</button>
    </form>
  );
}