"use client";
import { createContext, useContext, useState, useEffect } from "react";

const TaskContext = createContext();

export function TaskProvider({ children }) {
  const [projects, setProjects] = useState([
    {
      id: "1",
      name: "Website Redesign",
      description: "UI update with Tailwind",
    },
  ]);
  const [tasks, setTasks] = useState([
    {
      id: "101",
      projectId: "1",
      title: "Create Dashboard UI",
      description: "Build summary cards using shadcn/ui",
      priority: "High",
      dueDate: "2026-12-28",
      status: "In Progress",
    },
  ]);

  useEffect(() => {
    const saved = localStorage.getItem("taskboard_data");
    if (saved) {
      const { projects: p, tasks: t } = JSON.parse(saved);
      if (p) setProjects(p);
      if (t) setTasks(t);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("taskboard_data", JSON.stringify({ projects, tasks }));
  }, [projects, tasks]);

  const addProject = (project) =>
    setProjects((prev) => [...prev, { ...project, id: Date.now().toString() }]);

  const deleteProject = (id) => {
    setProjects((prev) => prev.filter((p) => p.id !== id));
    setTasks((prev) => prev.filter((t) => t.projectId !== id));
  };

  const addTask = (task) =>
    setTasks((prev) => [...prev, { ...task, id: Date.now().toString() }]);

  const updateTaskStatus = (id, status) =>
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, status } : t)));

  const deleteTask = (id) =>
    setTasks((prev) => prev.filter((t) => t.id !== id));

  return (
    <TaskContext.Provider
      value={{
        projects,
        tasks,
        addProject,
        deleteProject,
        addTask,
        updateTaskStatus,
        deleteTask,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
}

export const useTaskBoard = () => useContext(TaskContext);
