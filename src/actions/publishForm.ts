"use server";

import prisma from "@/lib/prisma";
import { currentUser } from "@clerk/nextjs/server";

export const publishForm = async (formId: number) => {
  const user = await currentUser();
  if (!user) {
    return { success: false, message: "user not found" };
  }

  if (!formId) {
    return { success: false, message: "formId not found" };
  }
  const form = await prisma.form.findUnique({
    where: {
      id: formId,
    },
  });

  if (!form) {
    return { success: false, message: "form not found" };
  }

  if (form.ownerId !== user.id) {
    return { success: false, message: "unauthorized" };
  }

  await prisma.form.update({
    where: {
      id: formId,
    },

    data: {
      published: true,
    },
  });
  try {
  } catch (error) {
    console.log(error);
    return {
      success: false,
      message: " an error occured while publishing the form",
    };
  }
};
