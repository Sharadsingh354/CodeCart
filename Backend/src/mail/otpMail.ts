import { transporter } from '../config/nodeMailer.js';
import dotenv from 'dotenv';
dotenv.config();

export const sendOtpMail = async (email: string, otp: string, type: 'admin' | 'users' = 'users') => {
    const userType = (type = 'admin')? 'admin' : 'user';

    const info = await transporter.sendMail({
        from: `"CodeCart Team" <${process.env.NODEMAILER_EMAIL}>`,
        to: email,
        subject: `🔐 Your One-Time Password (OTP) for CodeCart ${userType} registration: ${otp}`,
        html: `
            <div style="max-width: 500px; margin: auto; padding: 24px; font-family: Arial, sans-serif; border: 1px solid #e0e0e0; border-radius: 8px; background-color: #ffffff;">
                <h2 style="color: #1A73E8; margin-bottom: 16px;">CodeCart ${userType} Login/Sigin Verification</h2>
                
                <p style="font-size: 16px; color: #333;">Hello,</p>
                <p style="font-size: 16px; color: #333;">
                  You recently requested to login/Sigin to your <strong>CodeCart</strong> account. Please use the following OTP to complete your login/Signin:
                </p>
          
                <div style="text-align: center; margin: 24px 0;">
                  <span style="display: inline-block; padding: 14px 28px; font-size: 24px; background-color: #1A73E8; color: #fff; border-radius: 6px; letter-spacing: 2px; font-weight: bold;">
                    ${otp}
                  </span>
                </div>
          
                <p style="font-size: 15px; color: #555;">
                  This OTP is valid for <strong>5 minutes</strong>. Do not share this code with anyone for security reasons.
                </p>
          
                <p style="font-size: 15px; color: #555;">
                  If you did not request this login, please ignore this email or contact our support team immediately.
                </p>
          
                <p style="font-size: 15px; color: #555;">Thanks,<br><strong>The CodeCart Team</strong></p>
          
                <hr style="margin: 30px 0; border: none; border-top: 1px solid #eee;">
                <p style="font-size: 12px; color: #999; text-align: center;">
                  This is an automated email. Please do not reply to this message.
                </p>
            </div>
        `,
    });

    console.log(`Otp sent to ${email}, Message ID: ${info.messageId}`);

}