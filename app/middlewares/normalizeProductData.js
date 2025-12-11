export const normalizeProductData = (req, res, next) => {
  try {

    if (req.body.offer !== undefined) {
      req.body.offer = Number(req.body.offer);
    }
    if (req.body.unit_price !== undefined) {
      req.body.unit_price = Number(req.body.unit_price);
    }

    ["categories", "uniqueProducts"].forEach((field) => {
      if (req.body[field]) {

        if (typeof req.body[field] === "string") {
          try {
            const parsed = JSON.parse(req.body[field]);
            req.body[field] = Array.isArray(parsed) ? parsed : [parsed];
          } catch {
            req.body[field] = [Number(req.body[field])];
          }
        }

        if (Array.isArray(req.body[field])) {
          req.body[field] = req.body[field].map((id) => Number(id));
        }
      }
    });

    ["removeImageIds", "keepImageIds"].forEach((field) => {
      if (req.body[field]) {
        if (typeof req.body[field] === "string") {
          try {
            const parsed = JSON.parse(req.body[field]);
            req.body[field] = Array.isArray(parsed) ? parsed : [parsed];
          } catch {
            req.body[field] = [Number(req.body[field])];
          }
        }
        if (Array.isArray(req.body[field])) {
          req.body[field] = req.body[field].map((id) => Number(id));
        }
      }
    });

    next();
  } catch (err) {
    next(err);
  }
};
