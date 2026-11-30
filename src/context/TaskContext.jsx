import {
  createContext, useContext, useState, useCallback, useMemo, useEffect,
} from 'react';
import * as tasksService from '../services/tasks.js';
import { useAuth } from './AuthContext.jsx';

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
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const addTask = useCallback(async (payload) => {
    setError('');
    try {
      const list = await tasksService.createTask(payload);
      setTasks(list);
      return list;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }, []);

  const updateTaskById = useCallback(async (id, payload) => {
    setError('');
    try {
      const list = await tasksService.updateTask(id, payload);
      setTasks(list);
      return list;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }, []);

  const deleteTaskById = useCallback(async (id) => {
    setError('');
    try {
      const list = await tasksService.deleteTask(id);
      setTasks(list);
      return list;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }, []);

  const value = useMemo(
    () => ({
      tasks,
      isLoading,
      error,
      loadTasks,
      addTask,
      updateTaskById,
      deleteTaskById,
    }),
    [tasks, isLoading, error, loadTasks, addTask, updateTaskById, deleteTaskById]
  );

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
}


export function useTasks() {
  const ctx = useContext(TaskContext);
  if (!ctx) throw new Error('useTasks must be used within TaskProvider');
  return ctx;
}