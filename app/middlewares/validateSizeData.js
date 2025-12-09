import { body } from "express-validator";
import { handleValidationErrors } from "./handleValidationErrors.js";

export const validateSizeData = [
  body("size")
    .isString().withMessage("La talla debe ser texto")
    .notEmpty().withMessage("La talla es obligatoria"),
  handleValidationErrors,
];
