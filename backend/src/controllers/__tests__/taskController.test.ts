import { Request, Response } from 'express';
import { TaskController } from '../taskController';
import taskService from '../../services/taskService';
import { Task } from '../../models/Task';

jest.mock('../../services/taskService');

describe('TaskController', () => {
  let controller: TaskController;
  let mockRequest: Partial<Request>;
  let mockResponse: Partial<Response>;
  let mockJson: jest.Mock;
  let mockStatus: jest.Mock;

  beforeEach(() => {
    controller = new TaskController();
    mockJson = jest.fn();
    mockStatus = jest.fn().mockReturnValue({ json: mockJson, send: jest.fn() });
    mockResponse = {
      json: mockJson,
      status: mockStatus,
      send: jest.fn(),
    };
    jest.clearAllMocks();
  });

  describe('getAllTasks', () => {
    it('should return all tasks', async () => {
      const mockTasks: Task[] = [
        {
          id: 1,
          title: 'Task 1',
          description: 'Description 1',
          status: 'pending',
          created_at: new Date(),
          updated_at: new Date(),
        },
      ];

      (taskService.getAllTasks as jest.Mock).mockResolvedValue(mockTasks);

      await controller.getAllTasks(mockRequest as Request, mockResponse as Response);

      expect(mockJson).toHaveBeenCalledWith(mockTasks);
      expect(mockStatus).not.toHaveBeenCalled();
    });

    it('should handle errors', async () => {
      (taskService.getAllTasks as jest.Mock).mockRejectedValue(new Error('Database error'));

      await controller.getAllTasks(mockRequest as Request, mockResponse as Response);

      expect(mockStatus).toHaveBeenCalledWith(500);
      expect(mockJson).toHaveBeenCalledWith({ error: 'Internal server error' });
    });
  });

  describe('getTaskById', () => {
    it('should return a task by id', async () => {
      const mockTask: Task = {
        id: 1,
        title: 'Task 1',
        description: 'Description 1',
        status: 'pending',
        created_at: new Date(),
        updated_at: new Date(),
      };

      mockRequest = { params: { id: '1' } };
      (taskService.getTaskById as jest.Mock).mockResolvedValue(mockTask);

      await controller.getTaskById(mockRequest as Request, mockResponse as Response);

      expect(mockJson).toHaveBeenCalledWith(mockTask);
    });

    it('should return 404 if task not found', async () => {
      mockRequest = { params: { id: '999' } };
      (taskService.getTaskById as jest.Mock).mockResolvedValue(null);

      await controller.getTaskById(mockRequest as Request, mockResponse as Response);

      expect(mockStatus).toHaveBeenCalledWith(404);
      expect(mockJson).toHaveBeenCalledWith({ error: 'Task not found' });
    });

    it('should return 400 for invalid id', async () => {
      mockRequest = { params: { id: 'invalid' } };

      await controller.getTaskById(mockRequest as Request, mockResponse as Response);

      expect(mockStatus).toHaveBeenCalledWith(400);
      expect(mockJson).toHaveBeenCalledWith({ error: 'Invalid task ID' });
    });
  });

  describe('createTask', () => {
    it('should create a new task', async () => {
      const newTask: Task = {
        id: 1,
        title: 'New Task',
        description: 'New Description',
        status: 'pending',
        created_at: new Date(),
        updated_at: new Date(),
      };

      mockRequest = { body: { title: 'New Task', description: 'New Description' } };
      (taskService.createTask as jest.Mock).mockResolvedValue(newTask);

      await controller.createTask(mockRequest as Request, mockResponse as Response);

      expect(mockStatus).toHaveBeenCalledWith(201);
      expect(mockJson).toHaveBeenCalledWith(newTask);
    });

    it('should return 400 if title is missing', async () => {
      mockRequest = { body: {} };

      await controller.createTask(mockRequest as Request, mockResponse as Response);

      expect(mockStatus).toHaveBeenCalledWith(400);
      expect(mockJson).toHaveBeenCalledWith({ error: 'Title is required' });
    });
  });

  describe('updateTask', () => {
    it('should update a task', async () => {
      const updatedTask: Task = {
        id: 1,
        title: 'Updated Task',
        description: 'Updated Description',
        status: 'in_progress',
        created_at: new Date(),
        updated_at: new Date(),
      };

      mockRequest = {
        params: { id: '1' },
        body: { title: 'Updated Task' },
      };
      (taskService.updateTask as jest.Mock).mockResolvedValue(updatedTask);

      await controller.updateTask(mockRequest as Request, mockResponse as Response);

      expect(mockJson).toHaveBeenCalledWith(updatedTask);
    });

    it('should return 404 if task not found', async () => {
      mockRequest = { params: { id: '999' }, body: { title: 'Updated' } };
      (taskService.updateTask as jest.Mock).mockResolvedValue(null);

      await controller.updateTask(mockRequest as Request, mockResponse as Response);

      expect(mockStatus).toHaveBeenCalledWith(404);
      expect(mockJson).toHaveBeenCalledWith({ error: 'Task not found' });
    });
  });

  describe('deleteTask', () => {
    it('should delete a task', async () => {
      mockRequest = { params: { id: '1' } };
      (taskService.deleteTask as jest.Mock).mockResolvedValue(true);

      await controller.deleteTask(mockRequest as Request, mockResponse as Response);

      expect(mockStatus).toHaveBeenCalledWith(204);
      expect(mockResponse.send).toHaveBeenCalled();
    });

    it('should return 404 if task not found', async () => {
      mockRequest = { params: { id: '999' } };
      (taskService.deleteTask as jest.Mock).mockResolvedValue(false);

      await controller.deleteTask(mockRequest as Request, mockResponse as Response);

      expect(mockStatus).toHaveBeenCalledWith(404);
      expect(mockJson).toHaveBeenCalledWith({ error: 'Task not found' });
    });
  });
});

