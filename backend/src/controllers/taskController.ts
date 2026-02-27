import { Request, Response } from 'express';
import Task from '../models/Task';

// Obtener todas las tareas del usuario
export const getTasks = async (req: Request, res: Response): Promise<void> => {
  try {
    const { completed, category, priority } = req.query;
    
    // Filtros
    const filter: any = { user: req.userId };
    
    if (completed !== undefined) {
      filter.completed = completed === 'true';
    }
    
    if (category) {
      filter.category = category;
    }
    
    if (priority) {
      filter.priority = priority;
    }

    const tasks = await Task.find(filter).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: tasks.length,
      data: { tasks }
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: 'Error al obtener tareas',
      error: error.message
    });
  }
};

// Obtener una tarea por ID
export const getTaskById = async (req: Request, res: Response): Promise<void> => {
  try {
    const task = await Task.findOne({
      _id: req.params.id,
      user: req.userId
    });

    if (!task) {
      res.status(404).json({
        success: false,
        message: 'Tarea no encontrada'
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: { task }
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: 'Error al obtener tarea',
      error: error.message
    });
  }
};

// Crear nueva tarea
export const createTask = async (req: Request, res: Response): Promise<void> => {
  try {
    const { title, description, category, priority, dueDate } = req.body;

    if (!title) {
      res.status(400).json({
        success: false,
        message: 'El título es obligatorio'
      });
      return;
    }

    const task = await Task.create({
      title,
      description,
      category,
      priority,
      dueDate,
      user: req.userId
    });

    res.status(201).json({
      success: true,
      message: 'Tarea creada exitosamente',
      data: { task }
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: 'Error al crear tarea',
      error: error.message
    });
  }
};

// Actualizar tarea
export const updateTask = async (req: Request, res: Response): Promise<void> => {
  try {
    const { title, description, completed, category, priority, dueDate } = req.body;

    const task = await Task.findOne({
      _id: req.params.id,
      user: req.userId
    });

    if (!task) {
      res.status(404).json({
        success: false,
        message: 'Tarea no encontrada'
      });
      return;
    }

    // Actualizar campos
    if (title !== undefined) task.title = title;
    if (description !== undefined) task.description = description;
    if (completed !== undefined) task.completed = completed;
    if (category !== undefined) task.category = category;
    if (priority !== undefined) task.priority = priority;
    if (dueDate !== undefined) task.dueDate = dueDate;

    await task.save();

    res.status(200).json({
      success: true,
      message: 'Tarea actualizada exitosamente',
      data: { task }
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: 'Error al actualizar tarea',
      error: error.message
    });
  }
};

// Eliminar tarea
export const deleteTask = async (req: Request, res: Response): Promise<void> => {
  try {
    const task = await Task.findOneAndDelete({
      _id: req.params.id,
      user: req.userId
    });

    if (!task) {
      res.status(404).json({
        success: false,
        message: 'Tarea no encontrada'
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: 'Tarea eliminada exitosamente'
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: 'Error al eliminar tarea',
      error: error.message
    });
  }
};

// Obtener estadísticas del usuario
export const getStats = async (req: Request, res: Response): Promise<void> => {
  try {
    const total = await Task.countDocuments({ user: req.userId });
    const completed = await Task.countDocuments({ user: req.userId, completed: true });
    const pending = total - completed;
    
    const byPriority = await Task.aggregate([
      { $match: { user: req.userId } },
      { $group: { _id: '$priority', count: { $sum: 1 } } }
    ]);

    const byCategory = await Task.aggregate([
      { $match: { user: req.userId, category: { $ne: null } } },
      { $group: { _id: '$category', count: { $sum: 1 } } }
    ]);

    res.status(200).json({
      success: true,
      data: {
        stats: {
          total,
          completed,
          pending,
          byPriority,
          byCategory
        }
      }
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: 'Error al obtener estadísticas',
      error: error.message
    });
  }
};// Agregar subtarea
export const addSubtask = async (req: Request, res: Response): Promise<void> => {
  try {
    const { title } = req.body;

    if (!title) {
      res.status(400).json({ success: false, message: 'El título es obligatorio' });
      return;
    }

    const task = await Task.findOne({ _id: req.params.id, user: req.userId });

    if (!task) {
      res.status(404).json({ success: false, message: 'Tarea no encontrada' });
      return;
    }

    task.subtasks.push({ title, completed: false } as any);
    await task.save();

    res.status(201).json({ success: true, message: 'Subtarea agregada', data: { task } });
  } catch (error: any) {
    res.status(500).json({ success: false, message: 'Error al agregar subtarea', error: error.message });
  }
};

// Toggle subtarea completada
export const toggleSubtask = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id, subtaskId } = req.params; // 👈 esta línea faltaba

    const task = await Task.findOne({ _id: id, user: req.userId });

    if (!task) {
      res.status(404).json({ success: false, message: 'Tarea no encontrada' });
      return;
    }

    const subtask = task.subtasks.find(
      (s) => s._id.toString() === subtaskId
    );

    if (!subtask) {
      res.status(404).json({ success: false, message: 'Subtarea no encontrada' });
      return;
    }

    subtask.completed = !subtask.completed;
    await task.save();

    res.status(200).json({ success: true, message: 'Subtarea actualizada', data: { task } });
  } catch (error: any) {
    res.status(500).json({ success: false, message: 'Error al actualizar subtarea', error: error.message });
  }
};
// Eliminar subtarea
export const deleteSubtask = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id, subtaskId } = req.params; // 👈 esta línea tiene que estar

    const task = await Task.findOne({ _id: id, user: req.userId });

    if (!task) {
      res.status(404).json({ success: false, message: 'Tarea no encontrada' });
      return;
    }

    const subtask = task.subtasks.find(
      (s) => s._id.toString() === subtaskId
    );

    if (!subtask) {
      res.status(404).json({ success: false, message: 'Subtarea no encontrada' });
      return;
    }

    task.subtasks = task.subtasks.filter(
      (s) => s._id.toString() !== subtaskId
    ) as any;

    await task.save();

    res.status(200).json({ success: true, message: 'Subtarea eliminada', data: { task } });
  } catch (error: any) {
    res.status(500).json({ success: false, message: 'Error al eliminar subtarea', error: error.message });
  }
};