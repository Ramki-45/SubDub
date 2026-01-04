import { Router } from "express";
import { getUser, getUsers } from "../controllers/user.controller.js";
import authorize from "../middleware/auth.middleware.js";

const userRoutes = Router();

userRoutes.get("/", getUsers);

userRoutes.get("/:id", authorize, getUser);

userRoutes.post("/", (req, res) => {
  res.send({ title: "create new user" });
});

userRoutes.put("/:id", (req, res) => {
  res.send({ title: "update user" });
});

userRoutes.delete("/:id", (req, res) => {
  res.send({ title: "delete users" });
});

export default userRoutes;
