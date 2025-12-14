import { useState, useEffect } from 'react';
import TaskList from './components/TaskList';
import TaskForm from './components/TaskForm';
import { Task, CreateTaskDTO, UpdateTaskDTO } from './types/Task';
import { taskService } from './services/taskService';
import './App.css';

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await taskService.getAllTasks();
      setTasks(data);
    } catch (err) {
      setError('Erro ao carregar tarefas');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (taskData: CreateTaskDTO) => {
    try {
      const newTask = await taskService.createTask(taskData);
      setTasks([newTask, ...tasks]);
      setError(null);
    } catch (err) {
      setError('Erro ao criar tarefa');
      console.error(err);
    }
  };

  const handleUpdate = async (id: number, taskData: CreateTaskDTO | UpdateTaskDTO) => {
    try {
      const updatedTask = await taskService.updateTask(id, taskData);
      setTasks(tasks.map(task => (task.id === id ? updatedTask : task)));
      setEditingTask(null);
      setError(null);
    } catch (err) {
      setError('Erro ao atualizar tarefa');
      console.error(err);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await taskService.deleteTask(id);
      setTasks(tasks.filter(task => task.id !== id));
      setError(null);
    } catch (err) {
      setError('Erro ao deletar tarefa');
      console.error(err);
    }
  };

  const handleEdit = (task: Task) => {
    setEditingTask(task);
  };

  const handleCancelEdit = () => {
    setEditingTask(null);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>📋 Task Management System</h1>
        <p>Gerencie suas tarefas de forma eficiente</p>
      </header>

      {error && (
        <div className="error-message" role="alert">
          {error}
        </div>
      )}

      <div className="app-content">
        <div className="form-section">
          <TaskForm
            onSubmit={editingTask ? (data) => handleUpdate(editingTask.id, data) : handleCreate}
            initialData={editingTask}
            onCancel={editingTask ? handleCancelEdit : undefined}
          />
        </div>

        <div className="list-section">
          {loading ? (
            <div className="loading">Carregando tarefas...</div>
          ) : (
            <TaskList
              tasks={tasks}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default App;

