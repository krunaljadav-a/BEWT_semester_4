// A  2. Create a program that joins "users", "arjun", "documents", "project" into a single
// path using path.join().

const Path = require("path");
const join = Path.join("user", "arjun", "document", "project");
console.log(join);
