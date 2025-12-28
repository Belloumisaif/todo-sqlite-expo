# 📱 Todo App – React Native & SQLite (Expo)

A modern and professional **Todo mobile application** built with **React Native**, **Expo**, **TypeScript**, and **SQLite**.  
The app provides a clean and intuitive user experience inspired by production-grade task managers (Google Tasks / iOS Reminders).

---

## 🎯 Project Objective

The main objective of this project is to demonstrate how to integrate **SQLite local storage** into a **React Native Expo** application using the asynchronous API `openDatabaseAsync()`.

The application allows users to manage tasks efficiently **offline**, with persistent local data storage.

---

## ✨ Features

- ➕ Add new tasks
- 📝 Add optional descriptions
- 🔄 Update task status (En cours / Terminé)
- ❌ Delete tasks
- 🔍 Search tasks by title (real-time)
- 📅 Set task deadlines (quick options & custom date picker)
- 💾 Local data persistence using SQLite
- 🎨 Clean & professional UI (card-based design)

---

## 🧠 Software Design Principles

### ✅ Single Responsibility Principle (SRP)
Each file has a single responsibility:
- `database.ts` → Database management
- `TaskForm.tsx` → Task creation UI
- `TaskList.tsx` → Task display UI
- `App.tsx` → State management & business logic

### ✅ DRY (Don't Repeat Yourself)
Reusable components and centralized database logic are used to avoid code duplication.

---


---

## 🛠 Technologies Used

- **React Native**
- **Expo**
- **TypeScript**
- **SQLite (expo-sqlite)**
- **@react-native-community/datetimepicker**
- **Modern UI / UX design principles**

---

## ▶️ How to Run the Project

### 1️⃣ Install dependencies
```bash
npm install
npx expo start

```
## Run the app on:
Android Emulator
iOS Simulator
Physical device using Expo Go


## 📸 Screenshots
Home & Search:
![](./assets/Home&Search.jpg)
Date Picker
![](./assets/Date Picker.jpg)
## 🧠 Quiz – Answers
1️⃣ What is the difference between openDatabase() and openDatabaseAsync()?

- openDatabase() is synchronous (legacy API)

- openDatabaseAsync() is asynchronous and works with async/await, which is recommended in modern Expo applications
2️⃣ Which SQL command is used to create a table?
- CREATE TABLE IF NOT EXISTS table_name (...)
3️⃣ How can you retrieve all rows from a table using expo-sqlite?
- db.getAllAsync('SELECT * FROM tasks');
4️⃣ Why is SQLite suitable for mobile applications?

- Lightweight and fast

- Embedded database (no server required)

- Works offline

- Ideal for local persistent storage
5️⃣ Which method executes an asynchronous SQL query?
- runAsync()
- execAsync()
- getAllAsync()


## 👨‍💻 Author

Saif Belloumi
Mobile & Web Developer
React Native • Expo • SQLite • TypeScript