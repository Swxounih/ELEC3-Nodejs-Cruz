// Armel Meinard Y. Cruz
// IV-BSIT-B
// Activity N1 - Setup
// 11/29/2026

// Create a project folder named n1-setup. 
// 1. Verify your installation by running node -v and npm -v. Take a screenshot. 
// 2. Initialize the project with npm init and fill in the name, version, description, entry point, and 
// author (your name). 
// 3. Install at least two npm packages with npm install. Install at least one as a regular 
// dependency and one as a development dependency (for example nodemon using npm install 
// D nodemon). 
// 4. Add a start script to package.json and create an index.js that prints a message with your 
// name. Run it using npm start. 
// 5. In a file named N1_answers (PDF or DOCX), explain in your own words the purpose of these 
// package.json fields: name, version, description, main, scripts, dependencies, 
// devDependencies. Also answer: What is the node_modules folder, and why is it not included 
// when you submit or share a project?

const express = require("express");

const app = express();
const port = 3000;

app.get("/", (req, res) => {
  res.send(
    "Hi, My Name is Armel Meinard Cruz, tonight I studying node packages. Right now i decided to install express package and run a simple server using express.",
  );
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});

// To run this code, make sure you have Node.js installed. Then, follow these steps:
// 1. Create a new directory for your project and navigate into it.
// 2. Run `npm init -y` to create a package.json file.
// 3. Run `npm install express` to install the express package.
// 4. Run `node index.js` or `npm start` to start the server.
// Also, you can use `npx prettier --write index.js` to format your code using Prettier.
// the prettier package is installed as a dev dependency, so you can use npx to run it without installing it globally. Prettier will automatically format your code according to its default rules, making it more readable and consistent.

