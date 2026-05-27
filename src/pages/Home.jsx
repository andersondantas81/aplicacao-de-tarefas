import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { TaskContext } from '../context/TaskContext';

const Home = () => {
  const { tasks, removeTask, toggleTaskStatus } = useContext(TaskContext);

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <img src="/icon.svg" alt="Icone" style={{ width: '40px', height: '40px' }} />
        <h1>Gerenciador de Tarefas</h1>
      </div>
      <Link to="/add-task" style={{ display: 'inline-block', marginBottom: '20px', padding: '10px 15px', backgroundColor: '#007bff', color: '#fff', textDecoration: 'none', borderRadius: '5px' }}>
        + Adicionar Nova Tarefa
      </Link>

      {tasks.length === 0 ? (
        <p>Nenhuma tarefa cadastrada. Comece adicionando uma!</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {tasks.map(task => (
            <li key={task.id} style={{ border: '1px solid #ccc', padding: '15px', marginBottom: '10px', borderRadius: '5px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: task.completed ? '#f8f9fa' : '#fff' }}>
              <div style={{ textDecoration: task.completed ? 'line-through' : 'none', color: task.completed ? '#6c757d' : '#000' }}>
                <h3 style={{ margin: '0 0 5px 0' }}>{task.title}</h3>
                <p style={{ margin: 0, fontSize: '14px' }}>{task.description}</p>
              </div>
              <div>
                <button onClick={() => toggleTaskStatus(task.id)} style={{ marginRight: '10px', padding: '5px 10px', cursor: 'pointer' }}>
                  {task.completed ? 'Refazer' : 'Concluir'}
                </button>
                <button onClick={() => removeTask(task.id)} style={{ padding: '5px 10px', backgroundColor: '#dc3545', color: '#fff', border: 'none', borderRadius: '3px', cursor: 'pointer' }}>
                  Excluir
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Home;