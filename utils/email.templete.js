// email.template.js

export const subscriptionReminderTemplate = (data) => {
  const {
    userName,
    subscriptionName,
    renewalDate,
    planName,
    price,
    paymentMethod,
    accountSettingsLink,
    supportLink,
    daysLeft,
  } = data;

  return `
<!DOCTYPE html>
<html>
  <body style="background:#f4f6f8;font-family:Arial;padding:20px;">
    <div style="max-width:600px;background:#fff;padding:24px;border-radius:8px;">
      <h2>Hello ${userName}, 👋</h2>

      <p>
        Your <strong>${subscriptionName}</strong> subscription will renew in
        <strong>${daysLeft} day(s)</strong>.
      </p>

      <p><strong>Renewal Date:</strong> ${renewalDate}</p>
      <p><strong>Plan:</strong> ${planName}</p>
      <p><strong>Price:</strong> ${price}</p>
      <p><strong>Payment Method:</strong> ${paymentMethod}</p>

      <a href="${accountSettingsLink}"
         style="display:inline-block;margin-top:16px;padding:12px 18px;
                background:#2563eb;color:#fff;text-decoration:none;border-radius:6px;">
        Manage Subscription
      </a>

      <p style="margin-top:20px;">
        Need help? <a href="${supportLink}">Contact Support</a>
      </p>

      <hr />
      <small>This is an automated email from Subdub.</small>
    </div>
  </body>
</html>`;
};

export const emailTemplate = [
  {
    label: "7 days before reminder",
    generateSubject: (data) =>
      `⏳ Your ${data.subscriptionName} subscription renews in 7 days`,
    generateBody: (data) => subscriptionReminderTemplate(data),
  },

  {
    label: "5 days before reminder",
    generateSubject: (data) =>
      `🔔 5 days left – ${data.subscriptionName} renews soon`,
    generateBody: (data) => subscriptionReminderTemplate(data),
  },

  {
    label: "3 days before reminder",
    generateSubject: (data) =>
      `⚠️ Only 3 days left for ${data.subscriptionName}`,
    generateBody: (data) => subscriptionReminderTemplate(data),
  },

  {
    label: "1 day before reminder",
    generateSubject: (data) =>
      `🚨 Last day! ${data.subscriptionName} renews tomorrow`,
    generateBody: (data) => subscriptionReminderTemplate(data),
  },
];
