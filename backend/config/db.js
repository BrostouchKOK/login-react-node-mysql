const mysql = require("mysql2");
const colors = require('colors')

// Creaate connection
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Mysql@123",
    database: "crud_practice",
});

// Connect to mysql
db.connect((err)=>{
    if(err){
        console.log("Database connection failed",err)
    }else{
        console.log(`MySQL Connected...`.bgGreen);
    }
})

module.exports = db;