# N5 – Student REST API

**Developer:** Armel Meinard Y. Cruz<br>
**Section:** IV-BSIT B<br>
**Activity:** ELEC 3 – Node.js Programming

## Description

A simple Student REST API built with Node.js and the built-in `http` module, tested with Postman. It supports full CRUD operations over an in-memory array of student records.

## How to Run

```bash
node index.js
```

Server URL: <http://localhost:8001>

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

`name`, `age`, and `course` are required, and `age` must be a positive whole number. Invalid input returns `400`; an unknown ID returns `404`.

> **Note:** Use Postman or any API testing tool to send `POST`, `PUT`, and `DELETE` requests. Records are stored in memory, so they reset when the server stops.

## Technologies Used

- Node.js
- Built-in `http` module
- JavaScript
- JSON
- Postman
