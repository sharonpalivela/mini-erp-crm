import { Request, Response } from "express";
import {
  createCustomer,
  getAllCustomers,
  updateCustomer,
  deleteCustomer,
  searchCustomers,
} from "./customer.service";

import { AuthRequest } from "../../middleware/auth.middleware";


export const addCustomer = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {

    const customer = await createCustomer({
      ...req.body,
      createdById: req.user!.id,
    });

    res.status(201).json({
      success: true,
      message: "Customer created successfully",
      customer,
    });

  } catch (error) {
    console.error("CREATE CUSTOMER ERROR:", error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};


export const getCustomers = async (
  req: Request,
  res: Response
) => {
  try {
    const { status, customerType } = req.query;

    const customers = await getAllCustomers({
      status: status as "LEAD" | "ACTIVE" | "INACTIVE" | undefined,
      customerType: customerType as
        | "RETAIL"
        | "WHOLESALE"
        | "DISTRIBUTOR"
        | undefined,
    });

    res.status(200).json({
      success: true,
      count: customers.length,
      customers,
    });

  } catch (error) {
    console.error("GET CUSTOMERS ERROR:", error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};


export const editCustomer = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const id = Number(req.params.id);

    const customer = await updateCustomer(id, req.body);

    res.status(200).json({
      success: true,
      message: "Customer updated successfully",
      customer,
    });

  } catch (error) {
    console.error("UPDATE CUSTOMER ERROR:", error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};


export const removeCustomer = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const id = Number(req.params.id);

    const customer = await deleteCustomer(id);

    res.status(200).json({
      success: true,
      message: "Customer deleted successfully",
      customer,
    });

  } catch (error) {
    console.error("DELETE CUSTOMER ERROR:", error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};


export const searchCustomerList = async (
  req: Request,
  res: Response
) => {
  try {
    const query = req.query.query as string;

    if (!query) {
      res.status(400).json({
        success: false,
        message: "Search query is required",
      });
      return;
    }

    const customers = await searchCustomers(query);

    res.status(200).json({
      success: true,
      count: customers.length,
      customers,
    });

  } catch (error) {
    console.error("SEARCH CUSTOMER ERROR:", error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};