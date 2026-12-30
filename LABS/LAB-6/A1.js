// 1. Write a Node.js program that uses fs.readFile() to read a file named data.txt
// asynchronously and print its content on the console.

const { error } = require("console");
const fs = require("fs");

fs.readFile("data.txt", "utf-8", (error, data) => {
  if (error) {
    console.log(error);
  } else {
    console.log(data);
  }
});
