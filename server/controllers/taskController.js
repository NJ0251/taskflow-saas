const Task = require('../models/Task');
const Project = require('../models/Project');

const createTask = async (req, res) => {
  try {
    const { title, description, projectId, assignedTo, priority, dueDate } = req.body;

    // Security Check: Ensure the project actually belongs to the user's organization
    const project = await Project.findOne({
      where: { 
        id: projectId, 
        organizationId: req.user.organizationId 
      }
    });

    if (!project) {
      return res.status(403).json({ message: 'Unauthorized: Project does not belong to your organization.' });
    }

    // If safe, create the task
    const task = await Task.create({
      title,
      description,
      projectId,
      assignedTo,
      priority,
      dueDate
    });

    res.status(201).json({ status: 'success', data: task });
  } catch (error) {
    res.status(400).json({ status: 'fail', message: error.message });
  }
};

const getTasks = async (req, res) => {
  try {
    const { projectId } = req.query; // Allow filtering by project: /api/tasks?projectId=123

    // First, verify the project belongs to the organization
    const project = await Project.findOne({
      where: { id: projectId, organizationId: req.user.organizationId }
    });

    if (!project) {
      return res.status(403).json({ message: 'Unauthorized project access.' });
    }

    // Fetch all tasks for that project
    const tasks = await Task.findAll({
      where: { projectId }
    });

    res.status(200).json({ status: 'success', data: tasks });
  } catch (error) {
    res.status(400).json({ status: 'fail', message: error.message });
  }
};

const updateTask = async (req, res) => {
  try {
    const taskId = req.params.id;
    const { status, priority } = req.body;

    // 1. Find the task
    const task = await Task.findByPk(taskId);
    if (!task) {
      return res.status(404).json({ message: 'Task not found.' });
    }

    // 2. Verify the project it belongs to is owned by the user's organization
    const project = await Project.findOne({
      where: { id: task.projectId, organizationId: req.user.organizationId }
    });

    if (!project) {
      return res.status(403).json({ message: 'Unauthorized to modify this task.' });
    }

    // 3. Update the fields
    if (status) task.status = status;
    if (priority) task.priority = priority;
    
    await task.save(); // Saves the changes to the database

    res.status(200).json({ status: 'success', data: task });
  } catch (error) {
    res.status(400).json({ status: 'fail', message: error.message });
  }
};

const deleteTask = async (req, res) => {
  try {
    const taskId = req.params.id;

    const task = await Task.findByPk(taskId);
    if (!task) return res.status(404).json({ message: 'Task not found.' });

    const project = await Project.findOne({
      where: { id: task.projectId, organizationId: req.user.organizationId }
    });

    if (!project) return res.status(403).json({ message: 'Unauthorized to delete this task.' });

    // 4. Destroy permanently removes it from the database
    await task.destroy();

    res.status(204).send(); // 204 means 'No Content' (successful deletion)
  } catch (error) {
    res.status(400).json({ status: 'fail', message: error.message });
  }
};

// Update your export to include the new functions
module.exports = { createTask, getTasks, updateTask, deleteTask };

module.exports = { createTask, getTasks,updateTask, deleteTask };