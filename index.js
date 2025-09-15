require('dotenv').config()
const express = require('express')
const app = express()  // made an app variable that has all the power of express
const port = 4000


app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get("/twitter",(req,res) =>{
    res.send("Bhai khulgya twitter wala")
})

app.get('/login',(req,res) =>{
    res.send('<h1>please login at chai and code</h1>')
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${process.env.PORT}`)
})
