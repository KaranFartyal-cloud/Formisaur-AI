"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */


import React, { useState } from "react";
import { Label } from "@radix-ui/react-label";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { RadioGroup } from "@radix-ui/react-radio-group";
import { RadioGroupItem } from "./ui/radio-group";
import { Button } from "./ui/button";
import { publishForm } from "@/actions/publishForm";
import FormPublishDialog from "./FormPublishDialog";
import toast from "react-hot-toast";
import { submitForm } from "@/actions/submitForm";

type Props = {
  form: any;
  isEditMode: boolean;
};

const AiGeneratedForm: React.FC<Props> = ({ form, isEditMode }) => {
  const [successDialogOpen, setSuccessDialogOpen] = useState<boolean>(false);
  const [formData, setFormData] = useState<any>({});

  const handlePublish = async (e: React.FormEvent) => {
    e.preventDefault();

    if (isEditMode) {
      await publishForm(form.id);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log(formData);

    const data = await submitForm(form.id, formData);
    if(data.success){
      toast.success(data.message);
      setFormData({})
    }
    if(!data.success){
      toast.error(data.message);
    }
  };

  return (
    <div>
      <form onSubmit={isEditMode ? handlePublish : handleSubmit}>
        {form.content.fields.map((item: any, index: number) => (
          <div key={index} className="mb-4">
            <Label>{item.label}</Label>

            {["text", "email", "file", "tel", "date", "number"].includes(
              item.type
            ) ? (
              <Input
                type={item.type}
                name={item.name}
                required={!isEditMode && item.required}
                onChange={handleChange}
              />
            ) : item.type === "textarea" ? (
              <Textarea
                name={item.name}
                required={!isEditMode && item.required}
                value={formData[item.name] || ""}
                onChange={handleChange}
              />
            ) : item.type === "select" ? (
              <Select
                onValueChange={(value) =>
                  setFormData({ ...formData, [item.name]: value })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder={item.label} />
                </SelectTrigger>
                <SelectContent>
                  {item?.options?.map((option: string, index: number) => {
                    return (
                      <SelectItem key={index} value={option}>
                        {option}
                      </SelectItem>
                    );
                  })}
                </SelectContent>
              </Select>
            ) : item.type === "checkbox" ? (
              <RadioGroup
                value={formData[item.name] || ""}
                onValueChange={(value) =>
                  setFormData({ ...formData, [item.name]: value })
                }
              >
                {item?.options?.map((option: string, index: number) => {
                  return (
                    <div key={index} className="flex items-center gap-3">
                      <Label
                        key={index}
                        className="flex items-center space-x-2"
                      >
                        {option}
                      </Label>
                      <RadioGroupItem
                        value={option}
                        required={!isEditMode && item.required}
                      />
                    </div>
                  );
                })}
              </RadioGroup>
            ) : null}
          </div>
        ))}
        <Button
          type="submit"
          onClick={() => {
            if (isEditMode) setSuccessDialogOpen(true);
          }}
        >
          {isEditMode ? "publish" : "submit"}
        </Button>
      </form>
      <FormPublishDialog
        open={successDialogOpen}
        onOpenChange={setSuccessDialogOpen}
        formId={form.id}
      />
    </div>
  );
};

export default AiGeneratedForm;
