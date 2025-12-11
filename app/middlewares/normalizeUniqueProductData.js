export const normalizeUniqueProductData = (req, res, next) => {
  if (Array.isArray(req.body.size)) {
    req.body.size = req.body.size.map((id) => ({ id: Number(id) }));
  }

  if (req.body.id_product === undefined) {
    delete req.body.id_product;
  }

  next();
};
