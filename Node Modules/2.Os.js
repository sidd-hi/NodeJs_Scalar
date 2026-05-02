// get info of the current system
//website who check system compatibility 
// like game certain conditions are required

const os = require('os')

console.log(os.arch())
console.log(os.platform())
console.log(os.networkInterfaces())
console.log(os.cpus())
console.log(os.totalmem)
console.log(os.freemem())