import { PrismaClient } from "../generated/prisma/index.js";

const prisma = new PrismaClient();

import { uploadImageBuffer, deleteImageByPublicId } from "../utils/cloudinary.js";

export const createProduct = async (data, files = []) => {
  const { categories, uniqueProducts, images, ...rest } = data;

  const uploaded = [];
  for (const f of files) {
    const result = await uploadImageBuffer(f.buffer, f.originalname);
    uploaded.push({ url: result.url, public_id: result.public_id });
  }

  const bodyImages = Array.isArray(images)
    ? images.map((img) => (typeof img === "string" ? { url: img, public_id: "" } : { url: img.url, public_id: img.public_id || "" }))
    : [];

  return prisma.product.create({
    data: {
      ...rest,
      is_deleted: false,
      categories: categories?.length ? { connect: categories.map((id) => ({ id })) } : undefined,
      uniqueProducts: uniqueProducts?.length ? { connect: uniqueProducts.map((id) => ({ id })) } : undefined,
      images: { create: [...uploaded, ...bodyImages] },
    },
    include: {
      categories: true,
      images: true,
      uniqueProducts: { include: { brand: true, size: true, stock: true } },
    },
  });
};




export const listProducts = async () => {
  return prisma.product.findMany({
    where: { is_deleted: false },
    include: {
      categories:true,
      images: true,
      uniqueProducts: {
        include: {
          brand: true,
          size: true,
          stock: true,
        },
      },
    },
  });
};

export const searchProductById = async (id) => {
  const foundProduct = await prisma.product.findUnique({
    where: { id: Number(id) },
    include: {
      categories:true,
      images: true,
      uniqueProducts: {
        include: {
          brand: true,
          size: true,
          stock: true,
        },
      },
    },
  });
  if (!foundProduct) {
    const err = new Error("No existe producto con ese ID");
    err.status = 404;
    throw err;
  }
  return foundProduct;
};

export const updateProduct = async ({ id, data, files = [] }) => {
  const productId = Number(id);

  const found = await prisma.product.findUnique({
    where: { id: productId },
    include: { images: true },
  });
  if (!found) {
    const err = new Error("No existe producto con ese ID");
    err.status = 404;
    throw err;
  }

  for (const img of found.images) {
    if (img.public_id) {
      await deleteImageByPublicId(img.public_id);
    }
  }

  const uploaded = [];
  for (const f of files) {
    const result = await uploadImageBuffer(f.buffer, f.originalname);
    uploaded.push({ url: result.url, public_id: result.public_id });
  }

  return prisma.product.update({
    where: { id: productId },
    data: {
      name: data.name,
      description: data.description,
      offer: data.offer,
      unit_price: data.unit_price,
      categories: data.categories?.length
        ? { set: data.categories.map((id) => ({ id })) }
        : undefined,
      uniqueProducts: data.uniqueProducts?.length
        ? { set: data.uniqueProducts.map((id) => ({ id })) }
        : undefined,
      images: {
        deleteMany: {},     
        create: uploaded,  
      },
    },
    include: {
      categories: true,
      images: true,
      uniqueProducts: { include: { brand: true, size: true, stock: true } },
    },
  });
};


export const deleteProduct = async (id) => {
  const productId = Number(id);
  const found = await prisma.product.findUnique({
    where: { id: productId },
    include: { images: true },
  });
  if (!found) {
    const err = new Error("No existe producto con ese ID");
    err.status = 404;
    throw err;
  }

  for (const img of found.images) {
    if (img.public_id) await deleteImageByPublicId(img.public_id);
  }

  return prisma.product.update({
    where: { id: productId },
    data: { is_deleted: true },
  });
};