import { useState, useEffect } from 'react';
import { Task, CreateTaskDTO } from '../types/Task';
import './TaskForm.css';

interface TaskFormProps {
  onSubmit: (data: CreateTaskDTO) => void;
  initialData?: Task | null;
  onCancel?: () => void;
}

const TaskForm = ({ onSubmit, initialData, onCancel }: TaskFormProps) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState<'pending' | 'in_progress' | 'completed'>('pending');

  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title);
      setDescription(initialData.description || '');
      setStatus(initialData.status);
    } else {
      resetForm();
    }
  }, [initialData]);

  const resetForm = () => {
    setTitle('');
    setDescription('');
    setStatus('pending');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      return;
    }

    onSubmit({
      title: title.trim(),
      description: description.trim() || undefined,
      status,
    });

    if (!initialData) {
      resetForm();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="task-form" data-testid="task-form">
      <h2>{initialData ? 'Editar Tarefa' : 'Nova Tarefa'}</h2>

      <div className="form-group">
        <label htmlFor="title">Título *</label>
        <input
          type="text"
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          placeholder="Digite o título da tarefa"
          data-testid="task-title-input"
        />
      </div>

      <div className="form-group">
        <label htmlFor="description">Descrição</label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Digite a descrição da tarefa"
          rows={4}
          data-testid="task-description-input"
        />
      </div>

      <div className="form-group">
        <label htmlFor="status">Status</label>
        <select
          id="status"
          value={status}
          onChange={(e) => setStatus(e.target.value as typeof status)}
          data-testid="task-status-select"
        >
          <option value="pending">Pendente</option>
          <option value="in_progress">Em Progresso</option>
          <option value="completed">Concluída</option>
        </select>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn-primary" data-testid="submit-button">
          {initialData ? 'Atualizar' : 'Criar'}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="btn-secondary"
            data-testid="cancel-button"
          >
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
};

export default TaskForm;

