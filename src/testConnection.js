import db from './db/config.js';

const testConnection = async () => {
    try {
        const connection = await db.getConnection();
        console.log('✅ Conexión a MySQL exitosa');
        connection.release();
    } catch (error) {
        console.error('❌ Error conectando a MySQL:', error);
        process.exit(1); // Detiene el servidor si falla la conexión
    }
};

export default testConnection;