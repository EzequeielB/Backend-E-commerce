import { Router } from "express";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import { validateId } from "../middlewares/idValidation.js";
import { upload } from "../middlewares/multerMiddleware.js";

import {
  productById,
  productDelete,
  productsCreate,
  productsList,
  productUpdate,
} from "../controllers/productController.js";
import { validateProductDataCreate } from "../middlewares/validateProductDataCreate.js";
import { normalizeProductData } from "../middlewares/normalizeProductData.js";

const productRoutes = Router();

productRoutes.get("/list", productsList);
productRoutes.get("/:id", validateId, productById);

productRoutes.use(authMiddleware([1]));
productRoutes.post(
  "/create",
  authMiddleware([1]),
  upload.array("images", 10),
  normalizeProductData,
  validateProductDataCreate,
  productsCreate
),
  productRoutes.delete(
    "/delete/:id",
    authMiddleware([1]),
    validateId,
    productDelete
  ),
  productRoutes.put(
    "/update/:id",
    authMiddleware([1]),
    upload.array("images", 10),
    validateId,
    normalizeProductData,
    productUpdate
  );

export default productRoutes;
