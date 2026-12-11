const mongoose = require('mongoose');
const URI = process.env.MONGODB_URI

mongoose.connect(URI)
.then(()=>{
    console.log(`Connection to Database successful`)
})
.catch(()=>{
    console.log(`Error connecting to Database`, error.message)
})