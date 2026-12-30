// 1. Write a Node.js program that prints the directory name, file name, file extension,
// and full path of the code file.

const path = require("path");

console.log("directory name: ", path.dirname(__pathname));
