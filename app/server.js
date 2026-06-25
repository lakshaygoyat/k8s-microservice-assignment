const express = require("express");
const mysql = require("mysql2/promise");

const app = express();

const pool = mysql.createPool({
 host: process.env.DB_HOST,
 user: process.env.DB_USER,
 password: process.env.DB_PASSWORD,
 database: process.env.DB_NAME,
 waitForConnections:true,
 connectionLimit:10
});

app.get("/employees", async(req,res)=>{
 try{
   const [rows] =
     await pool.query("SELECT * FROM employees");

   res.json(rows);
 }
 catch(err){
   res.status(500).send(err.message);
 }
});

app.listen(3000,()=>{
 console.log("running");
});