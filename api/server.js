require("dotenv").config();
const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/auth.routes");
const smsRoutes = require("./routes/sms.routes");
const paymentRoutes = require("./routes/payment.routes");

const app = express();

app.use(express.json());

app.use(cors({
  origin: ["https://texinsms.netlify.app"],
  methods: ["GET", "POST"]
}));

app.get("/", (req, res) => {
  res.send("Texin SMS API running");
});

app.use("/api/auth", authRoutes);
app.use("/api/sms", smsRoutes);
app.use("/api/payment", paymentRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Server running on " + PORT));
