# ELEC 3 – Node.js Programming (Self-Paced Learning Assignment)

**Name:** Armel Meinard Y. Cruz<br>
**Section:** IV-BSIT B<br>
**Course:** ELEC 3 – Node.js Programming<br>
**Instructor:** Carl Gustaf Patrik B. Ferrer

## Overview

This repository holds my completed activities for ELEC 3 (Node.js Programming), split into two sets.

- **Set 1** covers project setup and package management, modular code with custom and built-in modules, and file system operations.
- **Set 2** covers building a plain HTTP server, a CRUD REST API, and a reusable middleware pipeline — all with Node.js core modules (plus Express in the introductory activity).

Every activity lives in its own folder and runs independently.

## Prerequisites

- **Node.js 18+** — check with `node -v`
- **npm 9+** — check with `npm -v`

Only `set1/n1-setup` needs dependencies installed (`npm install`). The other activities use Node.js built-in modules only.

## Activity Summary

### Set 1

| No. | Title | Status | How to Run |
| :-- | :-- | :--: | :-- |
| [n1-setup](set1/n1-setup) | Project Setup and Package Management | ✅ done | `npm install` then `npm start` |
| [n2-calculator](set1/n2-calculator) | Modular Calculator | ✅ done | `node index.js <num1> <operator> <num2>` |
| [n3-file-manager](set1/n3-file-manager) | File Manager (Create, Read, Update, Delete) | ✅ done | `node index.js <command> [file] [content]` |

### Set 2

| No. | Title | Status | How to Run |
| :-- | :-- | :--: | :-- |
| [n4-server](set2/n4-server) | Basic HTTP Server | ✅ done | `node server.js` |
| [n5-api](set2/n5-api) | Student REST API | ✅ done | `node index.js` |
| [n6-middleware](set2/n6-middleware) | Custom Middleware Pipeline | ✅ done | `node index.js` |

> **Ports:** `n4-server` listens on **8000**. `n5-api` and `n6-middleware` both listen on **8001**, so run only one of those two at a time.

## Activity Details

### N1 – Project Setup and Package Management

**Folder:** `set1/n1-setup`

Initialized an npm project, installed one runtime dependency and one development dependency, added a `start` script, and created an Express server that prints my name.

```bash
cd set1/n1-setup
npm install
npm start
```

Open <http://localhost:3000> to see the message.

- **Dependency:** `express` `^5.3.0`
- **Dev dependency:** `prettier` `^3.10.1` (run with `npx prettier --write index.js`)
- **Script:** `"start": "node index.js"`
- **Written answers:** [docs/N1_answer.md](docs/N1_answer.md) — explains the `package.json` fields and why `node_modules` is not shared.

| Node.js and npm versions | `npm init` |
| :---: | :---: |
| ![Node and npm versions](set1/screenshots/n1-packages%20installed.png) | ![npm init](set1/screenshots/npm-init.png) |

### N2 – Modular Calculator

**Folder:** `set1/n2-calculator`

A calculator split across modules. `operation.js` exports the arithmetic functions, `formatter.js` formats the output sentence, and `index.js` reads the arguments from the command line and wires everything together.

```bash
cd set1/n2-calculator
node index.js 12 + 8
npm start -- 12 + 8
```

Supported operators: `+`, `-`, `*`, `/`, `%`

**Error handling:** invalid numbers, a missing operator, an unknown operator, and division or modulus by zero all print a clear error message instead of a wrong answer.

**Built-in module used:** `path` (prints the running file name with `path.basename(__filename)`).

![Calculator run](set1/screenshots/n2-calculator.png)

### N3 – File Manager

**Folder:** `set1/n3-file-manager`

A command-line program that creates, reads, updates (appends to), and deletes text files. Every file is stored inside the `files/` subfolder, and every path is built with `path.join()`.

```bash
cd set1/n3-file-manager
node index.js list
node index.js create notes.txt "Hello"
node index.js read notes.txt
node index.js update notes.txt "More text"
node index.js delete notes.txt
```

| Command | Description |
| :-- | :-- |
| `create <file> <content>` | Create a new `.txt` file (fails if it already exists) |
| `read <file>` | Print the file contents |
| `update <file> <content>` | Append text to an existing file |
| `delete <file>` | Delete the file |
| `list` | Show the full path, file name, extension, and contents of every stored file |

**Safety and errors:** only `.txt` file names are accepted (no paths), and a missing file (`ENOENT`) or duplicate file (`EEXIST`) prints a message instead of crashing.

