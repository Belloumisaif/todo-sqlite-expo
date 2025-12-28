import React, { useEffect, useState } from "react";
import { ScrollView, Text, TextInput, StyleSheet, View } from "react-native";
import * as SQLite from "expo-sqlite";

import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import { openDatabase } from "./database";

interface Task {
  id: number;
  title: string;
  description: string;
  status: string;
  deadline: string | null;
}

export default function App() {
  const [db, setDb] = useState<SQLite.SQLiteDatabase | null>(null);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [search, setSearch] = useState("");

  /* ---------------- DATABASE INIT ---------------- */
  useEffect(() => {
    (async () => {
      try {
        const database = await openDatabase();
        setDb(database);
        loadTasks(database);
      } catch (err) {
        console.error("DB init error:", err);
      }
    })();
  }, []);

  /* ---------------- LOAD TASKS ---------------- */
  async function loadTasks(database = db) {
    if (!database) return;
    const data = await database.getAllAsync<Task>(
      "SELECT * FROM tasks ORDER BY id DESC"
    );
    setTasks(data);
  }

  /* ---------------- ADD TASK ---------------- */
  async function addTask(task: Omit<Task, "id">) {
    if (!db) return;

    await db.runAsync(
      `INSERT INTO tasks (title, description, status, deadline)
       VALUES (?, ?, ?, ?)`,
      [task.title, task.description, task.status, task.deadline]
    );

    loadTasks();
  }

  /* ---------------- DELETE TASK ---------------- */
  async function deleteTask(id: number) {
    if (!db) return;

    await db.runAsync("DELETE FROM tasks WHERE id = ?", [id]);
    loadTasks();
  }

  /* ---------------- TOGGLE STATUS ---------------- */
  async function toggleStatus(task: Task) {
    if (!db) return;

    const newStatus = task.status === "En cours" ? "Terminé" : "En cours";

    await db.runAsync("UPDATE tasks SET status = ? WHERE id = ?", [
      newStatus,
      task.id,
    ]);

    loadTasks();
  }

  /* ---------------- SEARCH FILTER ---------------- */
  const filteredTasks = tasks.filter((task) =>
    task.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <ScrollView style={styles.container}>
      {/* ---------- HEADER ---------- */}
      <Text style={styles.header}>📋 Mes Tâches</Text>

      {/* ---------- SEARCH ---------- */}
      <TextInput
        placeholder="🔍 Rechercher par titre..."
        value={search}
        onChangeText={setSearch}
        style={styles.search}
      />

      {/* ---------- FORM ---------- */}
      <TaskForm onSubmit={addTask} />

      {/* ---------- TASK LIST ---------- */}
      <TaskList
        tasks={filteredTasks}
        onDelete={deleteTask}
        onToggle={toggleStatus}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    marginTop: 40,
    backgroundColor: "#F2F2F7",
  },
  header: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 10,
  },
  search: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
  },
});
