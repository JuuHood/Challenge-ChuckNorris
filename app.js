import express from 'express';
import cors from 'cors';
import rutas from './src/routes/index.js';

const app = express();

//MiddleWares
app.use(cors());//Maneja permisos de acceso entre dominios diferentes.
app.use(express.json());// Habilita el manejo de JSON en las peticiones.
app.use(express.urlencoded({ extended: true }));//Permite manejar datos enviados desde formularios

// Bonus Middleware personalizado para loggear cada petición recibida
app.use((req,res,next)=>{
  const now = new Date().toISOString //Devuelve cadena de fecha y hora actual
  const method = req.method; // GET,POST
  const url = req.originalUrl; // /, /chuckJokes
  
  console.log(`[${now}] ${method} ${url}`); // Log en consola
next(); 
});

// Rutas

app.use('/',rutas);

// error : si no encuentra ruta
app.use((req,res,next) => {
  res.status(404).json({error: 'Ruta no encontrada'});

});

// Bonus: Manejar errores con un middleware adecuado

app.use((err,req,res,next) => {
  console.error('ERROR',err);
  const status = err.status || 500;
  res.status(status).json({
    error : err.message || 'error interno servidor'
  });
});

app.listen(3000, () => console.log('Servidor Express en http://localhost:3000'));



