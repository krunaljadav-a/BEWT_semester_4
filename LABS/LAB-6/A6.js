const { error } = require("console");
const fs = require("fs");

fs.mkdir("my-data", (err) => {
    if (err === "EEXIST") {
     
     return   console.log("file already exists ")
    }
    console.log("file created succesfully")
})