"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */


import React, { useState } from "react";
import GenerateFormInput from "./GenerateFormInput";
import { Button } from "./ui/button";

type suggestionText = {
  label: string;
  text: string;
};

export type subscription = {
  id: number;
  createdAt: Date;
  transactionId: string;
  userId: string;
  subscribed: boolean;
};

const suggestionBtnText: suggestionText[] = [
  {
    label: "Job Application",
    text: "Develop a basic job application form that serves as a one-page solution form collecting essential information about the candidate.",
  },
  {
    label: "Registration form",
    text: "Create a course registration form suitable for any school or institution.",
  },
  {
    label: "Feedback form",
    text: "Create a client feedback form to collect valuable insights from any clients.",
  },
];

const HeroSection = ({
  forms,
  subscription,
}: {
  forms: any;
  subscription: subscription | null;
}) => {
  const [text, setText] = useState("");
  return (
    <section>
      <div className="relative">
        {/* GLOW */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 opacity-50 blur-2xl -z-10"></div>
        <div className="container mx-auto text-center relative">
          <h1 className="text-4xl font-bold">
            Build AI driven form effortlessly
          </h1>
          <p className="mt-4 text-lg">
            Leverage the power of AI to create AI forms gracefully.
          </p>
        </div>
      </div>
      {/* input field */}
      <GenerateFormInput
        text={text}
        forms={forms}
        subscription={subscription}
      />
      <div className="grid grid-cols-4  gap-3">
        {suggestionBtnText.map((item: suggestionText, index: number) => {
          return (
            <Button
              variant={"outline"}
              className="rounded-full h-10"
              key={index}
              onClick={() => setText(item.text)}
            >
              {item.label}
            </Button>
          );
        })}
      </div>
    </section>
  );
};

export default HeroSection;
