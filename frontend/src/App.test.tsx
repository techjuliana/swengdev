import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import App from './App';
import { taskService } from './services/taskService';
import { Task } from './types/Task';

vi.mock('./services/taskService');

describe('App', () => {
  const mockTasks: Task[] = [
    {
      id: 1,
      title: 'Test Task 1',
      description: 'Description 1',
      status: 'pending',
      created_at: '2024-01-01T00:00:00Z',
      updated_at: '2024-01-01T00:00:00Z',
    },
  ];

  beforeEach(() => {
    vi.clearAllMocks();
    (taskService.getAllTasks as any).mockResolvedValue(mockTasks);
  });

  it('should render app header', async () => {
    render(<App />);

    await waitFor(() => {
      expect(screen.getByText(/Task Management System/i)).toBeInTheDocument();
    });
  });

  it('should load and display tasks', async () => {
    render(<App />);

    await waitFor(() => {
      expect(taskService.getAllTasks).toHaveBeenCalled();
    });

    await waitFor(() => {
      expect(screen.getByText('Test Task 1')).toBeInTheDocument();
    });
  });

  it('should show loading state initially', () => {
    (taskService.getAllTasks as any).mockImplementation(
      () => new Promise(() => {}) // Never resolves
    );

    render(<App />);

    expect(screen.getByText(/Carregando tarefas/i)).toBeInTheDocument();
  });
});

