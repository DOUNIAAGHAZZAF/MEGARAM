const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const ProjectRoutes = require('./routes/projectRoutes');

// connexion RabbitMQ en tant que consommateur
const {startConsumer} = require('./rabbitmq/consumer');
const app = express();

app.use(cors());
app.use(bodyParser.json());

// connexion RabbitMQ
startConsumer();


// routes
app.use('/api/projects', ProjectRoutes);

// démarrage du serveur
const PORT =5000;
app.listen(PORT, () => {
    console.log(`Serveur démarré sur le port ${PORT}`);
});