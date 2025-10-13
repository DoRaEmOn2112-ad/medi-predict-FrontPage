import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

export const sendOtpSMS = async (phone, otp) => {
  try {
    // Using MSG91 as an example - you can use any SMS provider
    const response = await axios.post(
      process.env.SMS_PROVIDER_URL || "https://api.msg91.com/api/v5/flow/",
      {
        flow_id: process.env.SMS_FLOW_ID,
        sender: process.env.SMS_SENDER_ID,
        recipients: [
          {
            mobiles: `91${phone}`, // Indian numbers format
            var: otp,
          },
        ],
      },
      {
        headers: {
          authkey: process.env.SMS_AUTH_KEY,
          "Content-Type": "application/json",
        },
      }
    );

    console.log(`OTP SMS sent to ${phone}`);
    return { success: true, data: response.data };
  } catch (error) {
    console.error('Error sending SMS:', error.message);
    return { 
      success: false, 
      error: error.response?.data || error.message 
    };
  }
};