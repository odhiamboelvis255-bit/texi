const axios = require("axios");

module.exports = async (phone, message) => {
  const payload = `userid=${process.env.SMS_USERID}&password=${process.env.SMS_PASSWORD}&senderid=TEXIN&mobile=${phone}&msg=${message}`;

  const res = await axios.post(process.env.SMS_API_URL, payload);
  return res.data;
};
