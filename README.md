# Task Tracker App

A React Native task management app built with Expo, SQLite, Redux, and push notifications.

## Features

### Task List Screen

- View all tasks stored in SQLite database
- Each task displays title and last updated date
- Tap a task to open the detail/edit screen
- Floating "+" button to add new tasks
- Delete tasks with confirmation dialog

### Add/Edit Task Screen

- Add new tasks with title (required) and description (optional)
- Edit existing tasks
- Save updates both SQLite database and Redux state
- Delete tasks (in edit mode) removes from both SQLite and Redux

### Push Notifications

- Configured with Expo Notifications
- Shows alerts when notifications are received
- Test notification sent 5 seconds after app launch
- Optional: Tap notification to navigate to specific task

## Tech Stack

- **React Native** with Expo
- **React Navigation** for screen navigation
- **Redux Toolkit** for state management
- **SQLite** (expo-sqlite) for local data storage
- **Expo Notifications** for push notifications
- **JavaScript**

## Project Structure

```
├── App.js                     # Main app component with navigation
├── screens/
│   ├── TaskListScreen.js      # Task list with floating + button
│   └── TaskDetailScreen.js    # Add/Edit task form
├── store/
│   ├── store.js              # Redux store configuration
│   └── tasksSlice.js         # Tasks Redux slice
├── database/
│   └── database.js           # SQLite database operations
└── utils/
    └── notifications.js      # Push notification handling
```

## Database Schema

The app uses SQLite with the following table structure:

```sql
CREATE TABLE tasks (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  description TEXT,
  createdAt TEXT NOT NULL,
  updatedAt TEXT NOT NULL
);
```

## Redux State

The Redux store manages the tasks state with the following actions:

- `setTasks` - Load all tasks from database
- `addTask` - Add new task to state
- `updateTask` - Update existing task in state
- `removeTask` - Remove task from state

## Notifications

The app includes push notification functionality:

- Requests notification permissions on startup
- Shows alerts for received notifications
- Includes test notification for demonstration
- Supports navigation to specific tasks via notification data

## Demo

Watch the app in action:

## Features Implemented

✅ Task List Screen with SQLite integration
✅ Add/Edit Task Screen with form validation
✅ Redux state management
✅ SQLite database operations (CRUD)
✅ Push notifications with alerts
✅ React Navigation between screens
✅ Delete confirmation dialogs
✅ Empty state handling
✅ Modern UI with floating action button
