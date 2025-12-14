import request from 'supertest';
import app from '../../index';
import { query } from '../../config/database';

jest.mock('../../config/database');

describe('Task Routes Integration Tests', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('GET /api/tasks', () => {
    it('should return all tasks', async () => {
      const mockTasks = [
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

      const response = await request(app).get('/api/tasks');

      expect(response.status).toBe(200);
      expect(response.body).toEqual(mockTasks);
    });
  });

  describe('GET /api/tasks/:id', () => {
    it('should return a task by id', async () => {
      const mockTask = {
        id: 1,
        title: 'Test Task',
        description: 'Test Description',
        status: 'pending',
        created_at: new Date(),
        updated_at: new Date(),
      };

      (query as jest.Mock).mockResolvedValue({ rows: [mockTask] });

      const response = await request(app).get('/api/tasks/1');

      expect(response.status).toBe(200);
      expect(response.body).toEqual(mockTask);
    });

    it('should return 404 if task not found', async () => {
      (query as jest.Mock).mockResolvedValue({ rows: [] });

      const response = await request(app).get('/api/tasks/999');

      expect(response.status).toBe(404);
      expect(response.body.error).toBe('Task not found');
    });
  });

  describe('POST /api/tasks', () => {
    it('should create a new task', async () => {
      const newTask = {
        id: 1,
        title: 'New Task',
        description: 'New Description',
        status: 'pending',
        created_at: new Date(),
        updated_at: new Date(),
      };

      (query as jest.Mock).mockResolvedValue({ rows: [newTask] });

      const response = await request(app)
        .post('/api/tasks')
        .send({ title: 'New Task', description: 'New Description' });

      expect(response.status).toBe(201);
      expect(response.body.title).toBe('New Task');
    });

    it('should return 400 if title is missing', async () => {
      const response = await request(app).post('/api/tasks').send({});

      expect(response.status).toBe(400);
      expect(response.body.error).toBe('Title is required');
    });
  });

  describe('PUT /api/tasks/:id', () => {
    it('should update a task', async () => {
      const existingTask = {
        id: 1,
        title: 'Old Title',
        description: 'Old Description',
        status: 'pending',
        created_at: new Date(),
        updated_at: new Date(),
      };

      const updatedTask = {
        ...existingTask,
        title: 'Updated Title',
      };

      (query as jest.Mock)
        .mockResolvedValueOnce({ rows: [existingTask] })
        .mockResolvedValueOnce({ rows: [updatedTask] });

      const response = await request(app)
        .put('/api/tasks/1')
        .send({ title: 'Updated Title' });

      expect(response.status).toBe(200);
      expect(response.body.title).toBe('Updated Title');
    });

    it('should return 404 if task not found', async () => {
      (query as jest.Mock).mockResolvedValue({ rows: [] });

      const response = await request(app)
        .put('/api/tasks/999')
        .send({ title: 'Updated Title' });

      expect(response.status).toBe(404);
      expect(response.body.error).toBe('Task not found');
    });
  });

  describe('DELETE /api/tasks/:id', () => {
    it('should delete a task', async () => {
      (query as jest.Mock).mockResolvedValue({ rowCount: 1 });

      const response = await request(app).delete('/api/tasks/1');

      expect(response.status).toBe(204);
    });

    it('should return 404 if task not found', async () => {
      (query as jest.Mock).mockResolvedValue({ rowCount: 0 });

      const response = await request(app).delete('/api/tasks/999');

      expect(response.status).toBe(404);
      expect(response.body.error).toBe('Task not found');
    });
  });
});

