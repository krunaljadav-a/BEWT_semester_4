//  Use fs.readFileSync() to read info.txt and print the content, Compare execution
// with the asynchronous version.

const { error } = require("console");
const fs = require("fs");
console.log("start")
const data=fs.readFileSync("data.txt", "utf-8")
    console.log(data)
    console.log("END")
