import {Job, Worker} from 'bullmq';
import { sendOtpMail } from '../mail/otpMail.js';
import dotenv from 'dotenv';
dotenv.config();

const otpWorker = new Worker('email-otp', async(job: Job) => {
    const {email, otp, type} = job.data;

    await sendOtpMail(email, otp, type);
},
{
    connection: {url: process.env.REDIS_URL as string}
});

// otpWorker.on('completed', job => {
//   console.log(`${job.id} has completed!`);
// });

// otpWorker.on('failed', (job, err) => {
//   console.log(`${job?.id} has failed with ${err.message}. Failed to send otp to ${job?.data?.email}`);
// });