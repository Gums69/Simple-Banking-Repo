const axios = require('axios');

/**
 * Sends an SMS OTP using the Fast2SMS gateway.
 * @param {string} phoneNumber - The recipient's phone number.
 * @param {string} otp - The One-Time Password to send.
 * @returns {Promise<boolean>} - Returns true if sent successfully, false otherwise.
 */
const sendSMS = async (phoneNumber, otp) => {
    const apiKey = process.env.FAST2SMS_API_KEY;

    if (!apiKey) {
        console.warn('[SMS SERVICE] FAST2SMS_API_KEY is not set. Falling back to console logging.');
        console.log(`[OTP SERVICE] SMS for ${phoneNumber}: ${otp}`);
        return true;
    }

    try {
        const response = await axios.get('https://www.fast2sms.com/dev/bulkV2', {
            params: {
                authorization: apiKey,
                variables_values: otp,
                route: 'otp',
                numbers: phoneNumber
            }
        });

        if (response.data && response.data.return) {
            console.log(`[SMS SERVICE] OTP sent successfully to ${phoneNumber}`);
            return true;
        } else {
            console.error(`[SMS SERVICE] Failed to send OTP to ${phoneNumber}:`, response.data.message);
            return false;
        }
    } catch (error) {
        console.error(`[SMS SERVICE] Error sending SMS to ${phoneNumber}:`, error.message);
        return false;
    }
};

module.exports = { sendSMS };
