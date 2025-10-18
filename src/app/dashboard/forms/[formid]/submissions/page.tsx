/* eslint-disable @typescript-eslint/no-explicit-any */

import SubmissionDetails from "@/components/SubmissionDetails";
import prisma from "@/lib/prisma";
import React from "react";

const Submissions = async ({
  params,
}: {
  params: Promise<{ formid: string }>;
}) => {
  const formId = (await params).formid;
  console.log(formId);

  const submissions = await prisma.submissions.findMany({
    where: {
      formId: Number(formId),
    },
    include: {
      form: true,
    },
  });

  if (!submissions || submissions.length === 0) {
    return <h1>No form submissions found for form Id {formId}</h1>;
  }
  return (
    <div>
      {submissions.map((submission: any, index: number) => {
        return (
          <SubmissionDetails
            key={index}
            index={index}
            submission={submission}
          />
        );
      })}
    </div>
  );
};

export default Submissions;
