import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  tasks: [
    { id: 1, title: "Réviser React", completed: false, priority: "haute", datefinal: new Date("2024-06-30") },
    { id: 2, title: "Installer Redux", completed: true, priority: "basse", datefinal: new Date("2027-06-15") },
    { id: 3, title: "Créer une nouvelle tâche", completed: false, priority: "moyenne", datefinal: new Date("2024-07-01") },
    { id: 4, title: "Mettre à jour la documentation", completed: false, priority: "haute", datefinal: new Date("2024-06-20") },
    { id: 5, title: "Optimiser les performances", completed: true, priority: "moyenne", datefinal: new Date("2024-06-10") },
    { id: 6, title: "Corriger les bugs", completed: false, priority: "haute", datefinal: new Date("2024-06-25") },
  ],
  search: "",
  filter: "all"
};

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    addTask: (state, action) => {
      state.tasks.push({ ...action.payload, id: Date.now(), completed: false });
    },
    toggleTask: (state, action) => {
      const task = state.tasks.find(t => t.id === action.payload);
      if (task) task.completed = !task.completed;
    },
    deleteTask: (state, action) => {
      state.tasks = state.tasks.filter(t => t.id !== action.payload);
    },
    updateTask: (state, action) => {
      const { id, title, priority, datefinal } = action.payload;
      const task = state.tasks.find(t => t.id === id);
      if (task) { task.title = title; task.priority = priority; task.datefinal = datefinal; }
    },
    setSearch: (state, action) => { state.search = action.payload; },
    setFilter: (state, action) => { state.filter = action.payload; }
  }
});

export const { addTask, toggleTask, deleteTask, updateTask, setSearch, setFilter } = tasksSlice.actions;
export default tasksSlice.reducer;