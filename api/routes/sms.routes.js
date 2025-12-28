const express = require("express");
const auth = require("../middleware/auth");
const db = require("../config/db");
const sendSMS = require("../utils/smsSender");

const router = express.Router();

router.post("/send", auth, async (req, res) => {
  const { phone, message } = req.body;

  const [users] = await db.query(
    "SELECT sms_balance FROM users WHERE id=?",
    [req.user.id]
  );

  if (users[0].sms_balance <= 0) {
    return res.status(400).json({ error: "Insufficient balance" });
  }

  await sendSMS(phone, message);

  await db.query(
    "UPDATE users SET sms_balance = sms_balance - 1 WHERE id=?",
    [req.user.id]
  );

  res.json({ success: true });
});

module.exports = router;
