import config from "dotenv/config"
import express from "express"
import type {Response, Request} from "express"

const app = express()

const port = process.env.PORT

app.get("/", (req: Request, res: Response) => {
	res.send("Hello from Express")
})

app.listen(port, ()=>{
	console.log("App is running on port",port)
})
