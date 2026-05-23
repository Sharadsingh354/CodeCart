import type { Request, Response, NextFunction } from "express";
import { responseHandler } from "../utils/responseHandler.js";
import { pool, supabase } from "../config/db.js";
import { setCookie } from "../utils/setCookie.js";
import { v2 as cloudinary } from 'cloudinary';

export const addSeller = async(req: Request, res: Response, next: NextFunction) => {
    try {
        const userId = req.body.user.userId;
        const {razorpayAccountId, bio = null, acceptedTerms} = req.body;

        if(!acceptedTerms) return responseHandler(res, 400, false, `Terms and condition are not accepted.`);

        const query = `INSERT INTO sellers (user_id, razorpay_account_id, bio, accepted_terms)
        VALUES($1, $2, $3, $4)
        RETURNING id;`;
        const values = [userId, razorpayAccountId, bio, acceptedTerms];

        const result = await pool.query(query, values);

        const sellerId = result.rows[0].id

        setCookie(res, {id:userId, sellerId}, 'sellers')

        return responseHandler(res, 200, true, `Seller added successfully`);

    } catch (err) {
        next(err)
    }
}

export const addProjectData = async(req: Request, res: Response, next: NextFunction) => {
    try {
        const sellerId = req.body.user.sellerId;
        const {title, languages, description, price} = req.body;

        const query = `INSERT INTO projects (seller_id, title, languages, description, price)
        VALUES($1, $2, $3, $4, $5);`;
        const values = [sellerId, title, languages, description, price];

        await pool.query(query, values);

        return responseHandler(res, 200, true, 'Project Data added successfully.');
    } catch (err) {
        next(err)
    }
}

export const generateImageSignature = async(req: Request, res: Response, next: NextFunction) => {
    try {
        const maxImageAllowed = 5, maxImageSize = 1*1024*1024;
        const {totalImagesRequested} = req.body;

        if (!totalImagesRequested || totalImagesRequested <= 0) {
            return responseHandler(res, 400, false, 'You must request at least 1 image upload.');
        }

        if (totalImagesRequested > maxImageAllowed) {
            return responseHandler(res,  400, false, `You cannot upload more than ${maxImageAllowed} images.`);
        }

        const timestamp = Math.round(new Date().getTime() / 1000);
        const folder = 'project_images';
        
        const uploadParams = {
            timestamp: timestamp,
            folder: folder,
            max_file_size: maxImageSize 
        };
        
        const signature = cloudinary.utils.api_sign_request(
            uploadParams,
            process.env.CLOUDINARY_API_SECRET as string
        );

        const data = {signature, timestamp, cloudName: process.env.CLOUDINARY_CLOUD_NAME,apiKey: process.env.CLOUDINARY_API_KEY,folder,maxFileSize: maxImageSize};

        return responseHandler(res,200, true,'Image signature created.', data)

    } catch (err) {
        next(err)
    }
}


export const addProjectImage = async(req: Request, res: Response, next: NextFunction) => {
    
    const images:[{url: string; publicId: string}] = req.body.images; // 'images' is an array of { url, publicId }

    if (!images || images.length > 5) {
        return res.status(400).json({ error: "Invalid image count. Maximum 5 allowed." });
    }

    try {
        for (const image of images) {
            const assetMetadata = await cloudinary.api.resource(image.publicId);
            
            if (assetMetadata.resource_type !== 'image') {
                return responseHandler(res, 400, false, "Fake file type detected." );
            }
        }

        const query = `INSERT INTO projects (image_url)
        VALUES ($1)
        RETURNING *;`;
        const values = [images.map(image => image.url)];

        const result = await pool.query(query, values);

        return responseHandler(res, 200, true, 'Images added successfully', result.rows[0]);

    } catch (err) {
        next(err)
    }
}


export const generatePresignedUploadUrl = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { fileName, fileType, fileSize } = req.body;
        const sellerId = req.body.user.sellerId;

        const maxFilesize = 50*1024*1024; //50mb
        if (fileSize > maxFilesize) {
            return responseHandler(res, 400, false, 'File size exceeds the 50MB limit.');
        }

        if (fileType !== 'application/zip' && fileType !== 'application/x-zip-compressed') {
            return responseHandler(res, 400, false, "Only ZIP files are allowed.");
        }

        const cleanFileName = `${Date.now()}-${fileName.replace(/[^a-zA-Z0-9.]/g, '_')}`;
        const filePath = `listings/${sellerId}/${cleanFileName}`;

        const { data, error } = await supabase.storage.from('code-marketplace').createSignedUploadUrl(filePath);

        if (error || !data) {
            console.error(error);
            const err = {'message': error?.message || 'Failed to generate upload signature'}
            next(err);
            return;
        }

        return responseHandler(res, 200, true, 'Upload signature created successfully', {uploadUrl : data.signedUrl, path: filePath})
    } catch (err) {
        next(err)
    }
}

export const uploadProject = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const {projectPath} = req.body;
        const {sellerId} = req.body.user;

    } catch (err) {
        next(err);
    }
}