// Write a program that parses the given URL, Print protocol, hostname, pathname,
// and query parameters separately.

const child = require("child_process");
const { myurl } = new URL("https://darshanums.in/Login.aspx");

const url = new URL("https://darshanums.in/Login.aspx");

console.log("protocol:", url.protocol);
console.log("hostname:", url.hostname);
console.log("pathname:", url.pathname);

console.log("query parameters:");
for (const [key, value] of url.searchParams) {
  console.log(`${key}: ${value}`);
}
