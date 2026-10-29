const Project = require('../models/Project');

const createProject = async (req, res) => {
  try {
    const { name, description } = req.body;

    // We pull the organizationId straight from the verified user token (req.user)
    const project = await Project.create({
      name,
      description,
      organizationId: req.user.organizationId,
    });

    res.status(201).json({ status: 'success', data: project });
  } catch (error) {
    res.status(400).json({ status: 'fail', message: error.message });
  }
};

const getProjects = async (req, res) => {
  try {
    // findAll acts like SELECT * FROM Projects WHERE organizationId = ?
    const projects = await Project.findAll({
      where: { organizationId: req.user.organizationId },
    });

    res.status(200).json({ status: 'success', data: projects });
  } catch (error) {
    res.status(400).json({ status: 'fail', message: error.message });
  }
};

module.exports = { createProject, getProjects };