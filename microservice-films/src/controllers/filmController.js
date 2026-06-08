const {publishToFilm} = require('../rabbitmq/producer');

exports.createFilm = async (req, res) => {
    try {
        const {id_film, titre, duree, lienTelechargement, date_projection } = req.body;
        const newFilm = { id_film, titre, duree, 
            lienTelechargement,
            date_projection: new Date(date_projection) };

        await publishToFilm(newFilm);
        res.status(201).json({ message: 'Film ajouté et publié dans la queue',
            film: newFilm });

        } catch (error) {
            res.status(500).json({ message: 'Erreur lors de l\'ajout du film', error });
        }
    };