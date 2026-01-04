import { Router } from "express";
import authorize from "../middleware/auth.middleware.js";
import {
  createSubscription,
  deleteSubscription,
  getUserSubscription,
} from "../controllers/subscription.controller.js";

const subscriptionRouter = Router();

subscriptionRouter.get("/", (req, res) => {
  res.send({ title: "get all subscription" });
});

subscriptionRouter.get("/:id", (req, res) => {
  res.send({ title: "getsubscription detail" });
});

subscriptionRouter.post("/", authorize, createSubscription);

subscriptionRouter.put("/:id", (req, res) => {
  res.send({ title: "update subscription" });
});

subscriptionRouter.delete("/:id", (req, res) => {
  res.send({ title: "delete subscription" });
});

subscriptionRouter.get("/user/:id", authorize, getUserSubscription);

subscriptionRouter.put("/:id/cancel", authorize, deleteSubscription);

subscriptionRouter.get("/upcoming-renewals", (req, res) => {
  res.send({ title: "get upcoming renewals" });
});

export default subscriptionRouter;
