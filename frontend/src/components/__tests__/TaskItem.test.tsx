import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import TaskItem from '../TaskItem';
import { Task } from '../../types/Task';

describe('TaskItem', () => {
  const mockOnEdit = vi.fn();
  const mockOnDelete = vi.fn();

  const mockTask: Task = {
    id: 1,
    title: 'Test Task',
    description: 'Test Description',
    status: 'pending',
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z',
  };

  it('should render task information', () => {
    render(<TaskItem task={mockTask} onEdit={mockOnEdit} onDelete={mockOnDelete} />);

    expect(screen.getByTestId('task-item-title')).toHaveTextContent('Test Task');
    expect(screen.getByTestId('task-item-description')).toHaveTextContent('Test Description');
    expect(screen.getByTestId('task-item-status')).toHaveTextContent('Pendente');
  });

  it('should call onEdit when edit button is clicked', () => {
    render(<TaskItem task={mockTask} onEdit={mockOnEdit} onDelete={mockOnDelete} />);

    const editButton = screen.getByTestId('edit-button');
    fireEvent.click(editButton);

    expect(mockOnEdit).toHaveBeenCalledWith(mockTask);
  });

  it('should call onDelete when delete button is clicked', () => {
    render(<TaskItem task={mockTask} onEdit={mockOnEdit} onDelete={mockOnDelete} />);

    const deleteButton = screen.getByTestId('delete-button');
    fireEvent.click(deleteButton);

    expect(mockOnDelete).toHaveBeenCalledWith(mockTask.id);
  });

  it('should display correct status badge for different statuses', () => {
    const inProgressTask: Task = {
      ...mockTask,
      status: 'in_progress',
    };

    const { rerender } = render(
      <TaskItem task={inProgressTask} onEdit={mockOnEdit} onDelete={mockOnDelete} />
    );

    expect(screen.getByTestId('task-item-status')).toHaveTextContent('Em Progresso');

    const completedTask: Task = {
      ...mockTask,
      status: 'completed',
    };

    rerender(<TaskItem task={completedTask} onEdit={mockOnEdit} onDelete={mockOnDelete} />);

    expect(screen.getByTestId('task-item-status')).toHaveTextContent('Concluída');
  });

  it('should not render description if not provided', () => {
    const taskWithoutDescription: Task = {
      ...mockTask,
      description: undefined,
    };

    render(
      <TaskItem task={taskWithoutDescription} onEdit={mockOnEdit} onDelete={mockOnDelete} />
    );

    expect(screen.queryByTestId('task-item-description')).not.toBeInTheDocument();
  });
});

