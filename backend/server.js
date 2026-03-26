const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv')
const db = require('./config/db')
const colors = require('colors')
const loginRouter = require('./routes/loginRoutes')

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api',loginRouter)

app.listen(8081,()=>{
    console.log(`Server running on port 8081`.bgMagenta.white);
})