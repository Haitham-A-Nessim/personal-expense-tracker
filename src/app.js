const express = require('express')
const app = express()
require('./db/mongoose')
const userRouter = require('./routers/user')
const expenseRouter = require('./routers/expense')

app.use(express.json())
app.use(userRouter)
app.use(expenseRouter)





const port = process.env.PORT||3000

app.listen(port, ()=>{
    console.log('Working on port: '+port+"!")
})