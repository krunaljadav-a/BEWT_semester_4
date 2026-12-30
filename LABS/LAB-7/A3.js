// Create a webapp in NodeJS which reads files like about.txt, contact.txt and
// display it using http core module

const http = require("http");
const fs = require("fs");
const { error } = require("console");



http
  .createServer((req, res) => {
    if (req.url == "/") {
     fs.readFile("about.txt", (error, data) => {
  if (error) {
    console.log(error);
    return;
  } else res.end(data);
});
    }
  })
  .listen(3000, () => {
    console.log("Server running on @3000");
  });
