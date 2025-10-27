import express from "express"
import rutas from "./Routers/proyecto.js"
import mongoose from "mongoose"
import 'dotenv/config'


const app = express()
app.use(express.json())
app.use(express.static('public'))


app.use('/', rutas)

mongoose.connect(process.env.MONGO_CNX)
    .then(() => console.log('Conectado a la BD'));

app.listen(process.env.PORT, () => {
    console.log(`SERVIDOR ESCUCHANDO ${"http://localhost:5000/index.html"} `);
})
