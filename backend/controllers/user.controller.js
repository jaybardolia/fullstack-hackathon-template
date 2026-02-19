const userService = require("../services/user.service");
const CustomError = require("../utils/customError");

// GET with pagination
const getUsers = (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;

    const filters = {
      name: req.query.name || "",
      email: req.query.email || ""
    };

    const result = userService.getUsers(page, limit, filters);

    res.json({
      success: true,
      total: result.total,
      data: result.data
    });
  } catch (err) {
    next(err);
  }
};



const createUser = (req, res, next) => {
  try {
    const { name, email } = req.body;

    if (!name || !email) {
      throw new CustomError("Name and Email required", 400);
    }

    const newUser = userService.createUser(name, email);

    res.json({
      success: true,
      data: newUser
    });
  } catch (err) {
    next(err);
  }
};


const deleteUser = (req, res, next) => {
  try {
    const id = parseInt(req.params.id);

    userService.deleteUser(id);

    res.json({
      success: true,
      message: "User deleted"
    });
  } catch (err) {
    next(err);
  }
};

const updateUser = (req, res, next) => {
  try {
    const id = parseInt(req.params.id);
    const { name, email } = req.body;

    const updatedUser = userService.updateUser(id, name, email);

    if (!updatedUser) {
      throw new CustomError("User not found", 404);
    }

    res.json({
      success: true,
      data: updatedUser
    });
  } catch (err) {
    next(err);
  }
};


module.exports = {
  getUsers,
  createUser,
  deleteUser,
  updateUser
};
