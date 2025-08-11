import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  tasks: [],
  filter: 'all', // 'all', 'done', 'notDone'
};

const todoSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    addTask: (state, action) => {
      const newTask = {
        id: Date.now(),
        description: action.payload,
        isDone: false,
      };
      state.tasks.push(newTask);
    },
    toggleTask: (state, action) => {
      const task = state.tasks.find(task => task.id === action.payload);
      if (task) {
        task.isDone = !task.isDone;
      }
    },
    editTask: (state, action) => {
      const { id, description } = action.payload;
      const task = state.tasks.find(task => task.id === id);
      if (task) {
        task.description = description;
      }
    },
    deleteTask: (state, action) => {
      state.tasks = state.tasks.filter(task => task.id !== action.payload);
    },
    setFilter: (state, action) => {
      state.filter = action.payload;
    },
  },
});

export const { addTask, toggleTask, editTask, deleteTask, setFilter } = todoSlice.actions;

export const selectTasks = (state) => state.todos.tasks;
export const selectFilter = (state) => state.todos.filter;
export const selectFilteredTasks = (state) => {
  const tasks = state.todos.tasks;
  const filter = state.todos.filter;
  
  switch (filter) {
    case 'done':
      return tasks.filter(task => task.isDone);
    case 'notDone':
      return tasks.filter(task => !task.isDone);
    default:
      return tasks;
  }
};

export default todoSlice.reducer;
