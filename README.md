# TaskFlow – MERN Stack Task Management System

TaskFlow is a full-stack task management application developed using the MERN stack. It helps users create, organize, track, search, and manage their daily tasks through a simple and user-friendly dashboard.

## Features

- **Dashboard:** Displays total tasks, completed tasks, pending tasks, and productivity.
- **Create Tasks:** Add tasks with a title, description, priority, and due date.
- **View Tasks:** View all tasks in one place.
- **Complete Tasks:** Mark tasks as completed.
- **Delete Tasks:** Remove tasks when they are no longer needed.
- **Search Tasks:** Search tasks by title or description.
- **Completed Tasks:** View completed tasks separately.
- **Input Validation:** Validates task information before saving.
- **Error Handling:** Handles invalid requests, missing tasks, and API errors.

## Technologies Used

**Frontend**
- React.js
- Vite
- Axios
- React Router DOM
- Lucide React
- CSS

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose

**Development Tools**
- Visual Studio Code
- Code0
- Git and GitHub
- MongoDB Atlas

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
│   │   └── Task.js
│   ├── routes/
│   │   └── taskRoutes.js
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites
- Node.js and npm
- MongoDB Atlas account or local MongoDB installation
- Git

### 1. Clone the repository

```bash
git clone https://github.com/yuktha6699/TaskFlow.git
cd TaskFlow
```

### 2. Set up the backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory:

```env
PORT=5000
MONGO_URI=YOUR_MONGODB_CONNECTION_STRING
```

Start the backend:

```bash
npm run dev
```

The backend runs at `http://localhost:5000`.

### 3. Set up the frontend

Open a second terminal:

```bash
cd client
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Retrieve all tasks |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/:id` | Update an existing task |
| DELETE | `/api/tasks/:id` | Delete a task |

### API Validation and Error Handling

- Rejects missing or empty task titles.
- Validates task IDs before database operations.
- Allows only supported fields during updates.
- Rejects empty update requests and unexpected fields.
- Returns appropriate HTTP status codes, including 400, 404, and 500.

## Database

TaskFlow uses MongoDB to store task information. Mongoose provides the task schema and database operations.

Each task contains:
- Title
- Description
- Priority
- Due date
- Completion status
- Creation and update timestamps

## Screenshots

### Dashboard
![TaskFlow Dashboard](screenshots/dashboard.png)

### My Tasks
![My Tasks](screenshots/my-tasks.png)

### Add Task
![Add Task](screenshots/add-task.png)

### Completed Tasks
![Completed Tasks](screenshots/completed.png)

## AI-Assisted Development – Code0

Code0 was used as an AI development assistant during the development of TaskFlow.

The following activities were performed:

1. **Architecture and Risk Assessment:** Used Code0 to review the overall TaskFlow architecture and identify potential issues involving API design, navigation, configuration, and error handling. Independently reviewed the findings.

2. **Backend API Review:** Asked Code0 to inspect `taskRoutes.js` and `Task.js` for title validation, invalid task IDs, update-field restrictions, HTTP status codes, and unexpected data.

3. **Backend Validation Improvements:** Used Code0 to apply the approved improvements to `server/routes/taskRoutes.js` only. Independently checked the changes and JavaScript syntax.

4. **API Testing:** Tested invalid task IDs, unsupported update fields, empty update requests, and valid task updates. Verified that the API returned suitable responses.

5. **Build Verification:** Ran the frontend production build and backend JavaScript syntax checks to verify the project.

Code suggestions were reviewed and tested independently before being accepted.

## Future Improvements

- User authentication and login.
- Task editing functionality.
- Task filtering by priority.
- Notifications and reminders.
- Improved mobile responsiveness.

## Author

Developed as a MERN Stack Software Developer Intern Assessment Project.
