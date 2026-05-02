const fs = require('fs')
// //reading a file

// let fileContent = fs.readFileSync('f1.txt')

// console.log('data of file 1->'+ fileContent)

// //write in a file

// fs.writeFileSync('f2.txt', "This is file 2")

// //update 
// fs.appendFileSync('f3.txt', " This is file 3 updated")
// console.log('File is written')

// //delete
// fs.unlinkSync('f2.txt')
// console.log('File is deleted')


//Directory
// creation
// fs.mkdirSync('myDirectory')
//check content
let folderPath = 'C:\\Users\\siddh\\Desktop\\NODE COURSE\\Node Modules'


let folderContent = fs.readdirSync(folderPath)
console.log("FolderContent ",folderContent)

//check if directory exists or not
let doesExist = fs.existsSync('myDirectory')
console.log(doesExist)

//delete direcoty
fs.rmdirSync('myDirectory')
console.log('File is deleted')

//empty dir
