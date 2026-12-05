# N6 – Custom Middleware Pipeline

**Developer:** Armel Meinard Y. Cruz<br>
**Section:** IV-BSIT B<br>
**Activity:** ELEC 3 – Node.js Programming

## Description

This activity extends the N5 Student REST API by running every request through a chain of custom middleware functions before it reaches the route handler — the same idea used by frameworks such as Express.

## How It Works

`runMiddleware(req, res, middlewares, routeHandler)` walks the middleware array in order. Each middleware performs its task and calls `next()`, which advances to the next middleware; when the list is exhausted, `handleRoutes` runs.

| Order | Middleware | Purpose |
| :--: | :-- | :-- |
| 1 | `loggerMiddleware` | Logs `[date time] METHOD /url` to the console for every request. |
| 2 | `jsonMiddleware` | Sets the `Content-Type: application/json` response header. |
| 3 | `handleRoutes` | Handles the CRUD route. |

Example log output:

```text
[12/6/2026, 1:24:51 AM] GET /api/students
[12/6/2026, 1:24:58 AM] POST /api/students
```

## How to Run

```bash
node index.js
```

Server URL: <http://localhost:8001>

> **Note:** N5 and N6 both use port **8001**, so run only one of them at a time. Records are stored in memory and reset when the server stops.

## API Endpoints

| Method | Endpoint | Description |
| :-- | :-- | :-- |
| GET | `/api/students` | Retrieves all students. |
| GET | `/api/students/:id` | Retrieves a single student by ID. |
| POST | `/api/students` | Adds a new student. |
| PUT | `/api/students/:id` | Updates an existing student's information. |
| DELETE | `/api/students/:id` | Deletes a student by ID. |

### Request Body (POST and PUT)

```json
{
  "name": "Armel Cruz",
  "age": 21,
  "course": "BSIT"
}
```

## Technologies Used

- Node.js
- Built-in `http` module
- Custom middleware chain
- JavaScript
- JSON
- Postman
