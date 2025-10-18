"use client";

import { Form } from "@/types/types";
import React from "react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "./ui/button";
import { deleteForm } from "@/actions/deleteForm";
import toast from "react-hot-toast";
import Link from "next/link";
import { Edit2 } from "lucide-react";
import { useRouter } from "next/navigation";

type Props = {
  form: Form;
};

const FormList: React.FC<Props> = ({ form }) => {
  console.log(form);
  const router = useRouter();
  const deleteFormHandler = async () => {
    const data = await deleteForm(form.id);
    if (data.success) {
      toast.success("form deleted successfully");
    } else {
      toast.error(data.message);
    }
  };
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold">
          {form.content.title}
        </CardTitle>
        {/* <CardDescription>Card Description</CardDescription> */}
      </CardHeader>
      <Link href={`/dashboard/forms/${form.id}/submissions`}>
        <CardContent className="font-semibold text-lg text-blue-500">
          Submission - {form.submission}
        </CardContent>
      </Link>
      <CardFooter className="flex items-center justify-between">
        <Button
          onClick={() => deleteFormHandler()}
          variant={"destructive"}
          className="font-semibold"
        >
          Delete
        </Button>
        <Button
          variant="outline"
          onClick={() => router.push(`/dashboard/forms/edit/${form.id}`)}
        >
          <Edit2 /> Edit
        </Button>
      </CardFooter>
    </Card>
  );
};

export default FormList;
