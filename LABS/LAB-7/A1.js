const http = require("http");

http
  .createServer((req, res) => {
    res.write(type.html(<h1>hellow guyss00000-------</h1>));
    res.end();
  })
  .listen(3000, () => {
    console.log("Server running on @3000");
  });
