import Analytics from "@/components/Analytics";
import prisma from "@/lib/prisma";
import { currentUser } from "@clerk/nextjs/server";
import React from "react";

const page = async () => {
  const user = await currentUser();
  const res = await prisma.form.aggregate({
    where: {
      ownerId: user?.id,
    },
    _sum: {
      submission: true,
    },
  });

  const noOfSubmissions = res._sum.submission || 0;
  return (
    <div>
      <Analytics noOfSubmissions={noOfSubmissions} user={user} />
    </div>
  );
};

export default page;
