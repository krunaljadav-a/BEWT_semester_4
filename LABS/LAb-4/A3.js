// A  3. Write  a  program  to  fix  the  path="//folder//subfolder////file.txt"  using 
// path.normalize() and display the clean normalised path. 
const path = require("path");
const paths = "//folder//subfolder////file.txt"
console.log("path: ",path.normalize(paths))