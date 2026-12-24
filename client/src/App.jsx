import { useEffect, useMemo, useState } from "react";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

async function request(path, options = {}) {
  const response = await fetch(`${API}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "Something went wrong");
  return data;
}

const emptyForm = { title: "", subject: "", dueDate: "", priority: "Medium" };

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [filter, setFilter] = useState("all");
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function loadTasks() {
    try {
      setError("");
      const data = await request(`/tasks?status=${filter}`);
      setTasks(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { loadTasks(); }, [filter]);

  const counts = useMemo(() => ({
    total: tasks.length,
    done: tasks.filter(task => task.completed).length,
    pending: tasks.filter(task => !task.completed).length
  }), [tasks]);

  function updateForm(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function submitTask(event) {
    event.preventDefault();
    if (form.title.trim().length < 2) {
      setError("Task title must contain at least 2 characters.");
      return;
    }
    setSaving(true);
    setError("");
    try {
      const payload = { ...form, title: form.title.trim(), subject: form.subject.trim() || "General" };
      if (editingId) {
        await request(`/tasks/${editingId}`, { method: "PATCH", body: JSON.stringify(payload) });
      } else {
        await request("/tasks", { method: "POST", body: JSON.stringify(payload) });
      }
      setForm(emptyForm);
      setEditingId(null);
      await loadTasks();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  function startEdit(task) {
    setEditingId(task._id);
    setForm({
      title: task.title,
      subject: task.subject || "",
      dueDate: task.dueDate ? new Date(task.dueDate).toISOString().slice(0, 10) : "",
      priority: task.priority
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function toggleTask(task) {
    try {
      await request(`/tasks/${task._id}`, {
        method: "PATCH", body: JSON.stringify({ completed: !task.completed })
      });
      await loadTasks();
    } catch (err) { setError(err.message); }
  }

  async function deleteTask(id) {
    if (!window.confirm("Delete this task?")) return;
    try {
      await request(`/tasks/${id}`, { method: "DELETE" });
      await loadTasks();
    } catch (err) { setError(err.message); }
  }

  function cancelEdit() {
    setEditingId(null);
    setForm(emptyForm);
  }

  return (
    <main className="page">
      <header className="hero">
        <div className="hero-inner">
          <div className="eyebrow">STUDENT PRODUCTIVITY</div>
          <h1>Campus Task Manager</h1>
          <p>Keep assignments, study goals and deadlines in one simple place.</p>
        </div>
      </header>

      <section className="content">
        <div className="stats">
          <article className="stat"><span>Total tasks</span><strong>{counts.total}</strong></article>
          <article className="stat"><span>Pending</span><strong>{counts.pending}</strong></article>
          <article className="stat"><span>Completed</span><strong>{counts.done}</strong></article>
        </div>

        <section className="panel">
          <div className="section-heading">
            <div><div className="eyebrow dark">YOUR WORKSPACE</div><h2>{editingId ? "Update task" : "Add a task"}</h2></div>
          </div>
          <form onSubmit={submitTask} className="task-form">
            <label>Task title<input name="title" value={form.title} onChange={updateForm} placeholder="e.g. Prepare DBMS assignment" maxLength="100" required /></label>
            <label>Subject / category<input name="subject" value={form.subject} onChange={updateForm} placeholder="e.g. Database Management" maxLength="60" /></label>
            <div className="form-row">
              <label>Due date<input type="date" name="dueDate" value={form.dueDate} onChange={updateForm} /></label>
              <label>Priority<select name="priority" value={form.priority} onChange={updateForm}><option>Low</option><option>Medium</option><option>High</option></select></label>
            </div>
            <div className="form-actions">
              <button className="primary" disabled={saving}>{saving ? "Saving..." : editingId ? "Save changes" : "Add task"}</button>
              {editingId && <button type="button" className="secondary" onClick={cancelEdit}>Cancel</button>}
            </div>
          </form>
        </section>

        <section className="tasks-section">
          <div className="list-heading">
            <div><div className="eyebrow dark">STAY ON TRACK</div><h2>Your tasks</h2></div>
            <select aria-label="Filter tasks" className="filter" value={filter} onChange={e => setFilter(e.target.value)}>
              <option value="all">All tasks</option><option value="pending">Pending</option><option value="completed">Completed</option>
            </select>
          </div>
          {error && <div className="alert" role="alert">{error}</div>}
          {loading ? <p className="empty">Loading tasks...</p> :
            tasks.length === 0 ? <div className="empty"><strong>No tasks here yet.</strong><span>Add a task above to get started.</span></div> :
            <div className="task-list">
              {tasks.map(task => (
                <article className={`task-card ${task.completed ? "is-done" : ""}`} key={task._id}>
                  <button className={`check ${task.completed ? "checked" : ""}`} onClick={() => toggleTask(task)} aria-label={task.completed ? "Mark pending" : "Mark completed"}>{task.completed ? "✓" : ""}</button>
                  <div className="task-info">
                    <h3>{task.title}</h3>
                    <div className="meta"><span>{task.subject || "General"}</span><span>•</span><span>{task.dueDate ? `Due ${new Date(task.dueDate).toLocaleDateString()}` : "No due date"}</span><span className={`priority ${task.priority.toLowerCase()}`}>{task.priority}</span></div>
                  </div>
                  <div className="task-actions"><button onClick={() => startEdit(task)} aria-label="Edit task">Edit</button><button className="delete" onClick={() => deleteTask(task._id)} aria-label="Delete task">Delete</button></div>
                </article>
              ))}
            </div>
          }
        </section>
        <footer>Campus Task Manager · Built with MongoDB, Express, React and Node.js</footer>
      </section>
    </main>
  );
}
