const os = require('os');

const cpus = os.cpus();

console.log(`Number of CPU cores: ${cpus.length}\n`);

console.log('Model name of each core:');
cpus.forEach((cpu, index) => {
  console.log(`  Core ${index}: ${cpu.model}`);
})


const networkInterfaces = os.networkInterfaces();
console.log('Network interface details:');
console.log(networkInterfaces);
