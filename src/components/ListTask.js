import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { selectFilteredTasks, selectFilter, setFilter } from '../store/todoSlice';
import Task from './Task';
import './ListTask.css';

const ListTask = () => {
  const tasks = useSelector(selectFilteredTasks);
  const currentFilter = useSelector(selectFilter);
  const dispatch = useDispatch();

  const handleFilterChange = (filter) => {
    dispatch(setFilter(filter));
  };

  return (
    <div className="list-task">
      <div className="filter-section">
        <h3>Filtrer les tâches :</h3>
        <div className="filter-buttons">
          <button
            className={`filter-button ${currentFilter === 'all' ? 'active' : ''}`}
            onClick={() => handleFilterChange('all')}
          >
            Toutes
          </button>
          <button
            className={`filter-button ${currentFilter === 'notDone' ? 'active' : ''}`}
            onClick={() => handleFilterChange('notDone')}
          >
            À faire
          </button>
          <button
            className={`filter-button ${currentFilter === 'done' ? 'active' : ''}`}
            onClick={() => handleFilterChange('done')}
          >
            Terminées
          </button>
        </div>
      </div>

      <div className="tasks-list">
        {tasks.length === 0 ? (
          <p className="no-tasks">
            {currentFilter === 'all' 
              ? 'Aucune tâche pour le moment. Ajoutez votre première tâche !'
              : currentFilter === 'done'
              ? 'Aucune tâche terminée.'
              : 'Aucune tâche à faire.'
            }
          </p>
        ) : (
          tasks.map(task => (
            <Task key={task.id} task={task} />
          ))
        )}
      </div>
    </div>
  );
};

export default ListTask;
