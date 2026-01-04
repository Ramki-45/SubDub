import { emailTemplate } from "../utils/email.templete.js";
import dayjs from "dayjs";
import transporter, { accountEmail } from "../config/nodemailer.js";

export const sendReminderEmail = async ({
  to,
  type,
  subscription,
  daysBefore,
}) => {
  if (!to || !type) {
    throw new Error("Missing required parameters");
  }

  // variable name check label
  const template = emailTemplate.find((t) => t.label === type);

  if (!template) {
    throw new Error(`Invalid email type: ${type}`);
  }

  const mailInfo = {
    userName: subscription.user.name,
    subscriptionName: subscription.name,
    renewalDate: dayjs(subscription.renewalDate).format("MMM DD, YYYY"),
    planName: subscription.name,
    price: `${subscription.currency} ${subscription.price} (${subscription.frequency})`,
    paymentMethod: subscription.paymentMethod,
    daysLeft: daysBefore,
    accountSettingsLink: "https://subdub.com/account",
    supportLink: "https://subdub.com/support",
  };

  const subject = template.generateSubject(mailInfo);
  const message = template.generateBody(mailInfo);

  const mailOptions = {
    from: accountEmail,
    to,
    subject,
    html: message,
  };

  await transporter.sendMail(mailOptions);

  console.log(`Email sent successfully → ${to}`);
};
