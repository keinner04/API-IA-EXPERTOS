import { GoogleGenAI } from "@google/genai";
import "dotenv/config"
import Registro from "../Models/proyecto.js"

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

let historial = [];

// IA1
const ia1 = async (req, res) => {
  let { tema } = req.body;

  const chat = ai.chats.create({
    model: "gemini-2.0-flash",
    history: historial,
    config: {
      systemInstruction: process.env.PROMT1
    }
  });

  const response = await chat.sendMessage({
    message: tema
  });

  let respuesta = response.text;

  res.json({ "respuesta": respuesta, "historial": historial })

};

// IA2 
const ia2 = async (req, res) => {
  let { tema } = req.body;

  const chat = ai.chats.create({
    model: "gemini-2.0-flash",
    history: historial,
    config: {
      systemInstruction: process.env.PROMT2
    }
  });

  const response = await chat.sendMessage({
    message: tema,
  });

  let respuesta = response.text;

  res.json({ "respuesta": respuesta, "historial": historial })

};

// BORRAR HISTORIAL
const borrar_historial = async (req, res) => {
  try {
    historial = []
    await Registro.deleteMany({})
    res.json({ msg: "HISTORIAL ELIMINADO CORRECTAMENTE" })
  }
  catch (error) {
    res.status(500).json({ msg: "ERROR AL ELIMINAR EL HISTORIAL" })
  }
}

const postAgregar = async (req, res) => {
  try {
    const { rol, texto } = req.body;
    const registro = new Registro({ rol, texto });

    await registro.save();

    res.json({ registro });
  } catch (error) {
    res.status(400).json("ERROR AL GUARDAR EN LA BASE DE DATOS")
  }
};


const traerInfo = async (req, res) => {
  try {
    const info = await Registro.find()
    res.json(info)
  }
  catch {
    res.json("ERROR AL TRAER LA INFORMACION")
  }
}
export { ia1, borrar_historial, ia2, postAgregar, traerInfo };