import { createRequire } from "module";
const require = createRequire(import.meta.url);
const { serve } = require("@upstash/workflow/express");
import Subscription from "../models/subscription.model.js";
import dayjs from "dayjs";
import { sendReminderEmail } from "../utils/send-email.js";

// Days before renewal to send reminders
const REMAINDER = [7, 5, 3, 1];

export const sendRemainders = serve(async (context) => {
  const { subscriptionId } = context.requestPayload;

  const subscription = await fetchSubscription(context, subscriptionId);
  if (!subscription || subscription.status !== "active") return;

  const renewalDate = dayjs(subscription.renewalDate);
  if (renewalDate.isBefore(dayjs())) {
    console.log(
      `Renewal date has passed for subscription ${subscriptionId}. stopping workflow`
    );
    return;
  }

  for (const daysBefore of REMAINDER) {
    const reminderDate = renewalDate.subtract(daysBefore, "days");
    // this must match the label in email.template.js
    const label = `${daysBefore} days before reminder`;

    if (reminderDate.isAfter(dayjs())) {
      await sleepUntilRemainder(context, label, reminderDate);
    }
    await triggerRemainder(context, label, subscription, daysBefore);
  }
});

const fetchSubscription = async (context, subscriptionId) => {
  return await context.run("get subscription", async () => {
    return Subscription.findById(subscriptionId)
      .populate("user", "name email")
      .lean();
  });
};

const sleepUntilRemainder = async (context, label, date) => {
  console.log(`Sleeping until ${label} at ${date}`);
  await context.sleepUntil(label, date.toDate());
};

const triggerRemainder = async (context, label, subscription, daysBefore) => {
  return await context.run(label, async () => {
    console.log(`Triggering ${label}`);

    await sendReminderEmail({
      to: subscription.user.email,
      type: label,
      subscription,
      daysBefore,
    });
  });
};
