 const fs=require('fs')  

//reading a file
// let fileContent=fs.readFileSync('f1.txt')
// console.log('hi'+fileContent)

//write but old data is overwritten
// fs.writeFileSync('f2.txt','good file 2')

//update 
// fs.appendFileSync('f2.txt',' good file 2 updated')

//Delete a file
// fs.unlinkSync('f2.txt')

//Directories
//vcreate directory
//fs.mkdirSync('myDirectory')
//check content inside directory
let folderPath='C:\\Users\\Hp\\Documents\\Nodejs-Course\\myDirectory'
let folderContent=fs.readdirSync(folderPath)
console.log('folder content',folderContent)

//directory exist or not
let doesExist=fs.existsSync('myDirectory')
console.log('does directory exist?', doesExist)

//remove directory
fs.rmdirSync('myDirectory')
