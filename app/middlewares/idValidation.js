import { param } from "express-validator";
import { handleValidationErrors } from "./handleValidationErrors.js";

export const validateId = [
  param("id")
    .isInt().withMessage("ID inválido"),
  handleValidationErrors,
  (req, res, next) => {
    req.id = Number(req.params.id);
    next();
  },
];
