import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Task } from '../types';
import { initialTasks } from '../data/tasks';

type TasksContextValue = {
  tasks: Task[];
  addTask: (title: string) => void;
  deleteTask: (id: number) => void;
};

const TasksContext = createContext<TasksContextValue | undefined>(undefined);

export function TasksProvider({ children }: { children: ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  const addTask = (title: string) => {
    setTasks((prev) => [
      ...prev,
      { id: Date.now(), title, done: false },
    ]);
  };

  const deleteTask = (id: number) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <TasksContext.Provider value={{ tasks, addTask, deleteTask }}>
      {children}
    </TasksContext.Provider>
  );
}

export function useTasks() {
  const ctx = useContext(TasksContext);
  if (!ctx) throw new Error('useTasks must be used inside TasksProvider');
  return ctx;
}