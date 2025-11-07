require('dotenv').config()

const express = require("express")
const app = express()
const port = 3600 

app.get('/',(req, res)=> {
    res.send("Hello World" )
})
app.get('/youtub',(req, res)=> {
    res.send("Hello youtub" )
})

app.get('/login ',(req, res)=> {
    res.send('<h2> please login our page </h2> ')
})



app.listen(process.env.PORT, ()=>{
    console.log(`Example app listen on port ${port}`);
    
})