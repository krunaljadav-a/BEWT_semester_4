const http = require("http");

http
  .createServer((req, res) => {
    if (req.url == "/contact") {
      res.end("this is home page 1");
    } else if (req.url == "/page1") {
      res.end("this is list page 1");
    } else if (req.url == "/page2") {
      res.end("this is page 2 ");
    } else if (req.url == "/page 3") {
      res.end("this is page 3 ");
    } else if (req.url == "/page4") {
      res.end("this is page 4 ");
    } else if (req.url == "/page5") {
      res.end("this is page 5 ");
    } else {
      res.end("this is home page");
    }
  })
  .listen(3000, () => {
    console.log("Server running on @3000");
  });
