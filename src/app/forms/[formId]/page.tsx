/* eslint-disable @typescript-eslint/no-explicit-any */

import AiGeneratedForm from "@/components/AiGeneratedForm";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import prisma from "@/lib/prisma";
import { notFound } from "next/navigation";
import React from "react";

const SubmitForm = async ({
  params,
}: {
  params: Promise<{ formId: string }>;
}) => {
  const formId = (await params).formId;
  if (!formId) {
    return notFound();
  }

  const form: any = await prisma.form.findUnique({
    where: {
      id: Number(formId),
    },
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <h1 className="font-bold text-2xl text-center">
            {form?.content.title || "NA"}
          </h1>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <AiGeneratedForm form={form} isEditMode={false} />
      </CardContent>
    </Card>
  );
};

export default SubmitForm;
