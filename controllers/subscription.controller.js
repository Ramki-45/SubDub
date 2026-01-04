import Subscription from "../models/subscription.model.js";
import { workflowClient } from "../config/upstash.js";
import { SERVER_URL } from "../config/env.js";

export const createSubscription = async (req, res, next) => {
  try {
    const subscription = await Subscription.create({
      ...req.body,
      user: req.user._id,
    });
    //used to START a background workflow after your main work is done.
    await workflowClient.trigger({
      url: `${SERVER_URL}/api/v1/workflows/subscription/reminder`,
      body: JSON.stringify({
        subscriptionId: subscription.id,
      }),
      headers: {
        "content-type": "application/json",
      },
      workflowId: `subscription-${subscription._id}`,
      retries: 0,
    });
    console.log("Workflow triggered for subscription:", subscription._id);

    res.status(201).json({ sucess: true, data: subscription });
  } catch (error) {
    next(error);
  }
};

export const getUserSubscription = async (req, res, next) => {
  try {
    //check if the user is the same one as in token
    if (req.params.id !== req.user.id) {
      const error = new Error("You are not the owner of this account");
      throw error;
    }

    const subscriptions = await Subscription.find({ user: req.user._id });

    res.status(201).json({ sucess: true, data: subscriptions });
  } catch (error) {
    next(error);
  }
};

export const deleteSubscription = async (req, res, next) => {
  try {
    const { id } = req.params;

    // 1️⃣ Find subscription
    const subscription = await Subscription.findById(id);

    if (!subscription) {
      return res.status(404).json({
        success: false,
        message: "Subscription not found",
      });
    }

    // 2️⃣ Ownership check
    if (subscription.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "You are not allowed to delete this subscription",
      });
    }

    // 3️⃣ Soft delete (recommended)
    subscription.status = "cancelled";
    await subscription.save();

    // OR ❌ hard delete (not recommended with workflows)
    // await Subscription.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: "Subscription cancelled successfully",
    });
  } catch (error) {
    next(error);
  }
};
