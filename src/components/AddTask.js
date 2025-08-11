import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTask } from '../store/todoSlice';
import './AddTask.css';

const AddTask = () => {
  const [description, setDescription] = useState('');
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (description.trim()) {
      dispatch(addTask(description.trim()));
      setDescription('');
    }
  };

  return (
    <div className="add-task">
      <h2>Ajouter une nouvelle tâche</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Entrez la description de la tâche..."
          className="task-input"
        />
        <button type="submit" className="add-button">
          Ajouter
        </button>
      </form>
    </div>
  );
};

export default AddTask;
