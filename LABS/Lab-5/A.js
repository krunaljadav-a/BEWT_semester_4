const cp = require("child_process")
const { error } = require("console")
const { stdout, stderr } = require("process")


const { exec } = require("child_process");

exec("node -v", (error, stdout,stderr) => {
    
    if (stderr) {
        return;
    }
    if (error) {
        console.log("error")
    }
    console.log(stdout);
});