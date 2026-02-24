import express from 'express';
import cors from 'cors';
import serviciosRouter from './routes/servicios.routes.js';
import testConnection from './testConnection.js';


const app = express();

//testeo de conexión BD mysql
await testConnection();


//sin esto el navegador bloquea las peticiones por que front y back son dominios diferentes.
app.use(cors())

//para que express pueda entender el formato json de las peticiones
app.use(express.json())


app.use('/servicios', serviciosRouter);

app.get('/', (req, res) => {
  res.send('Backend de gastos mensuales');
});

app.listen(3000, () => {
  console.log('Servidor backend escuchando en el puerto 3000');
});

