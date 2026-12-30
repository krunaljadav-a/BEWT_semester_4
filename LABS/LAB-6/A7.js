// Write a program that creates a folder named my-data using fs.mkdir(). If the
// folder already exists, show an appropriate message.

const fs = require("fs");



fs.readdir("../", (err, file)=> {
    if (err) {
        console.log(err);
        return
    }
    file.forEach(i => {
    console.log(i)
});
} )


