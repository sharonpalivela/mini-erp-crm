import prisma from "../../config/prisma";


export const createProduct = async (data: {
  name: string;
  sku: string;
  category: string;
  unitPrice: number;
  currentStock: number;
  minStockAlert: number;
  warehouseLocation: string;
}) => {

  return await prisma.product.create({
    data,
  });

};



export const getAllProducts = async () => {

  return await prisma.product.findMany({

    orderBy: {
      id: "desc",
    },

  });

};



export const updateProduct = async (
  id: number,
  data: {
    name?: string;
    sku?: string;
    category?: string;
    unitPrice?: number;
    currentStock?: number;
    minStockAlert?: number;
    warehouseLocation?: string;
  }
) => {

  return await prisma.product.update({

    where: {
      id,
    },

    data,

  });

};



export const deleteProduct = async (
  id: number
) => {

  return await prisma.product.delete({

    where: {
      id,
    },

  });

};