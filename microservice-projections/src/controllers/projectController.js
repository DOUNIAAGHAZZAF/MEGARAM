const {getFilms} = require('../rabbitmq/consumer');
const { getWeeklyPlanning } = require('../services/planningService');

exports.getAllFilms = (req, res) => {
    try {
        const films = getFilms();
        res.status(200).json(films);
    } catch (error) {
        res.status(500).json({ message: 'Erreur lors de la récupération des films', error });
    }
};

exports.getPlanning=(req, res) => {
    try {
        const planning = getWeeklyPlanning();
        res.status(200).json(planning);
    } catch (error) {
        res.status(500).json({ error:error.message });
    }
};  

