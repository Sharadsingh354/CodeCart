import { redis } from "../config/redisClient.js";
import { otpQueue } from "../queues/otpQueue.js";

const generateOtp = () => {
    // const min = Math.pow(10, 6 - 1); 
    // const max = Math.pow(10, 6) - 1;  
    // return Math.floor(Math.random() * (max - min + 1)) + min;

    return Math.floor(Math.random()* Math.pow(10, 6)).toString().padStart(6, '0');
}


export const setandrequestOtp = async (email: string, type: 'admin' | 'users' = 'users') => {
    try{
        const set = await redis.set(`${type}:${email}:otp_requested`, "true", 'EX', 60, 'NX');

        if(!set){
            return false;
        } else{
            const otp = generateOtp();

            await redis.setex(`${type}:${email}:otp`, 300, otp);

            await otpQueue.add('email-otp', {email, otp, type});

            return true;
        }
    }catch(err){
        throw err;
    }
}