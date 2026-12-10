const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

app.get('/', (req, res) => {
  res.json({ mensaje: 'Servidor Node.js y Express funcionando correctamente' });
});

app.get('/saludo/:nombre', (req, res) => {
  res.json({ saludo: `Hola, ${req.params.nombre}!` });
});

app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
