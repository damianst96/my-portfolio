const controller = {
    /* ENGLISH */
    mainPage: function(req, res){
        res.render("index");
    },

    about: function(req, res){
        res.render("about");
    },

    projects: function(req, res){
        res.render("projects");
    },

    skills: function(req, res){
        res.render("skills");
    },

    contact: function(req, res){
        res.render("contact");
    },

    /* ENGLISH */
    mainPageEn: function(req, res){
        res.render("en/index-en");
    },

    aboutEn: function(req, res){
        res.render("en/about-en");
    },

    projectsEn: function(req, res){
        res.render("en/projects-en");
    },

    skillsEn: function(req, res){
        res.render("en/skills-en");
    },

    contactEn: function(req, res){
        res.render("en/contact-en");
    },
};

module.exports = controller;