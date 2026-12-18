const nodemailer = require("nodemailer");

const clean = value => String(value).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);

module.exports = async function sendOrderEmail(order) {
  const { EMAIL_USER, EMAIL_PASS } = process.env;
  if (!EMAIL_USER || !EMAIL_PASS) throw new Error("EMAIL_USER or EMAIL_PASS missing");

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user: EMAIL_USER, pass: EMAIL_PASS }
  });

  const rows = order.items.map(item =>
    `<li>${clean(item.name)} x ${item.quantity}: Rs. ${item.price * item.quantity}</li>`
  ).join("");

  await transporter.sendMail({
    from: `"StyleSync" <${EMAIL_USER}>`,
    to: order.customer.email,
    subject: "Your StyleSync order is confirmed",
    html: `<h2>Thank you, ${clean(order.customer.name)}!</h2>
      <p>Your order has been placed successfully.</p>
      <p>Order ID: ${order._id}</p>
      <ul>${rows}</ul>
      <p>Delivery: Rs. ${order.deliveryFee}<br><b>Total: Rs. ${order.total}</b> (Cash on Delivery)</p>`
  });
  // Owner ko naye order ki ittela
  try {
    await transporter.sendMail({
      from: `"StyleSync" <${EMAIL_USER}>`,
      to: process.env.OWNER_EMAIL || EMAIL_USER,
      replyTo: order.customer.email,
      subject: `New order: Rs. ${order.total}`,
      html: `<h2>Naya order aaya hai</h2>
        <p><b>${clean(order.customer.name)}</b><br>
        Phone: ${clean(order.customer.phone)}<br>
        Email: ${clean(order.customer.email)}<br>
        ${clean(order.customer.city)}, ${clean(order.customer.address)}</p>
        <ul>${rows}</ul>
        <p>Delivery: Rs. ${order.deliveryFee}<br><b>Total: Rs. ${order.total}</b> (COD)</p>
        <p>Order ID: ${order._id}</p>`
    });
  } catch (error) {
    console.error("Owner email error:", error.message);
  }
};
