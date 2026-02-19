const express = require("express");
const router = express.Router();
const {
  getUsers,
  createUser,
  deleteUser,
  updateUser
} = require("../controllers/user.controller");

// GET all users
router.get("/", getUsers);

// CREATE user
router.post("/", createUser);

// DELETE user
router.delete("/:id", deleteUser);

router.put("/:id", updateUser);


module.exports = router;
