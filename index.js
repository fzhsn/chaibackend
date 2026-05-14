import dotenv from "dotenv"
dotenv.config()
import express from "express"

const app = express()
const port = process.env.PORT

app.get("/", (req, res) => {
    res.send("Hello World")
})

app.get('/twitter', (req, res) => {
    res.send('fzhsn_')
})
app.get('/login', (req, res) => {
    res.send('<h1>please login at chai aur code</h1>')
})
app.listen(process.env.PORT, () => {
    console.log("Server is listening on port 3000")
})