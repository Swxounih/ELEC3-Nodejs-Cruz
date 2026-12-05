
// Armel Meinard Y. Cruz
// IV BSIT B
// n5-middleware
// 12/6/2026


const http = require('http');

const PORT = 8001;

// Sample student records
let students = [
    { id: 1, name: 'Juan Dela Cruz', age: 20, course: 'BSIT' },
    { id: 2, name: 'Maria Santos', age: 21, course: 'BSCS' },
    { id: 3, name: 'Pedro Reyes', age: 19, course: 'BSIT' }
];

// MIDDLEWARE 1: Logger
function loggerMiddleware(req, res, next) {
    const dateTime = new Date().toLocaleString();

    console.log(`[${dateTime}] ${req.method} ${req.url}`);

    next();
}

// MIDDLEWARE 2: JSON Header
function jsonMiddleware(req, res, next) {
    res.setHeader('Content-Type', 'application/json');

    next();
}

// Run middleware functions in order
function runMiddleware(req, res, middlewares, routeHandler) {
    let index = 0;

    function next() {
        if (index < middlewares.length) {
            const middleware = middlewares[index];
            index++;

            middleware(req, res, next);
        } else {
            routeHandler(req, res);
        }
    }

    next();
}

// Helper function for sending JSON responses
function sendJSON(res, statusCode, data) {
    res.writeHead(statusCode);
    res.end(JSON.stringify(data));
}

// ROUTE HANDLER
function handleRoutes(req, res) {
    const url = new URL(req.url, `http://${req.headers.host}`);
    const pathname = url.pathname;

    // GET - Retrieve all students
    if (req.method === 'GET' && pathname === '/api/students') {
        return sendJSON(res, 200, students);
    }

    // GET - Retrieve one student
    if (req.method === 'GET' && pathname.startsWith('/api/students/')) {
        const id = Number(pathname.split('/')[3]);

        const student = students.find(student => student.id === id);

        if (!student) {
            return sendJSON(res, 404, {
                message: 'Student not found.'
            });
        }

        return sendJSON(res, 200, student);
    }

    // POST - Add a student
    if (req.method === 'POST' && pathname === '/api/students') {
        return readRequestBody(req, res, (data) => {
            if (!data.name || !Number.isInteger(data.age) ||
                data.age <= 0 || !data.course) {
                return sendJSON(res, 400, {
                    message: 'Please provide a valid name, age, and course.'
                });
            }

            const newStudent = {
                id: students.length > 0
                    ? Math.max(...students.map(student => student.id)) + 1
                    : 1,
                name: data.name,
                age: data.age,
                course: data.course
            };

            students.push(newStudent);

            sendJSON(res, 201, {
                message: 'Student added successfully.',
                student: newStudent
            });
        });
    }

    // PUT - Update a student
    if (req.method === 'PUT' && pathname.startsWith('/api/students/')) {
        const id = Number(pathname.split('/')[3]);

        const student = students.find(student => student.id === id);

        if (!student) {
            return sendJSON(res, 404, {
                message: 'Student not found.'
            });
        }

        return readRequestBody(req, res, (data) => {
            if (!data.name || !Number.isInteger(data.age) ||
                data.age <= 0 || !data.course) {
                return sendJSON(res, 400, {
                    message: 'Please provide a valid name, age, and course.'
                });
            }

            student.name = data.name;
            student.age = data.age;
            student.course = data.course;

            sendJSON(res, 200, {
                message: 'Student updated successfully.',
                student: student
            });
        });
    }

    // DELETE - Remove a student
    if (req.method === 'DELETE' && pathname.startsWith('/api/students/')) {
        const id = Number(pathname.split('/')[3]);

        const index = students.findIndex(student => student.id === id);

        if (index === -1) {
            return sendJSON(res, 404, {
                message: 'Student not found.'
            });
        }

        const deletedStudent = students.splice(index, 1);

        return sendJSON(res, 200, {
            message: 'Student deleted successfully.',
            student: deletedStudent[0]
        });
    }

    // Unknown endpoint
    sendJSON(res, 404, {
        message: 'Endpoint not found.'
    });
}

// Read JSON request body
function readRequestBody(req, res, callback) {
    let body = '';

    req.on('data', chunk => {
        body += chunk;
    });

    req.on('end', () => {
        try {
            const data = JSON.parse(body);
            callback(data);
        } catch (error) {
            sendJSON(res, 400, {
                message: 'Invalid JSON data.'
            });
        }
    });
}

// Create server
const server = http.createServer((req, res) => {
    const middlewares = [
        loggerMiddleware,
        jsonMiddleware
    ];

    runMiddleware(req, res, middlewares, handleRoutes);
});

// Start server
server.listen(PORT, () => {
    console.log(`Student API running at http://localhost:${PORT}`);
});
