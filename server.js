require("dotenv").config()

const app = require("./src/index.js")

const PORT= process.env.PORT

app.listen(PORT,()=>{
	console.log(`this server is run on the http://localhost:${PORT}`)
})