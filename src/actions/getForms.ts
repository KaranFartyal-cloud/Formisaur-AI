"use server";

import prisma from "@/lib/prisma";
import { currentUser } from "@clerk/nextjs/server";

export const getForms = async () => {
  const user = await currentUser();
  if (!user) {
    return { success: false, message: "user not found" };
  }
  try {
    const forms = await prisma.form.findMany({
      where: {
        ownerId: user.id,
      },
    });

    // console.log(forms);

    if (!forms) {
      return { success: false, message: "forms not found" };
    }

    return {
      success: true,
      message: "data found",
      data: forms,
    };
  } catch (error) {
    console.log(error);
    return { success: false, message: "unknown error occured" };
  }
};
