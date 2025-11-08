import React from 'react';
import Text from "../../atoms/text";
interface EmptyProps {
  message: string;
}

export default function Empty({ message }: EmptyProps) {
  return (
    <div className="py-12 text-center text-zinc-500">
      <Text>{message}</Text>
    </div>
  );
}