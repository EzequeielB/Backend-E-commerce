import { body } from "express-validator";
import { handleValidationErrors } from "./handleValidationErrors.js";

export const validateCategoryData = [
  body("name")
    .isString().withMessage("El nombre debe ser texto")
    .notEmpty().withMessage("El nombre de la categoría es obligatorio"),

  body("id_category_parent")
    .optional({ nullable: true })
    .isNumeric().withMessage("El campo 'id_category_parent' debe ser un número válido"),

  handleValidationErrors,
];
