require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cors = require('cors'); // Agregado: CORS para permitir peticiones
const path = require('path'); // Agregado: Módulo de Path
const cron = require('node-cron'); 

const User = require('./models/User');

const app = express();
const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET;

app.use(express.json());
app.use(cors());
app.use(express.static(path.join(__dirname, 'public')));

// Conexión a MongoDB
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('✅ Conectado a MongoDB'))
  .catch(err => console.error('❌ Error MongoDB:', err));

// --- Rutas de autenticación ---
app.post('/api/register', async (req, res) => {
  try {
    const { username, password } = req.body;
    const exists = await User.findOne({ username });
    if (exists) return res.status(400).json({ error: 'El usuario ya existe' });

    const hash = await bcrypt.hash(password, 10);
    await new User({ username, password: hash }).save();
    res.json({ message: 'Usuario registrado' });
  } catch (err) {
    res.status(500).json({ error: 'Error en el servidor' });
  }
});

app.post('/api/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await User.findOne({ username });
    if (!user) return res.status(400).json({ error: 'Usuario no encontrado' });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ error: 'Contraseña incorrecta' });

    const token = jwt.sign({ id: user._id, username }, JWT_SECRET, { expiresIn: '6h' });
    res.json({ message: 'Login exitoso', token });
  } catch (err) {
    res.status(500).json({ error: 'Error en el servidor' });
  }
});

function auth(req, res, next) {
  const token = req.headers['authorization']?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Token requerido' });

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ error: 'Token inválido' });
    req.user = user;
    next();
  });
}

app.get('/api/validate', auth, (req, res) => {
  res.json({ ok: true, user: req.user });
});

// --- Esquema y Rutas para los reportes ---
const reportSchema = new mongoose.Schema({
    lat: Number,
    lng: Number,
    type: String,
    description: String,
    createdAt: { type: Date, default: Date.now, expires: 7200 }
});

const Report = mongoose.model('Report', reportSchema);

app.post('/api/report', auth, async (req, res) => {
    try {
        const { lat, lng, type, description } = req.body;
        const newReport = new Report({
            lat,
            lng,
            type,
            description
        });
        await newReport.save();
        res.status(201).json({ message: 'Reporte guardado con éxito' });
    } catch (error) {
        console.error("Error al guardar el reporte:", error);
        res.status(500).json({ error: 'Error al guardar el reporte' });
    }
});

app.get('/api/reports', async (req, res) => {
    try {
        const reports = await Report.find({});
        res.status(200).json(reports);
    } catch (error) {
        console.error("Error al obtener los reportes:", error);
        res.status(500).json({ error: 'Error al obtener los reportes' });
    }
});

// --- Nueva ruta para el Chatbot ---
app.post('/api/chatbot-query', async (req, res) => {
  try {
      const { query } = req.body;
      const keywords = query.split(' ');
      const regex = new RegExp(keywords.join('|'), 'i');

      const matchingReports = await Report.find({
          $or: [
              { type: { $regex: regex } },
              { description: { $regex: regex } }
          ]
      });

      if (matchingReports.length > 0) {
          let responseMessage = "He encontrado los siguientes incidentes:\n";
          matchingReports.forEach(report => {
              responseMessage += `- **${report.type}**: ${report.description || 'Sin descripción'}.\n`;
          });
          responseMessage += "\nSe recomienda tomar precauciones y evitar las zonas afectadas."
          res.json({ message: responseMessage });
      } else {
          res.json({ message: "No se han encontrado incidentes relacionados. ¡Mantente seguro!" });
      }
  } catch (error) {
      console.error("Error al procesar la consulta del chatbot:", error);
      res.status(500).json({ error: 'Error interno del servidor.' });
  }
});


// Iniciar servidor
app.listen(PORT, () => console.log(`🚀 Servidor en http://localhost:${PORT}`));