import { body } from "express-validator";
import { handleValidationErrors } from "./handleValidationErrors.js";

export const validateCartData = [
  body("user")
    .optional({ nullable: true })
    .isInt({ min: 1 }).withMessage("El campo 'user' debe ser un ID numérico válido mayor a 0"),

  body("items")
    .optional()
    .isArray().withMessage("El campo 'items' debe ser un array")
    .custom((arr) =>
      arr.every((i) =>
        !isNaN(Number(i.id_uniqueProduct)) &&
        Number(i.id_uniqueProduct) > 0 &&
        !isNaN(Number(i.units)) &&
        Number(i.units) > 0
      )
    )
    .withMessage("Cada item debe tener 'id_uniqueProduct' y 'units' válidos"),

  handleValidationErrors,
];
