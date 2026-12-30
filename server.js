import express from 'express' //is a node js framework
import chalk from 'chalk'
import pool from './Db/db.js';
import dotenv from "dotenv"

dotenv.config()

const PORT = process.env.PORT
const PORT = process.env.PORT 
const app = express();
//middleware
app.use(express.json()) //this an express inbuilt method for reading json data
//endpoints
//health
app.get("/health", (req, res) => {
    res.json({ status: "ok" })
})
const startServer = async () => {
    try {
        await pool.query("SELECT NOW()");
        console.log(chalk.green("Postgres connected successfully!!"))

        app.listen(PORT, () => {
            console.log(chalk.green(`server is running on http://localhost:${PORT}`))
        })

    } catch (error) {
        console.log(chalk.red(`database connection failed with error: ${error.message}`))

        process.exit(1)
    }
}



startServer()
startServer()
