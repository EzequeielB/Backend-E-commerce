import { body } from "express-validator";
import { handleValidationErrors } from "./handleValidationErrors.js";

export const validateProductDataCreate = [
  body("name")
    .isString().withMessage("El nombre debe ser texto")
    .notEmpty().withMessage("El nombre del producto es obligatorio"),

  body("description")
    .isString().withMessage("La descripción debe ser texto")
    .notEmpty().withMessage("La descripción del producto es obligatoria"),

  body("offer")
    .optional({ nullable: true })
    .isFloat({ min: 0 }).withMessage("El campo 'offer' debe ser un número válido mayor o igual a 0"),

  body("unit_price")
    .isFloat({ min: 0 }).withMessage("El campo 'unit_price' debe ser un número válido mayor o igual a 0"),

  body("categories")
    .optional({ nullable: true })
    .isArray().withMessage("El campo 'categories' debe ser un array")
    .custom((arr) => arr.every((c) => !isNaN(Number(c)) && Number(c) > 0))
    .withMessage("Todos los elementos de 'categories' deben ser IDs numéricos válidos"),

  body("uniqueProducts")
    .optional({ nullable: true })
    .isArray().withMessage("El campo 'uniqueProducts' debe ser un array")
    .custom((arr) => arr.every((u) => !isNaN(Number(u)) && Number(u) > 0))
    .withMessage("Todos los elementos de 'uniqueProducts' deben ser IDs numéricos válidos"),

  body("images")
    .optional()
    .isArray().withMessage("El campo 'images' debe ser un array")
    .custom((arr) =>
      arr.every((img) =>
        (typeof img === "string" && img.trim()) ||
        (typeof img === "object" && img.url && img.url.trim())
      )
    )
    .withMessage("Cada elemento de 'images' debe ser una cadena o un objeto con propiedad 'url' no vacía"),

  handleValidationErrors,
];
