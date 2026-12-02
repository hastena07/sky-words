import {
  createContext,
  useContext,
  useState,
  useCallback,
  useMemo,
  useEffect,
} from 'react';
import { toast } from 'react-toastify';
import * as tasksService from '../services/tasks.js';
import { useAuth } from './AuthContext.jsx';
import { setTaskPriority, consumePendingPriority } from '../utils/cardMeta.js';

const TaskContext = createContext(null);

export function TaskProvider({ children }) {
  const { isAuth } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  
  useEffect(() => {
    if (!isAuth) {
      setTasks([]);
      setError('');
      setIsLoading(false);
    }
  }, [isAuth]);

  
  const loadTasks = useCallback(async () => {
    setIsLoading(true);
    setError('');
    try {
      const list = await tasksService.getTasks();
      setTasks(list);
      return list;
    } catch (err) {
      setError(err.message);
      toast.error(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  
  const addTask = useCallback(async (payload) => {
    setError('');
    try {
      const list = await tasksService.createTask(payload);

      
      const pending = consumePendingPriority();
      if (pending && Array.isArray(list) && list.length) {
        
        const fresh = list[list.length - 1];
        if (fresh?._id) {
          setTaskPriority(fresh._id, pending);
        }
      }

      setTasks(list);
      toast.success('Задача создана');
      return list;
    } catch (err) {
      setError(err.message);
      toast.error(err.message);
      throw err;
    }
  }, []);

  
  const updateTaskById = useCallback(async (id, payload) => {
    setError('');
    try {
      const list = await tasksService.updateTask(id, payload);
      setTasks(list);
      toast.success('Задача обновлена');
      return list;
    } catch (err) {
      setError(err.message);
      toast.error(err.message);
      throw err;
    }
  }, []);

  
  const deleteTaskById = useCallback(async (id) => {
    setError('');
    try {
      const list = await tasksService.deleteTask(id);
      setTasks(list);
      toast.success('Задача удалена');
      return list;
    } catch (err) {
      setError(err.message);
      toast.error(err.message);
      throw err;
    }
  }, []);

  
  const moveTask = useCallback(
    async (taskId, newStatus) => {
      const taskToUpdate = tasks.find((t) => t._id === taskId);
      if (!taskToUpdate || taskToUpdate.status === newStatus) return;

      
      setTasks((prev) =>
        prev.map((t) => (t._id === taskId ? { ...t, status: newStatus } : t))
      );

      try {
        
        await tasksService.updateTask(taskId, {
          ...taskToUpdate,
          status: newStatus,
        });
      } catch (err) {
        toast.error('Не удалось переместить задачу: ' + err.message);
        
        loadTasks().catch(() => {});
      }
    },
    [tasks, loadTasks]
  );

  const value = useMemo(
    () => ({
      tasks,
      isLoading,
      error,
      loadTasks,
      addTask,
      updateTaskById,
      deleteTaskById,
      moveTask,
    }),
    [
      tasks,
      isLoading,
      error,
      loadTasks,
      addTask,
      updateTaskById,
      deleteTaskById,
      moveTask,
    ]
  );

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
}

export function useTasks() {
  const ctx = useContext(TaskContext);
  if (!ctx) throw new Error('useTasks must be used within TaskProvider');
  return ctx;
}