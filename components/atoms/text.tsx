import React from 'react';

interface TextProps {
  variant?: 'h1' | 'h2' | 'body' | 'small' | 'caption';
  children: React.ReactNode;
  className?: string;
}

export default function Text({ 
  variant = 'body', 
  children, 
  className = '' 
}: TextProps) {
  const variants = {
    h1: 'text-xl font-bold text-gray-900',
    h2: 'text-4xl font-bold text-zinc-900 dark:text-white',
    body: 'txt-8xl mt-2 text-zinc-600 dark:text-zinc-400',
    small: 'text-sm text-zinc-600 dark:text-zinc-400',
    caption: 'text-xs text-zinc-500',
  };

  const Tag = variant === 'h1' || variant === 'h2' ? (variant as 'h1' | 'h2') : 'p';

  return (
    <Tag className={`${variants[variant]} ${className}`}>
      {children}
    </Tag>
  );
}