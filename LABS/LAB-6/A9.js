//  Write a program that checks if the file config.json exists in the current directory
// using fs.existsSync() and prints the result.

const fs = require("fs");

if (
  fs.existsSync("./A8.js", (err) => {
    if (err) {
      console.log(err);
      console.log("file already exits");
      returnd;
    }
  })
) {
}
console.log("no such file exits ");
