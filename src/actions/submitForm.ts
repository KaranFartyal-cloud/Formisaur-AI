"use server";

import prisma from "@/lib/prisma";
import { currentUser } from "@clerk/nextjs/server";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const submitForm = async (formId: number, formData: any) => {
  try {
    const user = await currentUser();
    if (!user) {
      return { success: false, message: "user not found" };
    }

    if (!formId) {
      return { success: false, message: "form Id not found" };
    }

    const form = await prisma.form.findUnique({
      where: {
        id: formId,
      },
    });

    if (!form) {
      return { success: false, message: `couldn't find form` };
    }

    await prisma.submissions.create({
      data: {
        formId,
        content: formData,
      },
    });

    await prisma.form.update({
      where: {
        id: formId,
      },
      data: {
        submission: {
          increment: 1,
        },
      },
    });

    return { success: true, message: "form submitted successfully" };
  } catch (error) {
    console.log(error);
    return { success: false, message: "an error occured" };
  }
};
