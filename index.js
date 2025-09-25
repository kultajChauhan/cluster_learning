const cluster = require("node:cluster");
const os = require("os");
const express = require('express')
const process = require('node:process');

const totalCpus = os.cpus().length;

const PORT=7000

console.log("totalCpus", totalCpus);

if (cluster.isPrimary) {
  console.log(`Primary ${process.pid} is running`);

  // Fork workers.
  for (let i = 0; i < totalCpus; i++) {
    cluster.fork();
  }
}
else{
    const app=express()

    app.get('/',(req,res)=>{
        return res.json(`message: hello from express server ${process.pid}`)
    })
    app.listen(PORT,()=>{
        console.log(`server is started at port : ${PORT}`)
    })

}