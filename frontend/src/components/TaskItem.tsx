import { Task } from '../types/Task';
import './TaskItem.css';

interface TaskItemProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: number) => void;
}

const TaskItem = ({ task, onEdit, onDelete }: TaskItemProps) => {
  const getStatusLabel = (status: Task['status']) => {
    const labels = {
      pending: 'Pendente',
      in_progress: 'Em Progresso',
      completed: 'Concluída',
    };
    return labels[status];
  };

  const getStatusClass = (status: Task['status']) => {
    return `status-badge status-${status}`;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('pt-BR');
  };

  return (
    <div className="task-item" data-testid={`task-item-${task.id}`}>
      <div className="task-header">
        <h3 className="task-title" data-testid="task-item-title">
          {task.title}
        </h3>
        <span className={getStatusClass(task.status)} data-testid="task-item-status">
          {getStatusLabel(task.status)}
        </span>
      </div>

      {task.description && (
        <p className="task-description" data-testid="task-item-description">
          {task.description}
        </p>
      )}

      <div className="task-footer">
        <div className="task-meta">
          <span className="task-date">
            Criada em: {formatDate(task.created_at)}
          </span>
          {task.updated_at !== task.created_at && (
            <span className="task-date">
              Atualizada em: {formatDate(task.updated_at)}
            </span>
          )}
        </div>

        <div className="task-actions">
          <button
            onClick={() => onEdit(task)}
            className="btn-edit"
            data-testid="edit-button"
            aria-label="Editar tarefa"
          >
            ✏️ Editar
          </button>
          <button
            onClick={() => onDelete(task.id)}
            className="btn-delete"
            data-testid="delete-button"
            aria-label="Deletar tarefa"
          >
            🗑️ Deletar
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskItem;

