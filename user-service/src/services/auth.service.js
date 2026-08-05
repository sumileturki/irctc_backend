const crypto = require("crypto");
const prisma = require("../config/prisma");
const RedisClient = require("../config/redis");
const { sendOtpEmail } = require("../utils/email");
const { ConflictError, InternalServerError } = require("../utils/errors");
const { config } = require("../config");
const { Prisma } = require("../generated/prisma");

const sendOTP = async (firstName, lastName, email, password) => {
    const existingUser = await prisma.user.findUnique({
        where: { email }
    });

    if (existingUser) {
        throw new ConflictError("User with this email already exists");
    }

    const otp = crypto.randomInt(100000, 999999).toString();
    const otpSessionId = crypto.randomUUID();

    const redis = RedisClient.getInstance();
    const otpData = {
        firstName,
        lastName,
        email,
        password,
        otp
    };

    const ttl = config.OTP_TTL || 300;

    await redis.setex(`otp:${otpSessionId}`, ttl, JSON.stringify(otpData));

    try {
        await sendOtpEmail(email, otp);
    } catch (error) {
        await redis.del(`otp:${otpSessionId}`);
        throw new InternalServerError("Failed to send OTP email");
    }

    return { otpSessionId };
};

module.exports = {
    sendOTP
};