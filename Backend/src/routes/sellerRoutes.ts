import express  from "express";
import { auth, requiredType } from "../middlewares/auth.js";

const router = express.Router();

router.use(auth);
router.use(requiredType('sellers'));

router.post