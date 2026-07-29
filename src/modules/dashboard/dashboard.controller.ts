import { Request, Response } from "express";
import { getDashboardStats } from "./dashboard.service";

export const getStats = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const stats = await getDashboardStats();

    res.status(200).json({
      success: true,
      stats,
    });

  } catch (error) {
    console.error("DASHBOARD ERROR:", error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};