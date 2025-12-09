import { body } from "express-validator";
import { handleValidationErrors } from "./handleValidationErrors.js";

export const validateBrandData = [
  body("name")
    .isString().withMessage("El nombre debe ser texto")
    .notEmpty().withMessage("El nombre de la categoría es obligatorio"),

  body("external_reference")
    .isString().withMessage("El enlace debe ser texto")
    .notEmpty().withMessage("El enlace de referencia es obligatorio"),

  handleValidationErrors,
];
