const express = require("express")

const app = express()

app.use(express.json());

app.get("/",(req,res)=>{
    res.status(200).json({
        message: "Welcome"
    })
})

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