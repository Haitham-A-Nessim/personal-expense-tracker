const mongoose = require('mongoose')
mongoose.connect('mongodb://localhost:27017/expense-tracker').then(()=>{
    console.log("Connected to MongoDB!")
}).catch((err)=>{
    console.log("Error connecting:", err)
})