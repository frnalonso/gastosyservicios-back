import mysql from 'mysql2/promise';

//usamos createPool para manejar múltiples conexiones de manera eficiente y evitar problemas de conexión

const connection = mysql.createPool({
    host: 'localhost',
    user: 'root', 
    database: 'gastosmensualesdb',
    password: 'root',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

export default connection;
