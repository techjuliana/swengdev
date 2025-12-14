import { query } from '../config/database';
import { Task, CreateTaskDTO, UpdateTaskDTO } from '../models/Task';

export class TaskService {
  async getAllTasks(): Promise<Task[]> {
    const result = await query('SELECT * FROM tasks ORDER BY created_at DESC');
    return result.rows;
  }

  async getTaskById(id: number): Promise<Task | null> {
    const result = await query('SELECT * FROM tasks WHERE id = $1', [id]);
    return result.rows[0] || null;
  }

  async createTask(taskData: CreateTaskDTO): Promise<Task> {
    const { title, description, status = 'pending' } = taskData;
    const result = await query(
      'INSERT INTO tasks (title, description, status) VALUES ($1, $2, $3) RETURNING *',
      [title, description || null, status]
    );
    return result.rows[0];
  }

  async updateTask(id: number, taskData: UpdateTaskDTO): Promise<Task | null> {
    const existingTask = await this.getTaskById(id);
    if (!existingTask) {
      return null;
    }

    const updates: string[] = [];
    const values: any[] = [];
    let paramCount = 1;

    if (taskData.title !== undefined) {
      updates.push(`title = $${paramCount++}`);
      values.push(taskData.title);
    }
    if (taskData.description !== undefined) {
      updates.push(`description = $${paramCount++}`);
      values.push(taskData.description);
    }
    if (taskData.status !== undefined) {
      updates.push(`status = $${paramCount++}`);
      values.push(taskData.status);
    }

    if (updates.length === 0) {
      return existingTask;
    }

    updates.push(`updated_at = CURRENT_TIMESTAMP`);
    values.push(id);

    const result = await query(
      `UPDATE tasks SET ${updates.join(', ')} WHERE id = $${paramCount} RETURNING *`,
      values
    );

    return result.rows[0];
  }

  async deleteTask(id: number): Promise<boolean> {
    const result = await query('DELETE FROM tasks WHERE id = $1', [id]);
    return result.rowCount !== null && result.rowCount > 0;
  }
}

export default new TaskService();

