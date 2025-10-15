let express = require('express');
let router = express.Router();
let mainController = require("../controllers/mainController");

/* SPANISH */
router.get('/', mainController.mainPage);
router.get('/sobremi', mainController.about);
router.get('/proyectos', mainController.projects);
router.get('/proyectos/:id', mainController.projectDetail);
router.get('/habilidades', mainController.skills);
router.get('/contacto', mainController.contact);

/* ENGLISH */
router.get('/en', mainController.mainPageEn);
router.get('/en/about', mainController.aboutEn);
router.get('/en/projects', mainController.projectsEn);
router.get('/en/projects/:id', mainController.projectDetailEn);
router.get('/en/skills', mainController.skillsEn);
router.get('/en/contact', mainController.contactEn);

module.exports = router;
