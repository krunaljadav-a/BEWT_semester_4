// Create an EventEmitter instance, register an event "greet" and print a message
// when triggered. Fire that event manually.
const EventEmitter = require("node:events");

const myemit = new EventEmitter();

myemit.on("greet", () => {
  console.log("hello world");
});

myemit.emit("greet");
