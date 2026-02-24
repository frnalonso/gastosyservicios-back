import db from "../db/config.js"



class ServicioMesesRepository {
    constructor() {
        console.log("ServicioMesesRepository initialized");
    }


    async getServicioMesesById(id) {
        try {
            const [rows] = await db.query('SELECT id, mes, monto, fecha_vencimiento, pagado, fecha_pago FROM serviciomes WHERE servicio_id = ?', [id]);
            return rows;
        } catch (error) {
            console.error('Error al obtener los meses del servicio:', error);
            throw error;
        }
    };

    async createServicioPagoMes(servicioId, data) {
        const fechaPagoFinal = data.fecha_pago ? data.fecha_pago : null;
        try {
            const { anio, mes, monto, fecha_vencimiento, pagado } = data;
            const [result] = await db.query('INSERT INTO serviciomes (servicio_id, anio, mes, monto, fecha_vencimiento, pagado, fecha_pago) VALUES (?, ?, ?, ?, ?, ?, ?)', [servicioId, anio, mes, monto, fecha_vencimiento, pagado, fechaPagoFinal]);
            return { id: result.insertId, servicio_id: servicioId, anio, mes, monto, fecha_vencimiento, pagado, fechaPagoFinal };
        } catch (error) {
            console.error('Error al crear el pago del mes para el servicio:', error);
            throw error;   
        }
    };

    async updateServicioPagoMes(servicioId, mesId, data) {
        const fechaPagoFinal = data.fecha_pago ? data.fecha_pago : null;
        try {
            const { anio, mes, monto, fecha_vencimiento, pagado } = data;
            await db.query('UPDATE serviciomes SET anio = ?, mes = ?, monto = ?, fecha_vencimiento = ?, pagado = ?, fecha_pago = ? WHERE mes = ? AND servicio_id = ?', [anio, mes, monto, fecha_vencimiento, pagado, fechaPagoFinal, mesId, servicioId]);
            return { mes: mesId, servicio_id: servicioId, anio, mes, monto, fecha_vencimiento, pagado, fechaPagoFinal };
        } catch (error) {
            console.error('Error al actualizar el pago del mes para el servicio:', error);
            throw error;   
        };
    };

    async getServicioPagoMesById(servicioId, mesId) {

        try {
            const [rows] = await db.query('select s.nombre, sm.anio, sm.mes, sm.monto, sm.fecha_vencimiento, sm.pagado, sm.fecha_pago  from servicios s inner join serviciomes sm on s.id=sm.servicio_id where sm.mes = ?  and sm.servicio_id = ?', [mesId, servicioId]);
            return rows[0];
        } catch (error) {   
            console.error('Error al obtener el pago del mes para el servicio por ID:', error);
            throw error;   
        }
    };

    async deleteServicioPagoMesById(servicioId, mesId) {
        try {
            const [result] = await db.query('DELETE FROM serviciomes WHERE mes = ? AND servicio_id = ?', [mesId, servicioId]);
            return result.affectedRows > 0;
        } catch (error) {
            console.error('Error al eliminar el pago del mes para el servicio por ID:', error);
            throw error;   
        }
    };


};


export default new ServicioMesesRepository;