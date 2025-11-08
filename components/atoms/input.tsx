import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  variant?: 'text' | 'time';
}

export default function Input({ 
  variant = 'text', 
  className = '',
  ...props 
}: InputProps) {
  const baseStyles = 'rounded border border-zinc-300 bg-white focus:outline-none dark:border-zinc-600 dark:bg-zinc-800 dark:text-white';
  
  const variants = {
    text: 'px-3 py-2 text-sm',
    time: 'w-24 px-2 py-1 text-xs',
  };

  return (
    <input 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    />
  );
}