# Task Management REST API

A REST API built with **Node.js** and **Express.js** for managing tasks. This project demonstrates CRUD operations (Create, Read, Update, Delete) on one resource: `tasks`.

Task records are stored in `data/tasks.json`, so they remain available after restarting the server.

## Features
- GET, POST, PUT and DELETE routes
- JSON request and response bodies
- Input validation
- `404 Not Found` for missing task IDs and unknown routes
- `400 Bad Request` for invalid input
- `201 Created` when a task is created
- JSON file storage for simple local persistence

## Requirements
- Node.js 18 or newer
- npm
- Postman or curl

## Run locally
1. Download or clone this repository.
2. Open this folder in VS Code.
3. Run `npm install`.
4. Run `npm start`.
5. Visit `http://localhost:3000`.

API base URL: `http://localhost:3000/api/tasks`

## API endpoints

| Method | Endpoint | Purpose | Success status |
|---|---|---|---|
| GET | `/api/tasks` | Get all tasks | 200 OK |
| GET | `/api/tasks/:id` | Get one task | 200 OK |
| POST | `/api/tasks` | Create a task | 201 Created |
| PUT | `/api/tasks/:id` | Update a task | 200 OK |
| DELETE | `/api/tasks/:id` | Delete a task | 200 OK |

Missing task IDs return `404 Not Found`. Invalid input returns `400 Bad Request`.

## JSON body for POST and PUT

In Postman choose **Body → raw → JSON**:

```json
{
  "title": "Learn Express.js",
  "description": "Build my first REST API",
  "status": "pending"
}
```

`title` is required. `description` is optional. `status` can be `pending` or `completed`.

## Test with Postman

1. `GET http://localhost:3000/api/tasks` — get all tasks.
2. `POST http://localhost:3000/api/tasks` — create a task using the JSON body above. Copy the `id` from the response.
3. `GET http://localhost:3000/api/tasks/PASTE_ID_HERE` — get one task.
4. `PUT http://localhost:3000/api/tasks/PASTE_ID_HERE` — update it using a JSON body.
5. `DELETE http://localhost:3000/api/tasks/PASTE_ID_HERE` — delete it.
6. Try GET with that deleted ID; the API should return `404`.

## Test with curl

Create:
```bash
curl -X POST http://localhost:3000/api/tasks -H "Content-Type: application/json" -d "{\"title\":\"Learn Express\",\"description\":\"Practice CRUD\",\"status\":\"pending\"}"
```

Read all:
```bash
curl http://localhost:3000/api/tasks
```

Read one (replace `TASK_ID`):
```bash
curl http://localhost:3000/api/tasks/TASK_ID
```

Update:
```bash
curl -X PUT http://localhost:3000/api/tasks/TASK_ID -H "Content-Type: application/json" -d "{\"title\":\"Learn Express\",\"description\":\"CRUD completed\",\"status\":\"completed\"}"
```

Delete:
```bash
curl -X DELETE http://localhost:3000/api/tasks/TASK_ID
```

## Project structure

```text
rest-api-with-express/
├── data/
│   └── tasks.json
├── .gitignore
├── package.json
├── postman_collection.json
├── README.md
└── server.js
```

## HTTP status codes
- `200 OK` — successful read, update or delete.
- `201 Created` — task created.
- `400 Bad Request` — invalid JSON or task data.
- `404 Not Found` — task or route does not exist.
- `500 Internal Server Error` — unexpected server error.

## Note
This is an educational internship practice project. It uses a local JSON file instead of a production database.
