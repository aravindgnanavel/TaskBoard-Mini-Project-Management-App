"use client";
import { useState, useMemo } from "react";
import Link from "next/link";
import { useTaskBoard } from "../components/TaskProvider";

export default function Dashboard() {
  const { projects, tasks, addProject, updateProject, deleteProject } =
    useTaskBoard();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");

  // Edit Project state
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editDesc, setEditDesc] = useState("");

  const stats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter((t) => t.status === "Completed").length;
    const pending = total - completed;
    const rate = total ? Math.round((completed / total) * 100) : 0;
    return { total, completed, pending, rate };
  }, [tasks]);

  const filteredTasks = useMemo(() => {
    return tasks.filter((t) => {
      const matchesSearch = t.title
        ?.toLowerCase()
        .includes(search.toLowerCase());
      const matchesStatus =
        statusFilter === "All" || t.status === statusFilter;
      const matchesPriority =
        priorityFilter === "All" || t.priority === priorityFilter;
      return matchesSearch && matchesStatus && matchesPriority;
    });
  }, [tasks, search, statusFilter, priorityFilter]);

  const handleAddProject = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    addProject({ name: name.trim(), description: description.trim() });
    setName("");
    setDescription("");
  };

  const startEdit = (project) => {
    setEditingId(project.id);
    setEditName(project.name);
    setEditDesc(project.description || "");
  };

  const saveEdit = (id) => {
    if (!editName.trim()) return;
    updateProject(id, { name: editName.trim(), description: editDesc.trim() });
    setEditingId(null);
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
    <div className="min-h-screen flex bg-slate-50 text-slate-900">
      {/* Left Sidebar */}
      <aside className="hidden md:flex w-64 bg-white border-r border-slate-200 p-5 flex-col justify-between shrink-0">
        <div>
          <div className="flex items-center gap-2.5 mb-7">
            <div className="w-8 h-8 rounded-lg bg-slate-900 text-white flex items-center justify-center font-bold text-sm">
              TB
            </div>
            <span className="text-lg font-bold tracking-tight">TaskBoard</span>
          </div>

          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 px-3 mb-2">
            Workspace
          </p>
          <nav className="space-y-1 mb-7">
            <Link
              href="/"
              className="block px-3 py-2 rounded-lg text-sm font-medium bg-slate-900 text-white"
            >
              Overview
            </Link>
            <a
              href="#projects"
              className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-100"
            >
              Projects ({projects.length})
            </a>
            <a
              href="#tasks"
              className="flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-100"
            >
              <span>Recent Tasks</span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-slate-200 text-slate-700">
                {stats.pending}
              </span>
            </a>
          </nav>

          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 px-3 mb-2">
            Your Projects
          </p>
          <div className="space-y-1">
            {projects.length === 0 ? (
              <p className="text-xs text-slate-400 px-3">No projects yet</p>
            ) : (
              projects.map((p) => (
                <Link
                  key={p.id}
                  href={`/projects/${p.id}`}
                  className="block px-3 py-1.5 rounded-md text-sm text-slate-600 hover:bg-slate-100 truncate"
                >
                  • {p.name}
                </Link>
              ))
            )}
          </div>
        </div>

        {/* Progress Card */}
        <div className="bg-slate-900 text-white rounded-xl p-4 mt-6">
          <p className="text-xs font-semibold text-slate-300">Stay on track</p>
          <p className="text-xs text-slate-400 mt-1">
            Completed {stats.completed} of {stats.total} tasks.
          </p>
          <div className="w-full bg-slate-700 h-2 rounded-full mt-3 overflow-hidden">
            <div
              className="bg-emerald-400 h-full rounded-full transition-all"
              style={{ width: `${stats.rate}%` }}
            />
          </div>
          <p className="text-sm font-bold mt-2">{stats.rate}% complete</p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-8 overflow-y-auto">
        <div className="max-w-5xl mx-auto space-y-7">
          <header>
            <p className="text-xs font-medium text-slate-400 mb-1">
              Workspace / Dashboard
            </p>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              Overview
            </h1>
            <p className="text-sm text-slate-500">
              Here&apos;s what is happening with your projects today.
            </p>
          </header>

          {/* 4 Summary Cards */}
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-xs font-medium text-slate-500">
                Total Projects
              </p>
              <p className="text-3xl font-bold text-slate-900 mt-1">
                {projects.length}
              </p>
              <p className="text-xs text-slate-400 mt-1">Active workspaces</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-xs font-medium text-slate-500">Total Tasks</p>
              <p className="text-3xl font-bold text-slate-900 mt-1">
                {stats.total}
              </p>
              <p className="text-xs text-slate-400 mt-1">Across all projects</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-xs font-medium text-slate-500">Completed</p>
              <p className="text-3xl font-bold text-emerald-600 mt-1">
                {stats.completed}
              </p>
              <p className="text-xs text-slate-400 mt-1">Tasks finished</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-xs font-medium text-slate-500">Pending</p>
              <p className="text-3xl font-bold text-amber-600 mt-1">
                {stats.pending}
              </p>
              <p className="text-xs text-slate-400 mt-1">Still to be done</p>
            </div>
          </section>

          {/* Add Project Form */}
          <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm space-y-3">
            <h2 className="text-sm font-bold text-slate-900">
              Create New Project
            </h2>
            <form
              onSubmit={handleAddProject}
              className="flex flex-col sm:flex-row gap-3"
            >
              <input
                type="text"
                placeholder="Project Name *"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900"
                required
              />
              <input
                type="text"
                placeholder="Short Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900"
              />
              <button
                type="submit"
                className="rounded-lg bg-slate-900 text-white px-5 py-2 text-sm font-medium hover:bg-slate-800 transition cursor-pointer"
              >
                + Add Project
              </button>
            </form>
          </section>

          {/* Projects List with Edit + Delete */}
          <section id="projects" className="space-y-4">
            <div>
              <h2 className="font-bold text-base text-slate-900">
                Projects overview ({projects.length})
              </h2>
              <p className="text-xs text-slate-500">
                Progress across your projects
              </p>
            </div>

            {projects.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-300 bg-white p-6 text-center text-sm text-slate-500">
                No projects yet. Create your first project above!
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {projects.map((project) => {
                  const pTasks = tasks.filter(
                    (t) => t.projectId === project.id
                  );
                  const pDone = pTasks.filter(
                    (t) => t.status === "Completed"
                  ).length;
                  const pct = pTasks.length
                    ? Math.round((pDone / pTasks.length) * 100)
                    : 0;

                  return (
                    <div
                      key={project.id}
                      className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm flex flex-col justify-between gap-4"
                    >
                      {editingId === project.id ? (
                        <div className="space-y-2">
                          <input
                            type="text"
                            value={editName}
                            onChange={(e) => setEditName(e.target.value)}
                            className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium"
                          />
                          <input
                            type="text"
                            value={editDesc}
                            onChange={(e) => setEditDesc(e.target.value)}
                            placeholder="Description"
                            className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-xs"
                          />
                          <div className="flex gap-2 pt-1">
                            <button
                              onClick={() => saveEdit(project.id)}
                              className="rounded-lg bg-slate-900 text-white px-3 py-1 text-xs font-medium cursor-pointer"
                            >
                              Save
                            </button>
                            <button
                              onClick={() => setEditingId(null)}
                              className="rounded-lg border border-slate-300 px-3 py-1 text-xs font-medium cursor-pointer"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div>
                          <h3 className="font-bold text-sm text-slate-900">
                            {project.name}
                          </h3>
                          <p className="text-xs text-slate-500 mt-1">
                            {project.description || "No description"}
                          </p>
                          <div className="mt-4">
                            <div className="flex justify-between text-xs font-medium text-slate-600 mb-1">
                              <span>
                                {pDone} of {pTasks.length} tasks completed
                              </span>
                              <span>{pct}%</span>
                            </div>
                            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                              <div
                                className="bg-indigo-600 h-full rounded-full transition-all"
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                          </div>
                        </div>
                      )}

                      <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                        <Link
                          href={`/projects/${project.id}`}
                          className="text-xs font-semibold text-indigo-600 hover:underline"
                        >
                          Open Tasks →
                        </Link>
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => startEdit(project)}
                            className="text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => deleteProject(project.id)}
                            className="text-xs font-medium text-rose-500 hover:text-rose-700 cursor-pointer"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* Recent Tasks + Search & Filter */}
          <section id="tasks" className="space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div>
                <h2 className="font-bold text-base text-slate-900">
                  Recent tasks
                </h2>
                <p className="text-xs text-slate-500">Your latest activity</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <input
                  type="text"
                  placeholder="Search tasks..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900"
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
            </div>

            <div className="rounded-xl border border-slate-200 bg-white shadow-sm divide-y divide-slate-100">
              {filteredTasks.length === 0 ? (
                <div className="p-6 text-center text-sm text-slate-500">
                  No tasks found. Open a project to add tasks!
                </div>
              ) : (
                filteredTasks.slice(0, 8).map((t) => {
                  const projName =
                    projects.find((p) => p.id === t.projectId)?.name ||
                    "General";
                  return (
                    <div
                      key={t.id}
                      className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-slate-50 transition"
                    >
                      <div>
                        <h3 className="text-sm font-bold text-slate-900">
                          {t.title}
                        </h3>
                        <div className="flex flex-wrap items-center gap-2 mt-1.5">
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
                            {projName} • {t.dueDate || "No due date"}
                          </span>
                        </div>
                      </div>
                      <Link
                        href={`/projects/${t.projectId}`}
                        className="text-xs font-medium text-indigo-600 hover:underline shrink-0"
                      >
                        View →
                      </Link>
                    </div>
                  );
                })
              )}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}