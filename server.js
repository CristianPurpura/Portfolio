const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Servir archivos estáticos de Angular
app.use(express.static(path.join(__dirname, 'dist/portfolio-frontend/browser')));

// Ruta para el formulario de contacto
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, message } = req.body;

    // Validación básica
    if (!name || !email || !message) {
      return res.status(400).json({ 
        success: false, 
        message: 'Todos los campos son obligatorios' 
      });
    }

    // Aquí puedes configurar nodemailer para enviar emails
    // Por ahora, solo registramos en consola
    console.log('Nuevo mensaje de contacto:');
    console.log('Nombre:', name);
    console.log('Email:', email);
    console.log('Mensaje:', message);

    // Simulamos un envío exitoso
    res.status(200).json({ 
      success: true, 
      message: 'Mensaje enviado correctamente' 
    });

  } catch (error) {
    console.error('Error al procesar el formulario:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error al enviar el mensaje' 
    });
  }
});

// Ruta para servir la aplicación Angular
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist/portfolio-frontend/browser/index.html'));
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
