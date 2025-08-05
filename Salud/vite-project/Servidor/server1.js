import express from 'express';
import cors from 'cors';
import { Resend } from 'resend';
import twilio from 'twilio';

const app = express();
const port = 3002; // Puerto para las alertas

// Habilitar CORS para solicitudes de localhost:5173
app.use(cors({
  origin: 'http://localhost:5173', // Permite solicitudes solo desde este origen
  methods: ['GET', 'POST', 'OPTIONS'], // Métodos permitidos
  allowedHeaders: ['Content-Type', 'Authorization'], // Encabezados permitidos
  preflightContinue: false,
  optionsSuccessStatus: 204 // Establecer el código de estado 204 para preflight
}));

app.use(express.json()); // Middleware para manejar JSON en el cuerpo de las solicitudes

// Configurar Resend para el correo
const resend = new Resend('re_E2X9zJdQ_L2KypFNBrMjVHzjrEzKvTVu5');

// Configurar Twilio para enviar mensajes de WhatsApp
const accountSid = 'AC6a27f178f9134d15912bf50f932d6c4e'; // Reemplaza con tu SID de Twilio
const authToken = '93fa6664c1b1696c36c9a4e312e0f05f'; // Reemplaza con tu Token de Twilio
const client = twilio(accountSid, authToken);

// Función para enviar alerta por WhatsApp
const sendWhatsApp = async (phoneNumber, message) => {
  try {
    const response = await client.messages.create({
      from: 'whatsapp:+14155238886', // Número de Twilio habilitado para WhatsApp
      body: message,
      to: `whatsapp:${phoneNumber}` // Número de destino dinámico en formato WhatsApp
    });
    console.log('Mensaje enviado por WhatsApp:', response.sid);
  } catch (error) {
    console.error('Error al enviar el mensaje por WhatsApp:', error);
  }
};

app.post('/api/send-alert', async (req, res) => {
  const { name, phoneNumber, situation } = req.body;

  // Correos de destino (modifícalos según necesites)
  const destinatarios = [
    'a20624646@gmail.com',
    'sandy.samayoa@hotmail.com',
    '231183@ids.upchiapas.edu.mx'
  ];

  if (situation === 'alerta') {
    try {
      // Formato del correo en HTML
      const emailContent = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; padding: 20px; border: 1px solid #ddd;">
          <h2 style="color: red;">🚨 Alerta Médica - Paciente en Peligro 🚨</h2>
          <p><strong>¡Atención!</strong> Se ha detectado una situación de emergencia con el paciente <strong>${name}</strong>.</p>
          <table style="width: 100%; border-collapse: collapse; margin-top: 10px;">
            <tr>
              <td style="border: 1px solid #ddd; padding: 8px;"><strong>Paciente:</strong></td>
              <td style="border: 1px solid #ddd; padding: 8px;">${name}</td>
            </tr>
            <tr>
              <td style="border: 1px solid #ddd; padding: 8px;"><strong>Teléfono:</strong></td>
              <td style="border: 1px solid #ddd; padding: 8px;">${phoneNumber}</td>
            </tr>
            <tr>
              <td style="border: 1px solid #ddd; padding: 8px;"><strong>Estado:</strong></td>
              <td style="border: 1px solid #ddd; padding: 8px; color: red;"><strong>¡Peligro!</strong></td>
            </tr>
          </table>
          <p style="color: red; font-weight: bold;">Por favor, atienda esta emergencia lo antes posible.</p>
        </div>
      `;

      // Enviar correo a múltiples destinatarios
      await resend.emails.send({
        from: 'onboarding@resend.dev',
        to: destinatarios, // Lista de correos
        subject: `🚨 Alerta de Peligro - Paciente: ${name}`,
        html: emailContent,
      });

      // Enviar el mensaje de WhatsApp
      const message = `🚨 ¡Alerta! El paciente ${name} está en peligro y necesita atención médica urgente.`;
      await sendWhatsApp('+528144384806', message);

      res.status(200).send('✅ Alerta enviada exitosamente por correo y WhatsApp');
    } catch (error) {
      res.status(500).send('❌ Error al enviar la alerta');
      console.error('Error al enviar la alerta:', error);
    }
  } else {
    res.status(400).send('❌ Situación no válida');
  }
});

app.listen(port, () => {
  console.log(`Servidor de alertas corriendo en el puerto ${port}`);
});
