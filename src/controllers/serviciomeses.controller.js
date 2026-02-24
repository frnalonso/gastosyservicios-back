import serviciosMesesService from "../services/serviciomeses.services.js";

class ServicioMesesController {

    constructor() {
        console.log("ServicioMesesController initialized");
    }

    async getServicioMesesById(req,res) {
        try {
            const id = req.params.id;
            const servicioMeses = await serviciosMesesService.findByServicioMesesId(id);
            res.json(servicioMeses);
        } catch (error) {
            console.error('Error al obtener los meses del servicio:', error);
            res.status(500).json({ error: 'Error al obtener los meses del servicio' });
        }
    };

    async createServicioMeses(req,res) {
        try {
            const servicioMesesData = req.body;
            const id = req.params.id;
            const nuevoServicioMeses = await serviciosMesesService.createServicioPagoMes(id, servicioMesesData);
            res.status(201).json(nuevoServicioMeses);
        } catch (error) {
            console.error('Error al crear el mes del servicio:', error);
            res.status(500).json({ error: 'Error al crear el mes del servicio' });
        }
    };

    async getServicioPagoMesById(req,res) {
        try {
            const servicioId = req.params.id;
            const mesId = req.params.mesId;
            const servicioPagoMes = await serviciosMesesService.getServicioPagoMesById(servicioId, mesId);
            res.json(servicioPagoMes);
        } catch (error) {
            console.error('Error al obtener el pago del mes para el servicio por ID:', error);
            res.status(500).json({ error: 'Error al obtener el pago del mes para el servicio por ID' });
        }
    };

    async updateServicioMeses(req,res) {
        try {
            const servicioMesesData = req.body;
            const servicioId = req.params.id;
            const mesId = req.params.mesId;
            const updatedServicioMeses = await serviciosMesesService.updateServicioPagoMes(servicioId, mesId, servicioMesesData);
            res.json(updatedServicioMeses);
        } catch (error) {
            console.error('Error al actualizar el mes del servicio:', error);
            res.status(500).json({ error: 'Error al actualizar el mes del servicio' });
        }
    };


    async deleteServicioMeses(req,res) {
        try {
            const servicioId = req.params.id;
            const mesId = req.params.mesId;
            const deleted = await serviciosMesesService.deleteServicioPagoMesById(servicioId, mesId);
            if (deleted) {
                res.json({ message: 'Mes del servicio eliminado correctamente' });
            } else {
                res.status(404).json({ error: 'Mes del servicio no encontrado' });
            }
        } catch (error) {
            console.error('Error al eliminar el mes del servicio:', error);
            res.status(500).json({ error: 'Error al eliminar el mes del servicio' });
        }   
    };


    

}

export default new ServicioMesesController;