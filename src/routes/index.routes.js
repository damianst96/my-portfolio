let express = require('express');
let router = express.Router();
let mainController = require("../controllers/mainController");

/* SPANISH */
router.get('/', mainController.mainPage);

router.get('/about', mainController.about);

router.get('/projects', mainController.projects);

router.get('/skills', mainController.skills);

router.get('/contact', mainController.contact);

/* ENGLISH */
router.get('/en', mainController.mainPageEn);

router.get('/about-en', mainController.aboutEn);

router.get('/projects-en', mainController.projectsEn);

router.get('/skills-en', mainController.skillsEn);

router.get('/contact-en', mainController.contactEn);

module.exports = router;
