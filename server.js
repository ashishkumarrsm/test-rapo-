const express= require("express")

const app = express();
app.get("/",(req,res)=>{
		res.send(`hello`);
		}
	)

app.lession(3000,console.log (`this server is run in the port 3000`))



