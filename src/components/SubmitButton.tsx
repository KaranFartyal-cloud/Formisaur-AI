"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */

import { Sparkles } from "lucide-react";
import { Button } from "./ui/button";
import { useFormStatus } from "react-dom";
import { subscription } from "./HeroSection";

const SubmitButton = ({
  forms,
  subscription,
}: {
  forms: any[];
  subscription: subscription | null;
}) => {
  const { pending } = useFormStatus();

  const isDisabled = pending || (forms?.length ?? 0) >= 3;

  return (
    <Button
      disabled={!subscription?.subscribed && isDisabled}
      className="h-12 bg-gradient-to-r from-blue-500 to-purple-600"
      type="submit"
    >
      <Sparkles className="mr-2" />
      {pending ? "Generating Form...." : "Generate Form"}
    </Button>
  );
};

export default SubmitButton;
