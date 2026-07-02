import serviciosRepository from "../repositories/servicios.repository.js";

class ServiciosService { 
    constructor() {
        console.log("ServiciosService initialized");
    }

    async findAll() {
        const response = await serviciosRepository.getServiciosAll();
        return response;
    }

    async create(servicio) {
        const response = await serviciosRepository.createServicio(servicio);
        return response;
    }

    async delete(id) {
        const response = await serviciosRepository.deleteServicio(id);
        return response;
    }

    async findAllWithLasthMonth() {
        const response = await serviciosRepository.getServiciosAllWithLastMonth();
        return response;
    }

    async findServicioMesesById(id) {
        const response= await serviciosRepository.getServicioById(id);
        return response;
    }

     
    

}

export default new ServiciosService;
