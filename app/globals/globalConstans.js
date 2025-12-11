import dotenv from "dotenv";
dotenv.config();

export const SECRET = process.env.SECRET || "MI_SECRETO";
export const PORT = process.env.PORT || 5000;
export const CLOUD_NAME = process.env.CLOUD_NAME;
export const API_KEY = process.env.API_KEY;
export const API_SECRET = process.env.API_SECRET;
