const path = require("path");
const fs = require("fs");

const projectsPath = fs.readFileSync(path.join(__dirname, '../data/projects-es.json'), 'utf-8');
const projects = JSON.parse(projectsPath);

const controller = {
    /* ENGLISH */
    mainPage: function(req, res){
        res.render("index");
    },

    about: function(req, res){
        res.render("about");
    },

    projects: function(req, res){
        res.render("projects", {projects});
    },

    projectDetail: function(req, res){
        const project = projects.find(project => project.id == req.params.id);
        if (project){
            res.render('projectDetail', {project: project});
        } else {
            res.redirect('/404');
        }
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

    projectDetailEn: function(req, res){

    },

    skillsEn: function(req, res){
        res.render("en/skills-en");
    },

    contactEn: function(req, res){
        res.render("en/contact-en");
    },
};

module.exports = controller;