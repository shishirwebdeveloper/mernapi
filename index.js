const express = require("express");
const cluster = require("cluster");
const os = require("os");
const app = express();

const numCRUs = os.cpus().length;


if(cluster.isPrimary){
      console.log(process.pid);
       for(let i=0;i<numCRUs;i++){
            cluster.fork();  // Create worker
            console.log("shishir",cluster.fork().id);
       }
       cluster.on("exit",(worker)=>{
        cluster.fork();
        console.log(worker.process.pid);
       })
}
else
{
    app.get("/users",(req,res)=>{
        res.json({
            message:"User fetch",
            worker:process.pid
        })
    })
    app.get("/products",(req,res)=>{
        res.json({
            message:"product fetch",
            worker:process.pid
        })
    })
    app.listen(3000);
}