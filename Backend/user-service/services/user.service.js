const bcrypt = require("bcryptjs");
const User = require("../models/user.model");

const createUser = async (payload) => {
  const existingUser = await User.findOne({
    where: { email: payload.email },
  });

  console.log("1", existingUser);
  console.log("2", payload);

  if (existingUser) {
    throw new Error("Email already exists");
  }

  const hashedPassword = await bcrypt.hash(payload.password, 10);

  return User.create({
    ...payload,
    password: hashedPassword,
  });
};

const getUsers = async () => {
  return User.findAll();
};

const getUserById = async (id) => {
  const user = await User.findByPk(id);

  if (!user) {
    throw new Error("User not found");
  }

  return user;
};

const updateUser = async (id, payload) => {
  const user = await User.findByPk(id);

  console.log("1", user);

  if (!user) {
    throw new Error("User not found");
  }

  if (payload.password) {
    payload.password = await bcrypt.hash(payload.password, 10);
  }

  await user.update(payload);

  return user;
};

const deleteUser = async (id) => {
  const user = await User.findByPk(id);

  if (!user) {
    throw new Error("User not found");
  }

  await user.destroy();

  return {
    message: "User deleted successfully",
  };
};

module.exports = {
  createUser,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
};
