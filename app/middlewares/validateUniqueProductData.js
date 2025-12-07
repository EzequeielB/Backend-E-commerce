import { body } from "express-validator";
import { handleValidationErrors } from "./handleValidationErrors";

import { body } from "express-validator";

export const validateUniqueProductData = [
  body("name")
    .isString().withMessage("El nombre debe ser texto")
    .notEmpty().withMessage("El nombre del producto es obligatorio"),

  body("color")
    .isString().withMessage("El color debe ser texto")
    .notEmpty().withMessage("El color es obligatorio"),

  body("id_brand")
    .optional({ nullable: true })
    .isNumeric().withMessage("El campo 'id_brand' debe ser un número válido"),

  body("id_product")
    .optional({ nullable: true })
    .isNumeric().withMessage("El campo 'id_product' debe ser un número válido"),

  body("size")
    .optional()
    .isArray().withMessage("El campo 'size' debe ser un array de IDs numéricos")
    .custom((arr) => arr.every((s) => !isNaN(Number(s))))
    .withMessage("Todos los elementos de 'size' deben ser números válidos"),

  body("stock.count")
    .optional()
    .isNumeric().withMessage("El campo 'stock.count' debe ser un número válido"),

  handleValidationErrors,
];
