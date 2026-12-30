// Create a program that writes the text into a file named output.txt
const fs = require("fs");

fs.writeFile("./data.txt", "write something", (err) => {
    if (err) {
      console.log(err);
    } else {
      console.log("write succcesfully");
    }
  }
);
