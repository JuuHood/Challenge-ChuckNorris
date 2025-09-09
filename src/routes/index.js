import express from 'express';
import axios from 'axios';

const router = express.Router();

//GET / → Devuelve un mensaje de bienvenida
router.get('/', (req, res) => {
  res.json({ message: '¡Bienvenido al Challenge Chuck Norris!' });
});

//GET /chuckjokes → Usando la API de Chuck Norris jokes, hacer una petición y mostrar el chiste
router.get('/chuckjokes', async (req, res, next) => {
  try {
    const { data } = await axios.get('https://api.chucknorris.io/jokes/random');
    res.json({
      joke: data.value,
      id: data.id,
      url: data.url
    });
  } catch (err) {
    // delega al error handler
    err.status = 502;
    err.message = 'No se pudo obtener el chiste de Chuck Norris';
    next(err);
  }
});

export default router;
