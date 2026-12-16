const fs = require('fs');

const readFile = fs.readFileSync("a.txt","utf-8")

const readFileB= fs.readFileSync("b.txt","utf-8")
console.log(readFile)
console.log(readFileB)