export type Fields = {
  name: string;
  type: string;
  label: string;
  options?: string[];
  required?: boolean;
  accept?: string[];
};

export type Form = {
  id: number;
  ownerId: string;
  createdAT: Date;
  published: boolean;
  content: {
    title: string;
    button?: { type: string; label: string } | string;
    fields: Fields[];
  };
  submission: number;
  sharedUrl: string;
};
