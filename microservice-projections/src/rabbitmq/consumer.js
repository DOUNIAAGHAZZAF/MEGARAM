const amqp = require('amqplib');

let films = [];

async function startConsumer() {
    const connection = await amqp.connect('amqp://localhost');
    const channel = await connection.createChannel();
    await channel.assertQueue('films_queue', { durable: true });
    channel.consume('films_queue', (message) => {
        if (message !== null) {
            const film = JSON.parse(message.content.toString());
            films.push(film);
            channel.ack(message);
        }
    });
}

function getFilms() {
    return films;
}

module.exports = { startConsumer, getFilms};