/* eslint-disable @typescript-eslint/no-explicit-any */

import { getForms } from "@/actions/getForms";
import FormList from "@/components/FormList";

const Forms = async () => {
  const forms: any = await getForms();

  console.log(forms[0]?.content?.fields);

  return (
    <div>
      <h1 className="text-center text-4xl my-3 mb-5 font-bold">My forms</h1>
      <div className="grid grid-cols-3 gap-3">
        {forms.data?.map((form: any, index: number) => {
          return <FormList key={index} form={form} />;
        })}
      </div>
    </div>
  );
};

export default Forms;