The `files/` folder already contains three files created by the program: `myPassword.txt`, `takeMeds.txt`, and `try.txt`.

### N4 – Basic HTTP Server

**Folder:** `set2/n4-server`

A web server built with the built-in `http` module. It serves three HTML pages and returns a custom 404 page for anything else.

```bash
cd set2/n4-server
node server.js
```

Server URL: <http://localhost:8000>

| Route | Response |
| :-- | :-- |
| `/` | Welcome page with my name and section |
| `/about` | Short "About Me" page |
| `/contact` | Contact information |
| anything else | `404 – Page Not Found` |

| Home page | About page | 404 page |
| :---: | :---: | :---: |
| ![Home page](set2/screenshots/n4_server.png) | ![About page](set2/screenshots/Screenshot%202026-12-06%20005635.png) | ![404 page](set2/screenshots/n4_server_404.png) |

### N5 – Student REST API

**Folder:** `set2/n5-api`

A JSON REST API for student records, built with the `http` module and tested with Postman. Records are kept in an in-memory array, so changes last until the server stops.

```bash
cd set2/n5-api
node index.js
```

Server URL: <http://localhost:8001>

| Method | Endpoint | Description |
| :-- | :-- | :-- |
| `GET` | `/api/students` | Get all students |
| `GET` | `/api/students/:id` | Get one student by ID |
| `POST` | `/api/students` | Add a new student |
| `PUT` | `/api/students/:id` | Update a student's information |
| `DELETE` | `/api/students/:id` | Delete a student by ID |

**Request body for `POST` and `PUT`:**

```json
{
  "name": "Armel Cruz",
  "age": 21,
  "course": "BSIT"
}
```

**Validation:** `name`, `age`, and `course` are required; `age` must be a positive whole number. Invalid input returns `400`, and an unknown ID returns `404`. Malformed JSON returns `400` as well.

| All students | Specific ID | Add student |
| :---: | :---: | :---: |
| ![Get all students](set2/screenshots/n5_api/apistudents.png) | ![Get one student](set2/screenshots/n5_api/specificID.png) | ![Add student](set2/screenshots/n5_api/add_student.png) |

| Update student | Delete student |
| :---: | :---: |
| ![Update student](set2/screenshots/n5_api/update.png) | ![Delete student](set2/screenshots/n5_api/delete.png) |

### N6 – Custom Middleware Pipeline

**Folder:** `set2/n6-middleware`

The same student CRUD API, but every request now passes through a chain of middleware before it reaches the route handler. This mirrors how frameworks such as Express process requests.

```bash
cd set2/n6-middleware
node index.js
```

Server URL: <http://localhost:8001>

| Order | Middleware | What it does |
| :--: | :-- | :-- |
| 1 | `loggerMiddleware` | Prints `[date time] METHOD /url` to the console for every request |
| 2 | `jsonMiddleware` | Sets the `Content-Type: application/json` header |
| 3 | `handleRoutes` | Handles the CRUD route |

The `runMiddleware()` helper walks the array in order, calling each middleware's `next()` until the route handler runs. The endpoints, request bodies, and validation rules are the same as in N5 above.

| Get all | Get by ID | Post |
| :---: | :---: | :---: |
| ![Get all](set2/screenshots/n6_middleware/getall.png) | ![Get by ID](set2/screenshots/n6_middleware/getbyID.png) | ![Post](set2/screenshots/n6_middleware/post.png) |

| Update | Delete by ID |
| :---: | :---: |
| ![Update](set2/screenshots/n6_middleware/update.png) | ![Delete by ID](set2/screenshots/n6_middleware/deletebyID.png) |

## Repository Structure

```text
ELEC3-Nodejs-Cruz/
├── docs/
│   └── N1_answer.md          # Written answers for N1
├── set1/
│   ├── n1-setup/             # N1 – express + prettier setup
│   ├── n2-calculator/        # N2 – modular calculator
│   ├── n3-file-manager/      # N3 – text file CRUD
│   └── screenshots/
└── set2/
    ├── n4-server/            # N4 – HTTP server on :8000
    ├── n5-api/               # N5 – REST API on :8001
    ├── n6-middleware/        # N6 – API with middleware on :8001
    └── screenshots/
```

## Notes

- `set1/n1-setup/node_modules/` is git-ignored and can be restored at any time with `npm install`.
- The N5 and N6 APIs store data in memory; restarting the server resets the records.
