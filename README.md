# TaskFlow – Task Management System

TaskFlow is a MERN-stack task management application that helps users create, organize, track, and manage their daily tasks through a simple dashboard.

## Features

- **Dashboard:** View total tasks, completed tasks, pending tasks, and productivity.
- **Create Tasks:** Add tasks with a title, description, priority, and due date.
- **View Tasks:** Display all tasks in one place.
- **Complete Tasks:** Mark tasks as completed.
- **Delete Tasks:** Remove tasks when they are no longer needed.
- **Search Tasks:** Search tasks by title or description.
- **Completed Tasks:** View completed tasks separately.
- **Error Handling:** Display messages when API requests fail.

## Technologies Used

- React.js
- Node.js
- Express.js
- MongoDB
- Mongoose
- Axios
- React Router
- Lucide React
- CSS

## Project Structure

```text
TaskFlow/
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── App.css
│   └── package.json
│
├── server/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd TaskFlow
```

### 2. Start the backend

```bash
cd server
npm install
```

Create a `.env` file inside the server folder:

```env
PORT=5000
MONGO_URI=YOUR_MONGODB_CONNECTION_STRING
```

Start the backend:

```bash
npm run dev
```

### 3. Start the frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Open the local URL displayed in the terminal, usually:

`http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Get all tasks |
| POST | `/api/tasks` | Create a task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

## Database

TaskFlow uses MongoDB to store task information. Mongoose is used to define the task schema and interact with the database.

## Screenshots

Screenshots of the dashboard, task management page, and completed tasks page will be added here.

## AI-Assisted Development – Code0

The Code0 VS Code extension was used during development. The following activities will be documented based on the actual tasks performed with Code0:

1. **Code assistance:** [Add the actual prompt, assistance received, and outcome.]
2. **Code review:** [Add what Code0 reviewed and what you independently verified.]
3. **Debugging:** [Add the issue investigated and how it was resolved.]
4. **Testing or improvement:** [Add the actual task and result.]

All generated suggestions were reviewed and tested independently before being included in the project.

## Future Improvements

- User authentication and login.
- Task editing functionality.
- Task filtering by priority.
- Notifications and reminders.
- Improved mobile responsiveness.

## Author

Developed as a MERN Stack Software Developer Intern Assessment Project.