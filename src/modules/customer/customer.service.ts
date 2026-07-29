import prisma from "../../config/prisma";


type CustomerType =
  | "RETAIL"
  | "WHOLESALE"
  | "DISTRIBUTOR";

type CustomerStatus =
  | "LEAD"
  | "ACTIVE"
  | "INACTIVE";



export const createCustomer = async (data: {
  name: string;
  mobile: string;
  email?: string;
  businessName: string;
  gstNumber?: string;
  customerType: CustomerType;
  address: string;
  status: CustomerStatus;
  followUpDate?: Date;
  notes?: string;
  createdById: number;
}) => {

  return await prisma.customer.create({
    data,
  });

};





export const getAllCustomers = async (
  filters?: {
    status?: CustomerStatus;
    customerType?: CustomerType;
  }
) => {

  return await prisma.customer.findMany({

    where: {

      ...(filters?.status && {
        status: filters.status,
      }),

      ...(filters?.customerType && {
        customerType: filters.customerType,
      }),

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







export const searchCustomers = async (
  query: string
) => {

  return await prisma.customer.findMany({

    where: {

      OR: [

        {
          name: {
            contains: query,
          },
        },

        {
          mobile: {
            contains: query,
          },
        },

        {
          email: {
            contains: query,
          },
        },

        {
          businessName: {
            contains: query,
          },
        },

      ],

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







export const updateCustomer = async (
  id: number,
  data: {

    name?: string;
    mobile?: string;
    email?: string;
    businessName?: string;
    gstNumber?: string;

    customerType?: CustomerType;

    address?: string;

    status?: CustomerStatus;

    followUpDate?: Date;

    notes?: string;

  }
) => {

  return await prisma.customer.update({

    where: {
      id,
    },

    data,

  });

};








export const deleteCustomer = async (
  id: number
) => {


  // delete dependent follow-ups first
  await prisma.customerFollowUp.deleteMany({

    where: {
      customerId: id,
    },

  });



  return await prisma.customer.delete({

    where: {
      id,
    },

  });

};