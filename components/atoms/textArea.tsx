import React from 'react';

interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

export default function TextArea({ 
  className = '',
  ...props 
}: TextAreaProps) {
  return (
    <textarea
      className={`w-full resize-none rounded border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-blue-500 focus:outline-none dark:border-zinc-600 dark:bg-zinc-800 dark:text-white ${className}`}
      {...props}
    />
  );
}