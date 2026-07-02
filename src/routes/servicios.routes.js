import { Router } from "express";
import serviciosController from "../controllers/servicios.controller.js";
import serviciomesesController from "../controllers/serviciomeses.controller.js";

const router = Router();

router.get('/', serviciosController.getAllServicios);
router.post('/', serviciosController.createServicio);
router.delete('/:id', serviciosController.deleteServicio);
router.get('/resumen', serviciosController.getServicioConUltimoMes);
router.get('/pagos/:id', serviciomesesController.getServicioMesesById);
router.get('/:id', serviciosController.getServicioMesesById);
router.post('/pagos/:id', serviciomesesController.createServicioMeses);
router.get('/pagos/:id/mes/:mesId', serviciomesesController.getServicioPagoMesById);
router.put('/pagos/:id/mes/:mesId', serviciomesesController.updateServicioMeses);
router.delete('/pagos/:id/mes/:mesId', serviciomesesController.deleteServicioMeses);

export default router;