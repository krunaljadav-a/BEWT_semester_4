//  Write a program that uses child_process.spawn() to run the command to print
// files and folders of current directory.

const child = require("child_process");

const swan = child.spawn("cmd", ["/c", "dir"]);

swan.stdout.on("data", (data) => {
  console.log(data.toString());
});

swan.stderr.on("data", (data) => {
  console.log("Error:", data.toString());
});
