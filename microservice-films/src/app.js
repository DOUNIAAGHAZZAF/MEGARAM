const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const filmRoutes = require('./routers/filmRouter');

const {initRabbitMQ} = require('./rabbitmq/producer');
const app = express();

app.use(cors());
app.use(bodyParser.json());

// connexion RabbitMQ
initRabbitMQ().then(() => {
    console.log('rabbitMQ Producer connecté');
}).catch((err) => {
    console.error('Erreur de connexion à RabbitMQ:', err);
});

// routes
app.use('/api/films', filmRoutes);

// démarrage du serveur
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Serveur démarré sur le port ${PORT}`);
});