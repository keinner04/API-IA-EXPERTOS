import moongose from "mongoose"

const HistorialSchema = new moongose.Schema({
    rol: { type: String },
    texto: { type: String }
})


export default moongose.model("registro", HistorialSchema)