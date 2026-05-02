//used to got to any website or app like calculator or youtube or 
//even other files in vs code itself

const cp = require('child_process')

//cp.execSync('calc')

cp.execSync('start chrome https://www.youtube.com/')
console.log('output' + cp.execSync('node demo.js'))