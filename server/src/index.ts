import dotenv from 'dotenv';
import express from "express";
import cors from 'cors'
import { askGpt } from './controller';

dotenv.config()

const port = process.env.PORT || 3000

const app = express()
app.use(express.json())
app.use(cors())
app.post("/ai/ask", askGpt)

const main = () => {
    app.listen(port, () => console.log(`Server start on ${port} port`))
}

main()
