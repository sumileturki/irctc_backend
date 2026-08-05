const { config } = require("../config");
const { BadRequestError } = require("../utils/errors");
const authService = require("../services/auth.service");

const sendOTP = async(req, res)=>{

    const {firstName, lastName, email, password, confirmPassword} = req.body;

    if(!firstName || !lastName || !email || !password || !confirmPassword){
        throw new BadRequestError("All fields are required ")
    }

    if( password !== confirmPassword){
        throw new BadRequestError("Passsword mismatch")
    }

    const {otpSessionId} = await authService.sendOTP(firstName, lastName, email, password);

    res.cookie("otp_session", otpSessionId,{
        httpOnly: true,
        secure:true,
        sameSite: "strict",
        maxAge: (config.OTP_TTL || 300) * 1000
    }).status(200).json({
        success:true,
        message: "Otp sent Succesfully"
    })
}

module.exports = {
    sendOTP
};