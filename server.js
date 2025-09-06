
import express from 'express';
import fetch from 'node-fetch';
import cors from 'cors';


const app = express();
// Configuración de CORS para permitir cualquier origen
app.use(cors({
	origin: '*',
	methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
	allowedHeaders: ['Content-Type', 'Authorization']
}));

// Endpoint GET para obtener datos de Open-Meteo
app.get('/api/clima', async (req, res) => {
	try {
		const url = 'https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&hourly=temperature_2m';
		const response = await fetch(url);
		if (!response.ok) {
			return res.status(500).json({ error: 'Error al consultar la API externa' });
		}
		const data = await response.json();
		res.json(data);
	} catch (error) {
		res.status(500).json({ error: 'Error interno del servidor' });
	}
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
	console.log(`Servidor escuchando en el puerto ${PORT}`);
});
