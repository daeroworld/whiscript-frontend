import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'icon';
  children: React.ReactNode;
}

export default function Button({ 
  variant = 'primary', 
  children, 
  className = '',
  ...props 
}: ButtonProps) {
  const baseStyles = 'rounded-lg font-medium transition-colors focus:outline-none';
  
  const variants = {
    primary: 'bg-blue-600 text-white px-4 py-2 text-sm hover:bg-blue-700',
    secondary: 'border border-zinc-300 bg-white px-4 py-2 text-sm text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700',
    danger: 'text-red-600 p-1 rounded hover:bg-red-100 dark:hover:bg-red-950',
    icon: 'text-blue-600 p-1 rounded hover:bg-blue-100 dark:hover:bg-blue-950',
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}