import prisma from "../../config/prisma";

export const getDashboardStats = async () => {

  const totalCustomers = await prisma.customer.count();

  const activeCustomers = await prisma.customer.count({
    where: {
      status: "ACTIVE",
    },
  });

  const leadCustomers = await prisma.customer.count({
    where: {
      status: "LEAD",
    },
  });

  const inactiveCustomers = await prisma.customer.count({
    where: {
      status: "INACTIVE",
    },
  });

  const upcomingFollowUps = await prisma.customerFollowUp.count({
    where: {
      followUpDate: {
        gte: new Date(),
      },
    },
  });


  return {
    totalCustomers,
    activeCustomers,
    leadCustomers,
    inactiveCustomers,
    upcomingFollowUps,
  };
};