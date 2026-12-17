import express from "express"
import dotenv from "dotenv"
import cors from "cors"


dotenv.config()


const app = express()

const PORT = process.env.PORT ||3000


app.get("/api/users",(req,res)=>{

})


app.use(cors())

app.use(express.json())


app.listen(PORT,()=>{

console.log(`server is running on http://localhost:${PORT}`);



})