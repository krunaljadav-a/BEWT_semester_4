// Create a program that appends the text into a file named output.txt.
const fs = require("fs");

fs.appendFile("./data.txt", "append file text", (err) => {
    if (err) console.log(err)
    console.log("append succesfully!!!")
})