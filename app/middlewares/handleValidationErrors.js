import { validationResult } from "express-validator";

export const handeValidationErrors = (req,res,next)=>{
    const errrors = validationResult(req);
    if(!errrors.isEmpty()){
        return res.status(400).json({errors: errrors.array()});
    }
    next();
}