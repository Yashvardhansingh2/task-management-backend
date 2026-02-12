const prisma = require("../config/prisma");

exports.createTask = async (req, res) => {
  try {
    const { title, description } = req.body;

    const task = await prisma.task.create({
      data: {
        title,
        description,
        userId: req.user.id
      }
    });

    res.status(201).json({
      success: true,
      data: task
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

exports.getTasks = async (req, res) => {
  try {
    const tasks = await prisma.task.findMany({
      where: { userId: req.user.id }
    });

    res.status(200).json({
      success: true,
      data: tasks
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};
exports.updateTask = async (req, res) => {
  try {
    const taskId = parseInt(req.params.id);
    const { title, description, status } = req.body;

    const task = await prisma.task.findUnique({
      where: { id: taskId }
    });

    if (!task || task.userId !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to update this task"
      });
    }

    const updatedTask = await prisma.task.update({
      where: { id: taskId },
      data: { title, description, status }
    });

    res.status(200).json({
      success: true,
      data: updatedTask
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

exports.deleteTask = async (req, res) => {
  try {
    const taskId = parseInt(req.params.id);

    const task = await prisma.task.findUnique({
      where: { id: taskId }
    });

    if (!task || task.userId !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to delete this task"
      });
    }

    await prisma.task.delete({
      where: { id: taskId }
    });

    res.status(200).json({
      success: true,
      message: "Task deleted successfully"
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};