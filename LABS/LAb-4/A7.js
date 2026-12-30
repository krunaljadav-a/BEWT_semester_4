// B  7. Write a program that prints the total memory and free memory in GB 

const os = require('os');

const total = (os.totalmem / 1024 ** 3)
const free = (os.freemem / 1024 ** 3)
 console.log(total)
 console.log(free)