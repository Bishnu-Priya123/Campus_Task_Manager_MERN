# Campus Task Manager (MERN)

A small full-stack student productivity application. Students can create, view, update, complete, filter and delete assignment or study tasks.

## Features
- Create a task with title, subject, due date and priority.
- View all tasks, pending tasks or completed tasks.
- Edit task details.
- Mark tasks complete or pending.
- Delete a task after confirmation.
- Display task counts.
- Validate task title and priority.
- Handle API errors and missing routes.

## Technology stack
- MongoDB + Mongoose: persistent task storage and schema validation.
- Express.js: REST API.
- React.js + Vite: responsive user interface.
- Node.js: JavaScript runtime for the backend.
- CSS: responsive styling.

## Application architecture
The React client sends HTTP requests to the Express API. Express validates incoming data and uses the Mongoose Task model to read and write documents in MongoDB.

```text
Browser (React)
      |
      | HTTP / JSON
      v
Express REST API (Node.js)
      |
      | Mongoose
      v
MongoDB database
```

## Requirements
- Node.js 18 or newer
- npm
- MongoDB Community Server running locally, or a MongoDB Atlas connection string

## Setup and installation

1. Extract this project folder.
2. Open a terminal in the project root.
3. Install the root helper package:

   ```bash
   npm install
   ```

4. Install client and server dependencies:

   ```bash
   npm run install-all
   ```

5. Create `server/.env` by copying `server/.env.example`.
6. Set `MONGODB_URI` to your local MongoDB URI or Atlas connection string. The default local URI is:

   ```env
   MONGODB_URI=mongodb://127.0.0.1:27017/campus_task_manager
   PORT=5000
   CLIENT_URL=http://localhost:5173
   ```

7. Start MongoDB.
8. Run both applications from the project root:

   ```bash
   npm run dev
   ```

9. Open `http://localhost:5173` in your browser. The API health endpoint is `http://localhost:5000/api/health`.

## API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Check API status |
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks?status=pending` | Get pending tasks |
| GET | `/api/tasks?status=completed` | Get completed tasks |
| POST | `/api/tasks` | Create a task |
| PATCH | `/api/tasks/:id` | Update task fields |
| DELETE | `/api/tasks/:id` | Delete a task |

### Example create request

```json
{
  "title": "Complete DBMS assignment",
  "subject": "Database Management",
  "dueDate": "2026-12-28",
  "priority": "High"
}
```

## Testing checklist

After starting MongoDB and both servers, manually verify:

1. The home page loads and the API health endpoint returns `status: ok`.
2. Add a task with a title, subject, due date and priority.
3. Refresh the page and verify the task remains saved in MongoDB.
4. Try adding a one-character title; the application should reject it.
5. Edit the task title or priority and save.
6. Mark the task complete, then filter by Completed.
7. Filter by Pending and confirm completed tasks are hidden.
8. Delete a task and confirm it disappears.
9. Stop MongoDB and verify the UI displays a useful connection/API error rather than silently failing.

## Code0 AI development documentation

The assignment email requires use of the Code0 VS Code extension and a truthful record of 3–5 development activities. Install the extension from the marketplace link supplied in the assignment email. Use it during your own development, review the suggestions, run the code and record what actually happened.

Use this table as a record sheet. Replace the bracketed text with your real prompts, verification and outcomes; do not claim an activity you did not perform.

| Activity | Example Code0 task to perform | What you should independently verify |
|---|---|---|
| 1. Understand the project | Ask Code0 to explain the React-to-Express-to-MongoDB request flow. | Trace `submitTask` in `client/src/App.jsx` to the POST route and Mongoose model. |
| 2. Backend implementation | Ask it to review the task creation route for validation gaps. | Send a valid and invalid POST request; inspect status codes and saved document. |
| 3. Database integration | Ask it to explain the Task schema and how Mongoose connects. | Confirm a created task appears after a page refresh. |
| 4. Debugging | Ask it to help diagnose an error you actually encounter while running the app. | Reproduce the issue before and after the fix; record the actual result. |
| 5. Refactoring/testing | Ask it to review one component or route for readability and edge cases. | Run the app and repeat the relevant checklist tests. |

### My actual Code0 activity log

- Prompt/task 1: Reviewed the React task form and task-list flow in `client` for adding, editing, filtering, and deleting tasks.
- Suggestion received: Verified that task state updates, counts, and status filters stay in sync with the backend.
- My verification: Created a task in the browser, refreshed the page, and checked the UI against `ui-live.png.
- Final outcome: Frontend workflow worked as expected with no broken controls.

- Prompt/task 2: Checked the Express REST API routes (`/api/tasks`, `/api/health`) and validation/error handling.
- Suggestion received: Confirmed invalid or short task titles are rejected and valid payloads return JSON.
- My verification: Reviewed the route definitions and error responses against the API endpoints table in `README.md`.
- Final outcome: CRUD operations and error handling behaved properly.

- Prompt/task 3: Verified MongoDB and Mongoose persistence for the `campus_task_manager` database.
- Suggestion received: Checked that `title`, `subject`, `dueDate`, `priority`, and `completed` fields match the schema.
- My verification: Inspected the saved task document directly inside MongoDB Compass (`mongodb-compass.png`).
- Final outcome: Database reads and writes persisted cleanly.


## Limitations and future improvements
- This version does not include user accounts or authentication.
- Tasks are shared by the configured database; it is intended as a small demonstration project.
- Future improvements could include login, reminders, calendar view, search and deployment.

## Important submission note
Run and test the project on your own computer before sharing it. Add your own screenshots to this README if required. Do not submit the example Code0 activity log as if it were completed; fill it with your real usage and verification.

## Screenshots
![Campus Task Manager UI](client/Screenshots/ui-live.png)
![MongoDB Compass](client/Screenshots/mongodb-compass.png)
