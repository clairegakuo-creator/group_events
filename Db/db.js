//file that will create our connection pool
import pg from "pg";
import dotenv from "dotenv";
import chalk from "chalk";

dotenv.config({
    path: new URL("../.env", import.meta.url)
});
//declare and initalize our connection pool
const { Pool} = pg

const pool = new Pool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    port: process.env.DB_PORT,//5432 constant
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
})
//successfull connection
pool.on("connect", () => {
    console.log(chalk.green("Database connected successfull!!"))
})
//if we get an error
pool.on("error", () => {
    console.log(chalk.red("Database connection failed!!", error.message))
})

export default pool