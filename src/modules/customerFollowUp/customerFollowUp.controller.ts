import { Response, NextFunction } from "express";
import {
  createFollowUp,
  getCustomerFollowUps,
  getUpcomingFollowUps,
} from "./customerFollowUp.service";

import { AuthRequest } from "../../middleware/auth.middleware";


export const addFollowUp = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {

    const customerId = Number(req.params.customerId);

    if (!customerId) {
      res.status(400).json({
        success: false,
        message: "Invalid customer ID",
      });
      return;
    }


    const followUpDate = new Date(req.body.followUpDate);

    if (isNaN(followUpDate.getTime())) {
      res.status(400).json({
        success: false,
        message: "Invalid follow-up date",
      });
      return;
    }


    const followUp = await createFollowUp({
      customerId,
      note: req.body.note,
      followUpDate,
      createdById: req.user!.id,
    });


    res.status(201).json({
      success: true,
      message: "Follow-up created successfully",
      followUp,
    });


  } catch (error) {
    console.error("CREATE FOLLOW-UP ERROR:", error);
    next(error);
  }
};



export const getFollowUps = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {

  try {

    const customerId = Number(req.params.customerId);

    if (!customerId) {
      res.status(400).json({
        success: false,
        message: "Invalid customer ID",
      });
      return;
    }


    const followUps = await getCustomerFollowUps(customerId);


    res.status(200).json({
      success: true,
      count: followUps.length,
      followUps,
    });


  } catch (error) {
    console.error("GET FOLLOW-UPS ERROR:", error);
    next(error);
  }

};



export const getUpcoming = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {

  try {

    const followUps = await getUpcomingFollowUps();


    res.status(200).json({
      success: true,
      count: followUps.length,
      followUps,
    });


  } catch (error) {
    console.error("GET UPCOMING FOLLOW-UPS ERROR:", error);
    next(error);
  }

};