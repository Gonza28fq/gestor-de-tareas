import { createContext, useContext, useState, useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import type { Task } from '../types';
import { taskService } from '../services/taskService';
import { useAuth } from './AuthContext';

interface TaskContextType {
  tasks: Task[];
  loading: boolean;
  filters: TaskFilters;
  setFilters: (filters: TaskFilters) => void;
  fetchTasks: () => Promise<void>;
  createTask: (taskData: Partial<Task>) => Promise<void>;
  updateTask: (id: string, taskData: Partial<Task>) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
  reorderTasks: (tasks: Task[]) => void;
  addSubtask: (taskId: string, title: string) => Promise<void>;       // 👈
  toggleSubtask: (taskId: string, subtaskId: string) => Promise<void>; // 👈
  deleteSubtask: (taskId: string, subtaskId: string) => Promise<void>; // 👈
}

interface TaskFilters {
  completed?: boolean;
  category?: string;
  priority?: string;
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);

export const TaskProvider = ({ children }: { children: ReactNode }) => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState<TaskFilters>({});
  const { isAuthenticated } = useAuth();
  const skipFetch = useRef(false);

  const fetchTasks = async () => {
    if (!isAuthenticated) return;
    if (skipFetch.current) return;
    try {
      setLoading(true);
      const response = await taskService.getTasks(filters);
      if (response.success && response.data) {
        setTasks(response.data.tasks);
      }
    } catch (error) {
      console.error('Error fetching tasks:', error);
    } finally {
      setLoading(false);
    }
  };

  const createTask = async (taskData: Partial<Task>) => {
    try {
      const response = await taskService.createTask(taskData);
      if (response.success) await fetchTasks();
    } catch (error) {
      throw error;
    }
  };

  const updateTask = async (id: string, taskData: Partial<Task>) => {
    try {
      const response = await taskService.updateTask(id, taskData);
      if (response.success) await fetchTasks();
    } catch (error) {
      throw error;
    }
  };

  const deleteTask = async (id: string) => {
    try {
      const response = await taskService.deleteTask(id);
      if (response.success) await fetchTasks();
    } catch (error) {
      throw error;
    }
  };

  const reorderTasks = (reordered: Task[]) => {
    skipFetch.current = true;
    setTasks(reordered);
    setTimeout(() => { skipFetch.current = false; }, 100);
  };

  // 👈 Subtareas — actualizan el estado local sin refetch completo
  const addSubtask = async (taskId: string, title: string) => {
    const response = await taskService.addSubtask(taskId, title);
    if (response.success && response.data) {
      setTasks((prev) =>
        prev.map((t) => (t._id === taskId ? response.data!.task : t))
      );
    }
  };

  const toggleSubtask = async (taskId: string, subtaskId: string) => {
    const response = await taskService.toggleSubtask(taskId, subtaskId);
    if (response.success && response.data) {
      setTasks((prev) =>
        prev.map((t) => (t._id === taskId ? response.data!.task : t))
      );
    }
  };

  const deleteSubtask = async (taskId: string, subtaskId: string) => {
    const response = await taskService.deleteSubtask(taskId, subtaskId);
    if (response.success && response.data) {
      setTasks((prev) =>
        prev.map((t) => (t._id === taskId ? response.data!.task : t))
      );
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [isAuthenticated, filters]);

  const value: TaskContextType = {
    tasks,
    loading,
    filters,
    setFilters,
    fetchTasks,
    createTask,
    updateTask,
    deleteTask,
    reorderTasks,
    addSubtask,
    toggleSubtask,
    deleteSubtask,
  };

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
};

export const useTasks = () => {
  const context = useContext(TaskContext);
  if (context === undefined) {
    throw new Error('useTasks must be used within a TaskProvider');
  }
  return context;
};