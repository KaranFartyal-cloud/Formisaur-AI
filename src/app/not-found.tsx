import Image from "next/image";
import React from "react";

const NotFound = () => {
  return (
    <div className="h-screen w-screen flex justify-center items-center">
      <div className="flex flex-col items-center">
        <img
          alt="dog-image"
          width={200}
          height={200}
          src="https://png.pngtree.com/png-vector/20250111/ourmid/pngtree-golden-retriever-dog-pictures-png-image_15147078.png"
        />
        <h1 className="font-bold text-2xl">Page not found</h1>
      </div>
    </div>
  );
};

export default NotFound;
