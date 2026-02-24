import serviciosMesesRepository from "../repositories/serviciomeses.repository.js";

class ServicioMesesServices {
    constructor() {
        console.log("ServicioMesesServices initialized");
    }

    async findByServicioMesesId(id) {
        const response = await serviciosMesesRepository.getServicioMesesById(id);
        return response;
    };

    async createServicioPagoMes(servicioId, data) {
        const response = await serviciosMesesRepository.createServicioPagoMes(servicioId, data);
        return response;    
    };

    async updateServicioPagoMes(servicioId, mesId, data) {
        const response = await serviciosMesesRepository.updateServicioPagoMes(servicioId, mesId, data);
        return response;    
    };

    async getServicioPagoMesById(servicioId, mesId) {
        const response = await serviciosMesesRepository.getServicioPagoMesById(servicioId, mesId);
        return response;    
    };

    async deleteServicioPagoMesById(servicioId, mesId) {
        try {
            const response = await serviciosMesesRepository.deleteServicioPagoMesById(servicioId, mesId);
            return response;
        } catch (error) {
            throw error;
        }
    };

}

export default new ServicioMesesServices;