import React from 'react';
import { Provider } from 'react-redux';
import { store } from './store/store';
import AddTask from './components/AddTask';
import ListTask from './components/ListTask';
import './App.css';

function App() {
  return (
    <Provider store={store}>
      <div className="App">
        <header className="App-header">
          <h1>📝 Application ToDo avec Redux</h1>
          <p>Gérez vos tâches avec facilité !</p>
        </header>
        <main className="App-main">
          <AddTask />
          <ListTask />
        </main>
      </div>
    </Provider>
  );
}

export default App;
