import prisma from "../../config/prisma";

export const createFollowUp = async (data: {
  customerId: number;
  note: string;
  followUpDate: Date;
  createdById: number;
}) => {
  return await prisma.customerFollowUp.create({
    data,
  });
};


export const getCustomerFollowUps = async (
  customerId: number
) => {
  return await prisma.customerFollowUp.findMany({
    where: {
      customerId,
    },
    include: {
      createdBy: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });
};


export const getUpcomingFollowUps = async () => {
  return await prisma.customerFollowUp.findMany({
    where: {
      followUpDate: {
        gte: new Date(),
      },
    },
    include: {
      customer: {
        select: {
          id: true,
          name: true,
          mobile: true,
          businessName: true,
        },
      },
      createdBy: {
        select: {
          id: true,
          name: true,
        },
      },
    },
    orderBy: {
      followUpDate: "asc",
    },
  });
};