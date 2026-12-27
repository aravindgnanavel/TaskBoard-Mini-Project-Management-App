"use client";
import React from "react";

const statusColors = {
  "To Do": "bg-slate-200 text-slate-800",
  "In Progress": "bg-blue-100 text-blue-800",
  Completed: "bg-green-100 text-green-800",
};

const TaskCard = React.memo(function TaskCard({
  task,
  onStatusChange,
  onDelete,
}) {
  return (
    <div className="rounded-lg border bg-white p-4 shadow-sm space-y-2">
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-semibold text-base">{task.title}</h3>
        <span
          className={`rounded px-2 py-0.5 text-xs font-medium ${statusColors[task.status]}`}
        >
          {task.status}
        </span>
      </div>
      <p className="text-sm text-gray-600">{task.description}</p>
      <div className="flex items-center justify-between text-xs text-gray-500 pt-2">
        <span>
          Priority: <strong>{task.priority}</strong>
        </span>
        <span>Due: {task.dueDate}</span>
      </div>
      <div className="flex gap-2 pt-2">
        <select
          value={task.status}
          onChange={(e) => onStatusChange(task.id, e.target.value)}
          className="rounded border px-2 py-1 text-xs"
        >
          <option value="To Do">To Do</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>
        <button
          onClick={() => onDelete(task.id)}
          className="ml-auto rounded bg-red-50 px-2 py-1 text-xs text-red-600 hover:bg-red-100"
        >
          Delete
        </button>
      </div>
    </div>
  );
});

export default TaskCard;
