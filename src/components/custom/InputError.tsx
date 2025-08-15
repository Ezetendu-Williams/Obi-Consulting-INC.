import React from "react";

export default function InputError({ message }: { message: string | undefined }) {
  return <p className="text-[10px] text-red-500">{message}</p>;
}
