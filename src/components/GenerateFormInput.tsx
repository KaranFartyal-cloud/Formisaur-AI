"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */

import React, { ChangeEvent, useActionState, useEffect, useState } from "react";
import { Input } from "./ui/input";
import { generateForm } from "@/actions/generateForm";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import SubmitButton from "./SubmitButton";
import { subscription } from "./HeroSection";

type InitialState = {
  message: string;
  success: boolean;
  data?: any;
};

const initialState: InitialState = {
  message: "",
  success: false,
};
type Props = {
  text?: string;
  forms: any;
  subscription: subscription | null;
};

const GenerateFormInput: React.FC<Props> = ({ text, forms, subscription }) => {
  const [description, setDescription] = useState<string | undefined>("");
  const [state, formAction] = useActionState(generateForm, initialState);
  const router = useRouter();

  const changeEventHandler = (e: ChangeEvent<HTMLInputElement>) => {
    setDescription(e.target.value);
  };
  useEffect(() => {
    setDescription(text);
  }, [text]);

  useEffect(() => {
    if (state?.success) {
      toast(state.message);
      router.push(`/dashboard/forms/edit/${state.data?.id}`);
    } else if (state?.message) {
      toast.error(state.message);
    }
  }, [router, state]);

  return (
    <form action={formAction} className="flex items-center gap-4 my-8">
      <Input
        id="description"
        name="description"
        value={description}
        onChange={changeEventHandler}
        type="text"
        placeholder="Write a prompt to generate form..."
        required
      />

      <SubmitButton forms={forms} subscription={subscription}/>
    </form>
  );
};

export default GenerateFormInput;
