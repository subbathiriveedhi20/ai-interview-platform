const router = require("express").Router();

const {
  createUser,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
} = require("../controllers/user.controller");

const authMiddleware = require("../middleware/auth.middleware");
const authorization = require("../middleware/authorization");

router.post(
  "/user/create-user",
  authMiddleware,
  authorization("ADMIN"),
  createUser,
);

router.get("/user", authMiddleware, authorization("ADMIN"), getUsers);

router.get("/update/:id", authMiddleware, authorization("ADMIN"), getUserById);

router.put(
  "/user/update-user/:id",
  authMiddleware,
  authorization("ADMIN"),
  updateUser,
);

router.delete(
  "/user/delete/:id",
  authMiddleware,
  authorization("ADMIN"),
  deleteUser,
);

module.exports = router;
