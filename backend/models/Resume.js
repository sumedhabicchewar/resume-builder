const mongoose = require("mongoose");


const resumeSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true
    },

    phone: {
        type: String
    },

    college: {
        type: String
    },

    degree: {
        type: String
    },

    skills: {
        type: String
    },

    company: {
        type: String
    },

    role: {
        type: String
    },

    duration: {
        type: String
    },

    projectName: {
        type: String
    },

    technologies: {
        type: String
    },

    projectDescription: {
        type: String
    },

    summary: {
        type: String
    },

    github: {
        type: String
    },

    linkedin: {
        type: String
    },

    photo: {
        type: String
    },
template: {
    type: String
}

}, {
    timestamps: true
});


const Resume = mongoose.model(
    "Resume",
    resumeSchema
);


module.exports = Resume;