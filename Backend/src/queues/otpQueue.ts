import { Queue} from 'bullmq';
import dotenv from 'dotenv';
dotenv.config();

export const otpQueue = new Queue('email-otp', {
    connection: {url:process.env.REDIS_URL as string},
    defaultJobOptions: {
        attempts: 3
    }
})