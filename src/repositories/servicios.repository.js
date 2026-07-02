import db from '../db/config.js';

class ServiciosRepository {

    constructor() {
        console.log("ServiciosRepository initialized");
    }

    async getServiciosAll() {
        try {
            const [rows] = await db.query('SELECT * FROM servicios');
            return rows;
        } catch (error) {
            console.error('Error al obtener los servicios:', error);
            throw error;
        }
    };

    async createServicio(servicio) {
        try {
            const { nombre, descripcion } = servicio;
            console.log(nombre)
            const [result] = await db.query('INSERT INTO servicios (nombre, descripcion) VALUES (?, ?)', [nombre, descripcion]);
            return { id: result.insertId, nombre, descripcion };
        } catch (error) {
            console.error('Error al crear el servicio:', error);
            throw error;
        }

    }

    async deleteServicio(id) {
        try {
            console.log("Se va eliminar el id: ", id );
            const [result] = await db.query('DELETE FROM servicios WHERE id = ?', [id]);
            if (result.affectedRows === 0) {
                throw new Error('Servicio no encontrado');
            }
        } catch (error) {
            console.error('Error al eliminar el servicio:', error);
            throw error;
        }
    }

    async getServicioById(id) {
        try {
            const [rows] = await db.query('SELECT * FROM servicios WHERE id = ?', [id]);
            return rows[0];
        } catch (error) {
            console.error('Error al obtener el servicio por ID:', error);
            throw error;
        } 
    };

    async getServiciosAllWithLastMonth() {
        try {
            const [rows] = await db.query(`
SELECT 
  s.id,
  s.nombre,
  sm.monto,
  sm.fecha_vencimiento,
  sm.mes,
  sm.anio,
  sm.pagado,
  sm.fecha_pago
FROM servicios s
LEFT JOIN (
  SELECT smx.*
  FROM serviciomes smx
  INNER JOIN (
    SELECT 
      servicio_id,
      COALESCE(
        /* 1) primer pendiente desde el mes actual en adelante */
        MIN(CASE 
              WHEN pagado = 0 
               AND CONCAT(anio, LPAD(mes,2,'0')) >= CONCAT(YEAR(CURDATE()), LPAD(MONTH(CURDATE()),2,'0'))
              THEN CONCAT(anio, LPAD(mes,2,'0'))
            END),
        /* 2) si hay pendientes pero todos son anteriores (atrasados), el más antiguo pendiente */
        MIN(CASE 
              WHEN pagado = 0
              THEN CONCAT(anio, LPAD(mes,2,'0'))
            END),
        /* 3) si no hay pendientes: último registro cargado (pagado o no) */
        MAX(CONCAT(anio, LPAD(mes,2,'0')))
      ) AS periodo_objetivo
    FROM serviciomes
    GROUP BY servicio_id
  ) pick
    ON pick.servicio_id = smx.servicio_id
   AND CONCAT(smx.anio, LPAD(smx.mes,2,'0')) = pick.periodo_objetivo
) sm
  ON sm.servicio_id = s.id
ORDER BY s.nombre;
`);
            return rows;
        } catch (error) {
            console.error('Error al obtener los servicios con el último mes:', error);
            throw error;
        }

    }
};

export default new ServiciosRepository;




