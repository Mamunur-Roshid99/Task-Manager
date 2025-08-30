import { useState, useEffect } from "react";
import { Plus, Edit, Trash2, Check, RotateCcw } from "lucide-react";
import { TopNavbar } from "../components/TopNavbar";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [editId, setEditId] = useState(null);

  // Load tasks from localStorage on mount
  useEffect(() => {
    const storedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    setTasks(storedTasks);
  }, []);

  // Save tasks to localStorage whenever tasks change
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Add or Update Task
  const handleAddTask = () => {
    if (!title.trim()) return;

    if (editId !== null) {
      setTasks((prev) =>
        prev.map((task) =>
          task.id === editId ? { ...task, title, description } : task
        )
      );
      setEditId(null);
    } else {
      const newTask = {
        id: Date.now(),
        title,
        description,
        status: "pending",
      };
      setTasks([...tasks, newTask]);
    }

    setTitle("");
    setDescription("");
  };

  // Delete Task
  const handleDelete = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  // Edit Task
  const handleEdit = (task) => {
    setTitle(task.title);
    setDescription(task.description);
    setEditId(task.id);
  };

  // Complete / Reopen Task
  const toggleStatus = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? {
              ...task,
              status: task.status === "pending" ? "completed" : "pending",
            }
          : task
      )
    );
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto px-4 md:px-8 lg:px-16">
      <TopNavbar />

      {/* Create / Edit Task Section */}
      <div className="bg-white shadow rounded p-4">
        <h2 className="flex items-center gap-2 text-lg font-semibold mb-3">
          <Plus className="h-5 w-5 text-blue-600" />
          {editId ? "Edit Task" : "Create New Task"}
        </h2>
        <input
          type="text"
          placeholder="Enter task title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full border rounded p-2 mb-3"
        />
        <textarea
          placeholder="Enter task description (optional)..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full border rounded p-2 mb-3 min-h-[80px]"
        />
        <button
          onClick={handleAddTask}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          <Plus className="h-4 w-4 inline mr-1" />
          {editId ? "Update Task" : "Add Task"}
        </button>
      </div>

      {/* Pending & Completed Tasks */}
      {["pending", "completed"].map((statusType) => (
        <div key={statusType}>
          <h2 className="text-xl font-semibold mb-4">
            {statusType.charAt(0).toUpperCase() + statusType.slice(1)} Tasks (
            {tasks.filter((t) => t.status === statusType).length})
          </h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {tasks
              .filter((task) => task.status === statusType)
              .map((task) => (
                <div
                  key={task.id}
                  className={`bg-white shadow rounded p-4 ${
                    statusType === "completed"
                      ? "opacity-75 hover:opacity-100"
                      : "hover:shadow-lg"
                  } transition`}
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between">
                      <h3
                        className={`${
                          statusType === "completed" ? "line-through" : ""
                        } font-medium`}
                      >
                        {task.title}
                      </h3>
                      <span
                        className={`px-2 py-1 text-sm rounded ${
                          statusType === "pending"
                            ? "bg-gray-200"
                            : "bg-green-500 text-white"
                        }`}
                      >
                        {statusType === "pending" ? "Pending" : "Completed"}
                      </span>
                    </div>
                    <p
                      className={`${
                        statusType === "completed"
                          ? "line-through text-gray-600"
                          : "text-gray-600"
                      }`}
                    >
                      {task.description}
                    </p>
                    <div className="flex gap-2 pt-2">
                      <button
                        onClick={() => toggleStatus(task.id)}
                        className="flex-1 px-3 py-1 border rounded hover:bg-gray-100"
                      >
                        {statusType === "pending" ? (
                          <>
                            <Check className="h-3 w-3 inline mr-1" />
                            Complete
                          </>
                        ) : (
                          <>
                            <RotateCcw className="h-3 w-3 inline mr-1" />
                            Reopen
                          </>
                        )}
                      </button>
                      <buttonhandleLogout
                        onClick={() => handleEdit(task)}
                        className="px-3 py-1 border rounded hover:bg-gray-100"
                      >
                        <Edit className="h-3 w-3" />
                      </buttonhandleLogout>
                      <button
                        onClick={() => handleDelete(task.id)}
                        className="px-3 py-1 border text-red-600 rounded hover:bg-red-50"
                      >
                        <Trash2 className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      ))}
    </div>
  );
}