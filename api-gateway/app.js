const express = require('express');
const cors = require('cors');
const { createProxyMiddleware } = require('http-proxy-middleware');
const morgan = require('morgan');

const app = express();
app.use(cors());
app.use(morgan('combined'));

// Routes
app.use('/films', createProxyMiddleware({
    target: 'http://localhost:3001',
    changeOrigin: true 
}));

app.use('/projects', createProxyMiddleware({
    target: 'http://localhost:3002',
    changeOrigin: true 
}));

app.use('/reservations', createProxyMiddleware({
    target: 'http://localhost:3003',
    changeOrigin: true 
}));

// Démarrage du serveur
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`API Gateway démarrée sur le port ${PORT}`);
});