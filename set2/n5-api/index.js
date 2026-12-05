
// Armel Meinard Y. Cruz
// IV BSIT B
// n5-api
// 12/6/2026

const http = require('http');

// Sample student data
let students = [
    { id: 1, name: "Armel Cruz", age: 21, course: "BSIT" },
    { id: 2, name: "John Santos", age: 20, course: "BSCS" },
    { id: 3, name: "Mark Reyes", age: 22, course: "BSIT" }
];

// Function to send JSON responses
function sendJSON(res, statusCode, data) {
    res.writeHead(statusCode, {
        'Content-Type': 'application/json'
    });

    res.end(JSON.stringify(data));
}

// Function to read JSON request body
function getRequestBody(req) {
    return new Promise((resolve, reject) => {
        let body = '';

        req.on('data', chunk => {
            body += chunk;
        });

        req.on('end', () => {
            try {
                resolve(JSON.parse(body));
            } catch (error) {
                reject(error);
            }
        });

        req.on('error', error => {
            reject(error);
        });
    });
}


// Create HTTP Server
const server = http.createServer(async (req, res) => {

    const url = new URL(req.url, `http://${req.headers.host}`);
    const pathname = url.pathname;
    const method = req.method;

    // GET /api/students - Get all students
    if (pathname === '/api/students' && method === 'GET') {
        sendJSON(res, 200, students);
    }

    // POST /api/students - Add a new student
    else if (pathname === '/api/students' && method === 'POST') {
        try {
            const data = await getRequestBody(req);

            if (!data.name || !data.age || !data.course ||
                !Number.isInteger(data.age) || data.age <= 0) {
                sendJSON(res, 400, {
                    message: "Please provide a valid name, age, and course."
                });
                return;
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
                message: "Student added successfully!",
                student: newStudent
            });

        } catch (error) {
            sendJSON(res, 400, {
                message: "Invalid JSON request body."
            });
        }
    }

    // GET /api/students/:id - Get one student
    else if (pathname.startsWith('/api/students/') && method === 'GET') {
        const id = Number(pathname.split('/')[3]);

        const student = students.find(student => student.id === id);

        if (student) {
            sendJSON(res, 200, student);
        } else {
            sendJSON(res, 404, {
                message: "Student not found."
            });
        }
    }

    // PUT /api/students/:id - Update a student
    else if (pathname.startsWith('/api/students/') && method === 'PUT') {
        const id = Number(pathname.split('/')[3]);

        const student = students.find(student => student.id === id);

        if (!student) {
            sendJSON(res, 404, {
                message: "Student not found."
            });
            return;
        }

        try {
            const data = await getRequestBody(req);

            if (!data.name || !data.age || !data.course ||
                !Number.isInteger(data.age) || data.age <= 0) {
                sendJSON(res, 400, {
                    message: "Please provide a valid name, age, and course."
                });
                return;
            }

            student.name = data.name;
            student.age = data.age;
            student.course = data.course;

            sendJSON(res, 200, {
                message: "Student updated successfully!",
                student: student
            });

        } catch (error) {
            sendJSON(res, 400, {
                message: "Invalid JSON request body."
            });
        }
    }

    // DELETE /api/students/:id - Delete a student
    else if (pathname.startsWith('/api/students/') && method === 'DELETE') {
        const id = Number(pathname.split('/')[3]);

        const index = students.findIndex(student => student.id === id);

        if (index !== -1) {
            const deletedStudent = students.splice(index, 1)[0];

            sendJSON(res, 200, {
                message: "Student deleted successfully!",
                student: deletedStudent
            });
        } else {
            sendJSON(res, 404, {
                message: "Student not found."
            });
        }
    }

    // Handle unknown routes
    else {
        sendJSON(res, 404, {
            message: "API endpoint not found."
        });
    }

});


// Start Server
const PORT = 8001;

server.listen(PORT, () => {
    console.log(`Student API is running at http://localhost:${PORT}`);
});
