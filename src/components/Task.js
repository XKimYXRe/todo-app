import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { toggleTask, editTask, deleteTask } from '../store/todoSlice';
import './Task.css';

const Task = ({ task }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editDescription, setEditDescription] = useState(task.description);
  const dispatch = useDispatch();

  const handleToggle = () => {
    dispatch(toggleTask(task.id));
  };

  const handleEdit = () => {
    if (editDescription.trim()) {
      dispatch(editTask({ id: task.id, description: editDescription.trim() }));
      setIsEditing(false);
    }
  };

  const handleDelete = () => {
    dispatch(deleteTask(task.id));
  };

  const handleCancelEdit = () => {
    setEditDescription(task.description);
    setIsEditing(false);
  };

  return (
    <div className={`task ${task.isDone ? 'completed' : ''}`}>
      {isEditing ? (
        <div className="task-edit">
          <input
            type="text"
            value={editDescription}
            onChange={(e) => setEditDescription(e.target.value)}
            className="edit-input"
            autoFocus
          />
          <button onClick={handleEdit} className="save-button">
            Sauvegarder
          </button>
          <button onClick={handleCancelEdit} className="cancel-button">
            Annuler
          </button>
        </div>
      ) : (
        <div className="task-content">
          <input
            type="checkbox"
            checked={task.isDone}
            onChange={handleToggle}
            className="task-checkbox"
          />
          <span className="task-description">{task.description}</span>
          <div className="task-actions">
            <button onClick={() => setIsEditing(true)} className="edit-button">
              Modifier
            </button>
            <button onClick={handleDelete} className="delete-button">
              Supprimer
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Task;
