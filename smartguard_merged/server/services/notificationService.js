const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

const getDaysLeft = (expiryDate) => {
  const now = new Date();
  const diff = new Date(expiryDate) - now;
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
};

const getUrgencyColor = (daysLeft) => {
  if (daysLeft <= 0) return '#ef4444';
  if (daysLeft <= 3) return '#f59e0b';
  return '#a3c82e';
};

const getUrgencyText = (daysLeft) => {
  if (daysLeft <= 0) return 'EXPIRED';
  if (daysLeft === 1) return '1 day left';
  return `${daysLeft} days left`;
};

const buildEmailHtml = (product, daysLeft) => {
  const urgencyColor = getUrgencyColor(daysLeft);
  const urgencyText = getUrgencyText(daysLeft);
  const expiryFormatted = new Date(product.expiryDate).toLocaleDateString('en-GB', {
    day: '2-digit', month: 'short', year: 'numeric',
  });

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width,initial-scale=1.0"/>
</head>
<body style="margin:0;padding:0;background:#0e120d;font-family:'DM Sans',Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#0e120d;padding:40px 0;">
    <tr>
      <td align="center">
        <table width="560" cellpadding="0" cellspacing="0" style="background:#141a12;border:1px solid #2a3520;border-radius:16px;overflow:hidden;">
          <!-- Header -->
          <tr>
            <td style="background:#141a12;padding:32px 40px 24px;border-bottom:1px solid #2a3520;">
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td>
                    <span style="font-family:Syne,Arial,sans-serif;font-size:22px;font-weight:800;color:#f0f4e8;letter-spacing:-0.02em;">
                      ✦ ExpiryGuard
                    </span>
                    <div style="margin-top:4px;">
                      <span style="font-size:11px;font-weight:600;letter-spacing:0.12em;text-transform:uppercase;background:#2a3a10;color:#c8f53a;padding:2px 10px;border-radius:9999px;">
                        IoT-Powered Expiry Tracking
                      </span>
                    </div>
                  </td>
                  <td align="right">
                    <span style="background:${urgencyColor}22;color:${urgencyColor};font-size:12px;font-weight:700;padding:6px 14px;border-radius:9999px;border:1px solid ${urgencyColor}44;">
                      ${urgencyText.toUpperCase()}
                    </span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <!-- Body -->
          <tr>
            <td style="padding:32px 40px;">
              <p style="color:#a8b89a;font-size:14px;margin:0 0 8px;">Product Alert</p>
              <h1 style="font-family:Syne,Arial,sans-serif;font-size:26px;font-weight:800;color:#f0f4e8;margin:0 0 6px;line-height:1.1;">
                ${product.name}
              </h1>
              ${product.brand ? `<p style="color:#687860;font-size:13px;margin:0 0 24px;">${product.brand}</p>` : '<div style="margin-bottom:24px;"></div>'}

              <!-- Expiry Box -->
              <div style="background:#1c2419;border:1px solid #2a3520;border-left:4px solid ${urgencyColor};border-radius:8px;padding:20px 24px;margin-bottom:24px;">
                <table width="100%" cellpadding="0" cellspacing="0">
                  <tr>
                    <td>
                      <p style="color:#687860;font-size:11px;font-weight:600;letter-spacing:0.1em;text-transform:uppercase;margin:0 0 4px;">Expiry Date</p>
                      <p style="color:#f0f4e8;font-size:20px;font-weight:700;margin:0;">${expiryFormatted}</p>
                    </td>
                    <td align="right">
                      <p style="color:#687860;font-size:11px;font-weight:600;letter-spacing:0.1em;text-transform:uppercase;margin:0 0 4px;">Status</p>
                      <p style="color:${urgencyColor};font-size:20px;font-weight:700;margin:0;">${urgencyText}</p>
                    </td>
                  </tr>
                </table>
              </div>

              ${product.category ? `<p style="color:#a8b89a;font-size:13px;margin:0 0 4px;"><strong style="color:#687860;">Category:</strong> ${product.category}</p>` : ''}
              ${product.quantity ? `<p style="color:#a8b89a;font-size:13px;margin:0 0 20px;"><strong style="color:#687860;">Quantity:</strong> ${product.quantity} ${product.unit || 'pieces'}</p>` : ''}

              <p style="color:#a8b89a;font-size:14px;line-height:1.6;margin:20px 0 28px;">
                ${daysLeft <= 0
                  ? 'This product has already expired. Please remove it from use immediately and dispose of it safely.'
                  : daysLeft <= 3
                  ? `This product expires very soon. Take action now to use or replace it before it expires.`
                  : `This product is approaching its expiry date. Plan to use it within the next week.`
                }
              </p>

              <a href="${process.env.CLIENT_URL || 'http://localhost:3000'}/dashboard"
                 style="display:inline-block;background:#c8f53a;color:#0e120d;font-size:14px;font-weight:700;padding:14px 28px;border-radius:4px;text-decoration:none;letter-spacing:0.01em;">
                View Dashboard →
              </a>
            </td>
          </tr>
          <!-- Footer -->
          <tr>
            <td style="background:#0e120d;padding:20px 40px;border-top:1px solid #2a3520;">
              <p style="color:#687860;font-size:12px;margin:0;text-align:center;">
                ExpiryGuard — Smart expiry tracking for everyone<br/>
                You're receiving this because you added <strong style="color:#a8b89a;">${product.name}</strong> to your ExpiryGuard account.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
};

const sendExpiryNotification = async (user, product, type) => {
  const daysLeft = getDaysLeft(product.expiryDate);
  const subjects = {
    sevenDays: `⚠️ "${product.name}" expires in 7 days`,
    threeDays: `🚨 "${product.name}" expires in 3 days`,
    expired: `❌ "${product.name}" has expired`,
  };
  const mailOptions = {
    from: `"ExpiryGuard" <${process.env.EMAIL_USER}>`,
    to: user.email,
    subject: subjects[type],
    html: buildEmailHtml(product, daysLeft),
  };
  await transporter.sendMail(mailOptions);
};

module.exports = { sendExpiryNotification, getDaysLeft };
