//  Write a program using fs.watch() to monitor changes in watchme.txt. Whenever
// file content changes, print: “File Change

const fs = require("fs");
const cp = require("child_process");
const { exit } = require("process");
const { match } = require("assert");
var count = 0;
console.log("star watching")
fs.watch("./source.text", (event) => {
  if (event === "change") {
    console.log("file change", count);
    count++;
    const data = fs.readFileSync("./source.text");
    check(data, "101");
  }
});

function stop() {
  exit();
}

function check(inp, demo) {
  if (inp.includes(demo)) {
    console.log(demo);
    exit();
  }
}

//abc101a
//101
