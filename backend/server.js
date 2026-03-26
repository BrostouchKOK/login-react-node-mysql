const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv')

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.listen(8081,()=>{
    console.log("listening...")
})