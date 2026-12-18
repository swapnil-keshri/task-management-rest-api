const express = require("express");
const fs = require("fs");
const path = require("path");
const { randomUUID } = require("crypto");

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, "data", "tasks.json");

app.use(express.json());

function ensureDataFile() {
  fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });
  if (!fs.existsSync(DATA_FILE)) fs.writeFileSync(DATA_FILE, "[]", "utf8");
}
function readTasks() {
  ensureDataFile();
  return JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
}
function writeTasks(tasks) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(tasks, null, 2), "utf8");
}
function validateTask(body = {}) {
  const errors = [];
  if (typeof body.title !== "string" || !body.title.trim()) {
    errors.push("title is required and must be a non-empty string.");
  }
  if (body.description !== undefined && typeof body.description !== "string") {
    errors.push("description must be a string.");
  }
  if (body.status !== undefined && !["pending", "completed"].includes(body.status)) {
    errors.push('status must be either "pending" or "completed".');
  }
  return errors;
}

app.get("/", (req, res) => {
  res.status(200).json({
    message: "Welcome to the Task Management REST API",
    endpoints: {
      getAll: "GET /api/tasks",
      getOne: "GET /api/tasks/:id",
      create: "POST /api/tasks",
      update: "PUT /api/tasks/:id",
      delete: "DELETE /api/tasks/:id"
    }
  });
});

app.get("/api/tasks", (req, res, next) => {
  try {
    const tasks = readTasks();
    res.status(200).json({ success: true, count: tasks.length, data: tasks });
  } catch (error) { next(error); }
});

app.get("/api/tasks/:id", (req, res, next) => {
  try {
    const task = readTasks().find(item => item.id === req.params.id);
    if (!task) {
      return res.status(404).json({ success: false, message: "Task not found." });
    }
    res.status(200).json({ success: true, data: task });
  } catch (error) { next(error); }
});

app.post("/api/tasks", (req, res, next) => {
  try {
    const errors = validateTask(req.body);
    if (errors.length) {
      return res.status(400).json({ success: false, message: "Invalid task data.", errors });
    }
    const tasks = readTasks();
    const newTask = {
      id: randomUUID(),
      title: req.body.title.trim(),
      description: (req.body.description || "").trim(),
      status: req.body.status || "pending",
      createdAt: new Date().toISOString()
    };
    tasks.push(newTask);
    writeTasks(tasks);
    res.status(201).json({ success: true, message: "Task created successfully.", data: newTask });
  } catch (error) { next(error); }
});

app.put("/api/tasks/:id", (req, res, next) => {
  try {
    const errors = validateTask(req.body);
    if (errors.length) {
      return res.status(400).json({ success: false, message: "Invalid task data.", errors });
    }
    const tasks = readTasks();
    const index = tasks.findIndex(item => item.id === req.params.id);
    if (index === -1) {
      return res.status(404).json({ success: false, message: "Task not found. Nothing was updated." });
    }
    const updatedTask = {
      ...tasks[index],
      title: req.body.title.trim(),
      description: (req.body.description || "").trim(),
      status: req.body.status || "pending",
      updatedAt: new Date().toISOString()
    };
    tasks[index] = updatedTask;
    writeTasks(tasks);
    res.status(200).json({ success: true, message: "Task updated successfully.", data: updatedTask });
  } catch (error) { next(error); }
});

app.delete("/api/tasks/:id", (req, res, next) => {
  try {
    const tasks = readTasks();
    const index = tasks.findIndex(item => item.id === req.params.id);
    if (index === -1) {
      return res.status(404).json({ success: false, message: "Task not found. Nothing was deleted." });
    }
    const deletedTask = tasks.splice(index, 1)[0];
    writeTasks(tasks);
    res.status(200).json({ success: true, message: "Task deleted successfully.", data: deletedTask });
  } catch (error) { next(error); }
});

app.use((req, res) => {
  res.status(404).json({ success: false, message: `Route ${req.method} ${req.originalUrl} not found.` });
});

app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({ success: false, message: "Invalid JSON in request body." });
  }
  console.error(err);
  res.status(500).json({ success: false, message: "Internal server error." });
});

app.listen(PORT, () => {
  ensureDataFile();
  console.log(`Task Management API is running at http://localhost:${PORT}`);
});
