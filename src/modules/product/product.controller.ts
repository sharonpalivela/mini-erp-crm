import { Request, Response } from "express";
import {
  createProduct,
  getAllProducts,
  updateProduct,
  deleteProduct,
} from "./product.service";


export const addProduct = async (
  req: Request,
  res: Response
) => {

  try {

    const product = await createProduct(req.body);

    res.status(201).json({
      success: true,
      message: "Product created successfully",
      product,
    });


  } catch(error){

    console.error("CREATE PRODUCT ERROR:", error);

    res.status(500).json({
      success:false,
      message:"Internal Server Error",
    });

  }

};




export const getProducts = async (
  req: Request,
  res: Response
) => {

  try {

    const products = await getAllProducts();

    res.status(200).json({
      success:true,
      count: products.length,
      products,
    });


  } catch(error){

    console.error("GET PRODUCTS ERROR:", error);

    res.status(500).json({
      success:false,
      message:"Internal Server Error",
    });

  }

};




export const editProduct = async (
  req: Request,
  res: Response
) => {

  try {

    const id = Number(req.params.id);

    const product = await updateProduct(
      id,
      req.body
    );


    res.status(200).json({
      success:true,
      message:"Product updated successfully",
      product,
    });


  } catch(error){

    console.error("UPDATE PRODUCT ERROR:", error);

    res.status(500).json({
      success:false,
      message:"Internal Server Error",
    });

  }

};





export const removeProduct = async (
  req: Request,
  res: Response
) => {

  try {

    const id = Number(req.params.id);

    const product = await deleteProduct(id);


    res.status(200).json({
      success:true,
      message:"Product deleted successfully",
      product,
    });


  } catch(error){

    console.error("DELETE PRODUCT ERROR:", error);

    res.status(500).json({
      success:false,
      message:"Internal Server Error",
    });

  }

};