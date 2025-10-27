import { Router } from "express";
import { ia1, borrar_historial, ia2, postAgregar, traerInfo } from "../Controllers/proyecto.js"


const router = new Router

router.post('/api1', ia1)
router.post('/api2', ia2)
router.post('/agregarbase', postAgregar)
router.delete('/eliminar', borrar_historial)
router.get('/traerinfo', traerInfo)


export default router 