const express = require("express")
const dotenv = require("dotenv")
const app = express()
const dbConnection = require("./databaseConnection")

const userRouter = require("./routes/users")
const bookRouter = require("./routes/books")

dotenv.config()
dbConnection()
app.use(express.json());

app.get("/",(req,res)=>{
    res.status(200).json({
        message: "Welcome Users"
    })
})

app.use("/users",userRouter)
app.use("/books",bookRouter)

//using app.all have consist all methods = get,push,put,delete,patch
// app.all("*",(req,res)=>{
//     res.status(200).json({
//         message: "Not"
//     })
// })

const PORT = 8081

app.listen(PORT,()=>{
    console.log(`http://localhost:${PORT}`);
    
})