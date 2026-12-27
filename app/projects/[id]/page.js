"use client";
import { useState, useMemo, Suspense } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useTaskBoard } from "../../../components/TaskProvider";

function ProjectTasksContent() {
  const { id } = useParams();
  const {
    projects,
    tasks,
    addTask,
    updateTask,
    updateTaskStatus,
    deleteTask,
  } = useTaskBoard();

  const project = projects.find((p) => String(p.id) === String(id));
  const projectTasks = useMemo(
    () => tasks.filter((t) => String(t.projectId) === String(id)),
    [tasks, id]
  );

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [dueDate, setDueDate] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");

  // Edit Task state
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDesc, setEditDesc] = useState("");
  const [editPriority, setEditPriority] = useState("Medium");
  const [editDueDate, setEditDueDate] = useState("");

  const filteredTasks = useMemo(() => {
    return projectTasks.filter((t) => {
      const matchSearch = t.title
        ?.toLowerCase()
        .includes(search.toLowerCase());
      const matchStatus =
        statusFilter === "All" || t.status === statusFilter;
      const matchPriority =
        priorityFilter === "All" || t.priority === priorityFilter;
      return matchSearch && matchStatus && matchPriority;
    });
  }, [projectTasks, search, statusFilter, priorityFilter]);

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    addTask({
      projectId: project ? project.id : id,
      title: title.trim(),
      description: description.trim(),
      priority,
      dueDate,
      status: "To Do",
    });
    setTitle("");
    setDescription("");
    setPriority("Medium");
    setDueDate("");
  };

  const startEditTask = (t) => {
    setEditingTaskId(t.id);
    setEditTitle(t.title);
    setEditDesc(t.description || "");
    setEditPriority(t.priority || "Medium");
    setEditDueDate(t.dueDate || "");
  };

  const saveEditTask = (taskId) => {
    if (!editTitle.trim()) return;
    updateTask(taskId, {
      title: editTitle.trim(),
      description: editDesc.trim(),
      priority: editPriority,
      dueDate: editDueDate,
    });
    setEditingTaskId(null);
  };

  const statusBadge = (s) => {
    if (s === "Completed")
      return "bg-emerald-50 text-emerald-700 border-emerald-200";
    if (s === "In Progress")
      return "bg-blue-50 text-blue-700 border-blue-200";
    return "bg-slate-100 text-slate-700 border-slate-200";
  };

  const priorityBadge = (p) => {
    if (p === "High") return "bg-rose-50 text-rose-700 border-rose-200";
    if (p === "Medium") return "bg-amber-50 text-amber-700 border-amber-200";
    return "bg-slate-50 text-slate-600 border-slate-200";
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 p-6 md:p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        <header className="flex items-center justify-between">
          <div>
            <Link
              href="/"
              className="text-xs font-medium text-indigo-600 hover:underline"
            >
              ← Back to Dashboard
            </Link>
            <h1 className="text-2xl font-bold mt-1">
              {project ? project.name : "Project Tasks"}
            </h1>
            <p className="text-sm text-slate-500">
              {project?.description || "Manage tasks for this project"}
            </p>
          </div>
        </header>

        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-sm font-bold mb-3">Add New Task</h2>
          <form onSubmit={handleAddTask} className="space-y-3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="Task Title *"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900"
              />
              <input
                type="text"
                placeholder="Short Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900"
              />
            </div>
            <div className="flex flex-wrap gap-3 items-center">
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
              >
                <option>High</option>
                <option>Medium</option>
                <option>Low</option>
              </select>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
              />
              <button
                type="submit"
                className="ml-auto rounded-lg bg-slate-900 text-white px-5 py-2 text-sm font-medium hover:bg-slate-800 cursor-pointer"
              >
                + Add Task
              </button>
            </div>
          </form>
        </section>

        <section className="flex flex-wrap gap-2 items-center justify-between">
          <h2 className="text-base font-bold">
            Tasks ({filteredTasks.length})
          </h2>
          <div className="flex flex-wrap gap-2">
            <input
              type="text"
              placeholder="Search tasks..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm"
            />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm"
            >
              <option value="All">All Status</option>
              <option>To Do</option>
              <option>In Progress</option>
              <option>Completed</option>
            </select>
            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm"
            >
              <option value="All">All Priority</option>
              <option>High</option>
              <option>Medium</option>
              <option>Low</option>
            </select>
          </div>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white shadow-sm divide-y divide-slate-100">
          {filteredTasks.length === 0 ? (
            <p className="p-6 text-center text-sm text-slate-500">
              No tasks found for this project.
            </p>
          ) : (
            filteredTasks.map((t) => (
              <div
                key={t.id}
                className="p-4 flex flex-col gap-3 hover:bg-slate-50"
              >
                {editingTaskId === t.id ? (
                  <div className="space-y-2">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      <input
                        type="text"
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium"
                      />
                      <input
                        type="text"
                        value={editDesc}
                        onChange={(e) => setEditDesc(e.target.value)}
                        placeholder="Description"
                        className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
                      />
                    </div>
                    <div className="flex flex-wrap gap-2 items-center">
                      <select
                        value={editPriority}
                        onChange={(e) => setEditPriority(e.target.value)}
                        className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs"
                      >
                        <option>High</option>
                        <option>Medium</option>
                        <option>Low</option>
                      </select>
                      <input
                        type="date"
                        value={editDueDate}
                        onChange={(e) => setEditDueDate(e.target.value)}
                        className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs"
                      />
                      <button
                        onClick={() => saveEditTask(t.id)}
                        className="rounded-lg bg-slate-900 text-white px-3 py-1 text-xs font-medium cursor-pointer"
                      >
                        Save
                      </button>
                      <button
                        onClick={() => setEditingTaskId(null)}
                        className="rounded-lg border border-slate-300 px-3 py-1 text-xs font-medium cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">
                        {t.title}
                      </h3>
                      {t.description && (
                        <p className="text-xs text-slate-500 mt-0.5">
                          {t.description}
                        </p>
                      )}
                      <div className="flex flex-wrap items-center gap-2 mt-2">
                        <span
                          className={`text-[11px] font-medium px-2 py-0.5 rounded-full border ${statusBadge(
                            t.status
                          )}`}
                        >
                          {t.status}
                        </span>
                        <span
                          className={`text-[11px] font-medium px-2 py-0.5 rounded-full border ${priorityBadge(
                            t.priority
                          )}`}
                        >
                          {t.priority} priority
                        </span>
                        <span className="text-[11px] text-slate-400">
                          {t.dueDate || "No due date"}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <select
                        value={t.status}
                        onChange={(e) => updateTaskStatus(t.id, e.target.value)}
                        className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium"
                      >
                        <option>To Do</option>
                        <option>In Progress</option>
                        <option>Completed</option>
                      </select>
                      <button
                        onClick={() => startEditTask(t)}
                        className="text-xs font-medium text-slate-600 hover:text-slate-900 px-2 py-1 cursor-pointer"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => deleteTask(t.id)}
                        className="text-xs font-medium text-rose-500 hover:text-rose-700 px-2 py-1 cursor-pointer"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))
          )}
        </section>
      </div>
    </div>
  );
}

export default function ProjectTasksPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-slate-50 p-8 text-sm text-slate-500">
          Loading project tasks...
        </div>
      }
    >
      <ProjectTasksContent />
    </Suspense>
  );
}