import express from 'express';
import axios from 'axios';
import cors from 'cors';
import { Resend } from 'resend';

const app = express();
const port = 3001;

// Configuración de CORS
const corsOptions = {
  origin: 'http://localhost:5173',
  methods: ['GET', 'POST'],
  allowedHeaders: ['Content-Type', 'Authorization'],
};

app.use(express.json());
app.use(cors(corsOptions));

const resend = new Resend('re_eBpkmXvp_8oMZYvBmcKJPqiTF749cNizj');

// Ruta para enviar correo
app.post('/api/send-email', async (req, res) => {
  const { name, email, situation } = req.body;

  try {
    if (!email) {
      return res.status(400).json({ message: 'El correo es obligatorio.' });
    }

    if (situation === 'registro') {
      const response = await resend.emails.send({
        from: 'onboarding@resend.dev',
        to: email, // Enviar solo al correo del usuario
        subject: 'Confirmación de registro',
        html: `<p>¡Hola ${name}!</p><p>Gracias por registrarte en nuestra plataforma. Tu cuenta ha sido creada exitosamente.</p><p>¡Bienvenido!</p>`,
      });

      return res.status(200).json({ message: 'Correo enviado correctamente' });
    }

    res.status(400).json({ message: 'Tipo de situación no válida' });
  } catch (error) {
    console.error('Error al enviar el correo:', error.response ? error.response.data : error.message);
    res.status(500).json({ message: 'Hubo un error al enviar el correo', error: error.response ? error.response.data : error.message });
  }
});

app.listen(port, () => {
  console.log(`Servidor backend corriendo en http://localhost:${port}`);
});
