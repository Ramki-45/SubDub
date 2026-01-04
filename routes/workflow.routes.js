import { Router } from "express";
import express from "express";
import { sendRemainders } from "../controllers/workflow.controller.js";

const workflowRouter = Router();

workflowRouter.post(
  "/subscription/reminder",
  express.raw({ type: "*/*" }),
  sendRemainders
);

export default workflowRouter;
