const express = require('express')
const app = express()
require('dotenv').config()
require('./database/database')

app.use(express.json())



const PORT = 5800

app.listen(PORT, ()=>{
    console.log(`Server is running on ${PORT}`)
})