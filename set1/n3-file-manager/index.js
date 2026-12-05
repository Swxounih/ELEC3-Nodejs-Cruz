// Armel Meinard Y. Cruz
// IV-BSIT-B
// Activity N3 - File Manager
// 11/29/2026

// create a project folder named n3-file-manager with a program that can create, read, update, and 
// delete text files. 
// 1. All files must be stored in a subfolder named files. Build every file path with path.join() — do 
// not type full paths by hand. 
// 2. Support these commands: create a file with content, read a file, update a file by appending text, 
// and delete a file. Example: node index.js create notes.txt "Hello". 
// 3. Add a list command that displays every file in the files folder with its full path, file name, 
// extension, and contents. Use path.basename() and path.extname(). 
// 4. The files folder must contain at least three text files created by your program. 
// 5. Handle errors properly: reading or deleting a file that does not exist must show a message, not a 
// crash. 


const fs = require("fs"); //filesystem 
const path = require("path");

const filesDir = path.join(__dirname, "files");

if (!fs.existsSync(filesDir)) {
    fs.mkdirSync(filesDir);
}

function getFilePath(filename) {
    if (path.basename(filename) !== filename || !filename.endsWith(".txt")) {
        throw new Error("Only .txt files are allowed.");
    }

    return path.join(filesDir, filename);
}

function create(filename, content) {
    fs.writeFileSync(getFilePath(filename), content, { flag: "wx" });
    console.log("File created successfully.");
}

function read(filename) {
    console.log(fs.readFileSync(getFilePath(filename), "utf8"));
}

function update(filename, content) {
    fs.appendFileSync(getFilePath(filename), content);
    console.log("File updated successfully.");
}

function remove(filename) {
    fs.unlinkSync(getFilePath(filename));
    console.log("File deleted successfully.");
}

function list() {
    const filenames = fs.readdirSync(filesDir);

    if (filenames.length === 0) {
        console.log("No files found.");
        return;
    }

    console.log("\n--- Stored Files ---");

    filenames.forEach(filename => {
        const filePath = getFilePath(filename);

        console.log("\nFull Path:", filePath);
        console.log("File Name:", path.basename(filePath));
        console.log("Extension:", path.extname(filePath));
        console.log("Contents:", fs.readFileSync(filePath, "utf8"));
        console.log("------------------------------");
    });
}

function showMenu() {
    console.log(`
================================
         FILE MANAGER
================================

  COMMAND       DESCRIPTION

  create        Create a new text file
  read          Read a text file
  update        Append text to a file
  delete        Delete a text file
  list          Display all stored files

================================
 USAGE
================================

  node index.js create notes.txt "Hello"
  node index.js read notes.txt
  node index.js update notes.txt "New text"
  node index.js delete notes.txt
  node index.js list

================================
`);
}

const commands = { create, read, update, delete: remove, list };

const [command, filename, ...content] = process.argv.slice(2);

try {
    if (!command || !commands[command]) {
        showMenu();
    } else if (command === "list") {
        list();
    } else if (!filename) {
        console.log("Filename is required.");
        showMenu();
    } else if (["create", "update"].includes(command) && content.length === 0) {
        console.log("Content is required.");
        showMenu();
    } else {
        commands[command](filename, content.join(" "));
    }
} catch (error) {
    if (error.code === "ENOENT") {
        console.log("File does not exist.");
    } else if (error.code === "EEXIST") {
        console.log("File already exists.");
    } else {
        console.log(error.message);
    }
}
