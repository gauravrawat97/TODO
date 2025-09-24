import * as SQLite from "expo-sqlite";

const db = SQLite.openDatabaseSync("tasks.db");

export const initializeDatabase = () => {
  try {
    db.execSync(`
      CREATE TABLE IF NOT EXISTS tasks (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        description TEXT,
        createdAt TEXT NOT NULL,
        updatedAt TEXT NOT NULL
      );
    `);
    console.log("Database initialized successfully");
  } catch (error) {
    console.error("Error initializing database:", error);
    throw error;
  }
};

export const fetchTasks = () => {
  try {
    const result = db.getAllSync(
      "SELECT * FROM tasks ORDER BY updatedAt DESC;"
    );
    return result;
  } catch (error) {
    console.error("Error fetching tasks:", error);
    throw error;
  }
};

export const fetchTaskById = (id) => {
  try {
    const result = db.getFirstSync("SELECT * FROM tasks WHERE id = ?;", [id]);
    if (result) {
      return result;
    } else {
      throw new Error("Task not found");
    }
  } catch (error) {
    console.error("Error fetching task:", error);
    throw error;
  }
};

export const addTask = (taskData) => {
  try {
    const now = new Date().toISOString();
    const result = db.runSync(
      "INSERT INTO tasks (title, description, createdAt, updatedAt) VALUES (?, ?, ?, ?);",
      [taskData.title, taskData.description || "", now, now]
    );

    const newTask = {
      id: result.lastInsertRowId,
      title: taskData.title,
      description: taskData.description || "",
      createdAt: now,
      updatedAt: now,
    };
    return newTask;
  } catch (error) {
    console.error("Error adding task:", error);
    throw error;
  }
};

export const updateTask = (id, taskData) => {
  try {
    const now = new Date().toISOString();
    const result = db.runSync(
      "UPDATE tasks SET title = ?, description = ?, updatedAt = ? WHERE id = ?;",
      [taskData.title, taskData.description || "", now, id]
    );

    if (result.changes > 0) {
      const updatedTask = {
        id: id,
        title: taskData.title,
        description: taskData.description || "",
        createdAt: taskData.createdAt || now,
        updatedAt: now,
      };
      return updatedTask;
    } else {
      throw new Error("Task not found");
    }
  } catch (error) {
    console.error("Error updating task:", error);
    throw error;
  }
};

export const deleteTask = (id) => {
  try {
    const result = db.runSync("DELETE FROM tasks WHERE id = ?;", [id]);

    if (result.changes > 0) {
      return;
    } else {
      throw new Error("Task not found");
    }
  } catch (error) {
    console.error("Error deleting task:", error);
    throw error;
  }
};
