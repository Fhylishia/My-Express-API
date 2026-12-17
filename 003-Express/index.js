import express from 'express'//is a node js framework
import chalk from 'chalk'
import productRoute from './Routes/product.routes.js';
 
const app = express();
//middleware
app.use(express.json())//thus is an express inbuilt method for reading json data

app.use("/products", productRoute)

//endpoint 
//health
app.get("/health",(req,res) => {
    res.json({status: "ok"})
})

   
app.listen(3001,() => {
    console.log(chalk.greenBright('server is running on http://localhost:3001'))
}) 