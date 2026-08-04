const Resume = require("../models/Resume");

// Create Resume

const createResume = async (req, res) => {
  try {
    console.log(req.body);

    const resume = await Resume.create(req.body);

    res.status(201).json({
      message: "Resume created successfully",
      resume,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


const getResumes = async (req, res) => {
  try {
    const resumes = await Resume.find();

    res.status(200).json(resumes);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Delete Resume

const deleteResume = async (req, res) => {
  try {
    await Resume.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Resume deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
// Update Resume

const updateResume = async (req, res) => {
  try {
    const resume = await Resume.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!resume) {
      return res.status(404).json({
        message: "Resume not found",
      });
    }

    res.status(200).json({
      message: "Resume updated successfully",
      resume,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
module.exports = {
  createResume,
  getResumes,
  deleteResume,
   updateResume,
};