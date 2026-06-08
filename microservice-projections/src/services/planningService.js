const { getFilms } = require('../rabbitmq/consumer');

function getWeeklyPlanning() {
    const films = getFilms();

    const now = new Date();
    const nextWeek = new Date();
    nextWeek.setDate(now.getDate() + 7);

    return films.filter(film => {
        const dateProjection = new Date(film.date_projection);

        return (
            dateProjection >= now &&
            dateProjection <= nextWeek
        );
    });
}

module.exports = {
    getWeeklyPlanning
};