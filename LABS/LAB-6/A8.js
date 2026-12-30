// Write a program that copies a file named source.txt to a new file named
// backup.txt using fs.copyFile()

const fs = require("fs");

fs.copyFile("./source.text", "backup.text", (err) => {
  if (err) {
    console.log(err.message);
    return;
  }
    console.log("file successfully backup ")
});
