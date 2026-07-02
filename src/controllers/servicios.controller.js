import serviciosService from '../services/servicios.services.js';


class ServiciosController {
    constructor() {
        console.log("ServiciosController initialized");
    }

    async getAllServicios(req, res) {
        try {
            const servicios = await serviciosService.findAll();
            res.json(servicios);
        } catch (error) {
            console.error('Error al obtener los servicios:', error);
            res.status(500).json({ error: 'Error al obtener los servicios' });
        }
    }

    async getServicioMesesById(req, res) {
        try {
            const id = req.params.id;
            const servicioMeses = await serviciosService.findServicioMesesById(id);
            res.json(servicioMeses);
        } catch (error) {
            console.error('Error al obtener los meses del servicio:', error);
            res.status(500).json({ error: 'Error al obtener los meses del servicio' });
        }
    };

    async getServicioConUltimoMes(req, res) {
        try {
            const servicios = await serviciosService.findAllWithLasthMonth();
            res.json(servicios);
        } catch (error) {
            console.error('Error al obtener los servicios con el último mes:', error);
            res.status(500).json({ error: 'Error al obtener los servicios con el último mes' });
        }
    }



    async createServicio(req, res) {
        try {
            const newServicio = req.body;
            const createdServicio = await serviciosService.create(newServicio);
            res.status(201).json(createdServicio);
        } catch (error) {
            console.error('Error al crear el servicio:', error);
            res.status(500).json({ error: 'Error al crear el servicio' });
        }
    }

    async deleteServicio(req, res) {
        try {
            const id = req.params.id;
            const deletedServicio = await serviciosService.delete(id);

        } catch (error) {
            console.error('Error al eliminar el servicio:', error);
            res.status(500).json({ error: 'Error al eliminar el servicio' });
        }
    }

    };

export default new ServiciosController;