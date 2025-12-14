import { Task } from '../types/Task';
import TaskItem from './TaskItem';
import './TaskList.css';

interface TaskListProps {
  tasks: Task[];
  onEdit: (task: Task) => void;
  onDelete: (id: number) => void;
}

const TaskList = ({ tasks, onEdit, onDelete }: TaskListProps) => {
  if (tasks.length === 0) {
    return (
      <div className="empty-state" data-testid="empty-state">
        <p>Nenhuma tarefa cadastrada ainda.</p>
        <p>Crie sua primeira tarefa usando o formulário ao lado!</p>
      </div>
    );
  }

  const getStatusCount = (status: Task['status']) => {
    return tasks.filter(task => task.status === status).length;
  };

  return (
    <div className="task-list" data-testid="task-list">
      <div className="task-stats">
        <div className="stat-item">
          <span className="stat-label">Total:</span>
          <span className="stat-value">{tasks.length}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Pendentes:</span>
          <span className="stat-value">{getStatusCount('pending')}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Em Progresso:</span>
          <span className="stat-value">{getStatusCount('in_progress')}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Concluídas:</span>
          <span className="stat-value">{getStatusCount('completed')}</span>
        </div>
      </div>

      <div className="tasks-container">
        {tasks.map(task => (
          <TaskItem
            key={task.id}
            task={task}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>
    </div>
  );
};

export default TaskList;

