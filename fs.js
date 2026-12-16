const fs = require('fs');
function read (err,data ){
console.log(`this is the data ${data } \n`)
}
fs.readFile("a.txt","utf-8",read)
fs.readFile("b.txt","utf-8",read)
