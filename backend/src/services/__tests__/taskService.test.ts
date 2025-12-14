import { TaskService } from '../taskService';
import { query } from '../../config/database';
import { Task, CreateTaskDTO } from '../../models/Task';

jest.mock('../../config/database');

describe('TaskService', () => {
  let taskService: TaskService;

  beforeEach(() => {
    taskService = new TaskService();
    jest.clearAllMocks();
  });

  describe('getAllTasks', () => {
    it('should return all tasks', async () => {
      const mockTasks: Task[] = [
        {
          id: 1,
          title: 'Test Task',
          description: 'Test Description',
          status: 'pending',
          created_at: new Date(),
          updated_at: new Date(),
        },
      ];

      (query as jest.Mock).mockResolvedValue({ rows: mockTasks });

      const result = await taskService.getAllTasks();

      expect(result).toEqual(mockTasks);
      expect(query).toHaveBeenCalledWith('SELECT * FROM tasks ORDER BY created_at DESC');
    });
  });

  describe('getTaskById', () => {
    it('should return a task by id', async () => {
      const mockTask: Task = {
        id: 1,
        title: 'Test Task',
        description: 'Test Description',
        status: 'pending',
        created_at: new Date(),
        updated_at: new Date(),
      };

      (query as jest.Mock).mockResolvedValue({ rows: [mockTask] });

      const result = await taskService.getTaskById(1);

      expect(result).toEqual(mockTask);
      expect(query).toHaveBeenCalledWith('SELECT * FROM tasks WHERE id = $1', [1]);
    });

    it('should return null if task not found', async () => {
      (query as jest.Mock).mockResolvedValue({ rows: [] });

      const result = await taskService.getTaskById(999);

      expect(result).toBeNull();
    });
  });

  describe('createTask', () => {
    it('should create a new task', async () => {
      const taskData: CreateTaskDTO = {
        title: 'New Task',
        description: 'New Description',
        status: 'pending',
      };

      const mockTask: Task = {
        id: 1,
        ...taskData,
        created_at: new Date(),
        updated_at: new Date(),
      };

      (query as jest.Mock).mockResolvedValue({ rows: [mockTask] });

      const result = await taskService.createTask(taskData);

      expect(result).toEqual(mockTask);
      expect(query).toHaveBeenCalledWith(
        'INSERT INTO tasks (title, description, status) VALUES ($1, $2, $3) RETURNING *',
        [taskData.title, taskData.description, taskData.status]
      );
    });

    it('should create a task with default status', async () => {
      const taskData: CreateTaskDTO = {
        title: 'New Task',
      };

      const mockTask: Task = {
        id: 1,
        title: taskData.title,
        description: null,
        status: 'pending',
        created_at: new Date(),
        updated_at: new Date(),
      };

      (query as jest.Mock).mockResolvedValue({ rows: [mockTask] });

      const result = await taskService.createTask(taskData);

      expect(result.status).toBe('pending');
    });
  });

  describe('updateTask', () => {
    it('should update a task', async () => {
      const existingTask: Task = {
        id: 1,
        title: 'Old Title',
        description: 'Old Description',
        status: 'pending',
        created_at: new Date(),
        updated_at: new Date(),
      };

      (query as jest.Mock)
        .mockResolvedValueOnce({ rows: [existingTask] })
        .mockResolvedValueOnce({
          rows: [{ ...existingTask, title: 'New Title' }],
        });

      const result = await taskService.updateTask(1, { title: 'New Title' });

      expect(result?.title).toBe('New Title');
    });

    it('should return null if task not found', async () => {
      (query as jest.Mock).mockResolvedValue({ rows: [] });

      const result = await taskService.updateTask(999, { title: 'New Title' });

      expect(result).toBeNull();
    });
  });

  describe('deleteTask', () => {
    it('should delete a task', async () => {
      (query as jest.Mock).mockResolvedValue({ rowCount: 1 });

      const result = await taskService.deleteTask(1);

      expect(result).toBe(true);
      expect(query).toHaveBeenCalledWith('DELETE FROM tasks WHERE id = $1', [1]);
    });

    it('should return false if task not found', async () => {
      (query as jest.Mock).mockResolvedValue({ rowCount: 0 });

      const result = await taskService.deleteTask(999);

      expect(result).toBe(false);
    });
  });
});

