
// B  9. Write a program that prints how long the system has been running (uptime) in 
// seconds and in hours.

const os = require('os')
const sec = os.uptime()
 const hour = sec/3600
console.log("up time in sec: ",sec.toFixed(2))
console.log("up time in hour: ",hour.toFixed(2))
