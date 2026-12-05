# N5 - Student REST API

**Developer:** Armel Meinard Y. Cruz
**Section:** IV BSIT B

## Description

A simple Student REST API built using Node.js and the built-in HTTP module and Test using POSTMAN. It supports CRUD operations using an array to store student records

## How to Run

```bash
node server.js
```

Server URL: `http://localhost:8001/`

## API Endpoints

| Method | Endpoint              | Description                                                                                            |
| ------ | --------------------- | ------------------------------------------------------------------------------------------------------ |
| GET    | `/api/students`     | Retrieves all students.                                                                                |
| GET    | `/api/students/id`  | Get specific data for spefic student ID                                                                |
| POST   | `/api/students`     | Adds a new students. (Note use postman or any api testing platform to test this)                       |
| PUT    | `/api/students/:id` | Updates an existing student's information. (Note use postman or any api testing platform to test this) |
| DELETE | `/api/students/:id` | Deletes a student by ID. (Note use postman or any api testing platform to test this)                  |

## Technologies Used

- Node.js
- Built-in HTTP module
- JavaScript
- JSON
- POSTMAN
