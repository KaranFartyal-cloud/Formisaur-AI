import React from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { LinkIcon } from "lucide-react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import toast from "react-hot-toast";

type props = {
  formId: number;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

const FormPublishDialog: React.FC<props> = ({ formId, open, onOpenChange }) => {
  const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

  const copyClipBoard = () => {
    const link = `${BASE_URL}/forms/${formId}`;
    navigator.clipboard.writeText(link);
    toast.success("copied to clipboard");
  };
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Your form has been successfully published</DialogTitle>
          <DialogDescription>
            You can now share your form to the world
          </DialogDescription>
        </DialogHeader>
        <div>
          Your form is now live and can be accessed at the following URL:
          <br></br>
          <div className="flex justify-between items-center mt-4 gap-2">
            <LinkIcon />
            <Input
              placeholder="link"
              className="full outline-none bg-gray-100"
              value={`${BASE_URL}/forms/${formId}`}
              disabled
            />
            <Button onClick={copyClipBoard}>Copy</Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default FormPublishDialog;
