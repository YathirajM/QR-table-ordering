'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

const buttonVariants = ({ variant = 'default', size = 'default' }: { variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link'; size?: 'default' | 'sm' | 'lg' | 'icon' }) => {
  const baseClasses = 'inline-flex items-center justify-center rounded-full text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50';

  const variantClasses = {
    default: 'bg-gold-500 text-white hover:bg-gold-600 shadow-sm',
    destructive: 'bg-red-500 text-white hover:bg-red-600',
    outline: 'border border-gold-200 bg-white/80 text-terracotta-800 hover:bg-gold-50',
    secondary: 'bg-terracotta-100 text-terracotta-800 hover:bg-terracotta-200',
    ghost: 'hover:bg-gold-50 hover:text-terracotta-900',
    link: 'text-gold-600 underline-offset-4 hover:underline',
  };

  const sizeClasses = {
    default: 'h-10 px-4 py-2',
    sm: 'h-9 rounded-full px-3',
    lg: 'h-12 rounded-full px-6',
    icon: 'h-10 w-10',
  };

  return cn(baseClasses, variantClasses[variant], sizeClasses[size]);
};

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
  size?: 'default' | 'sm' | 'lg' | 'icon';
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'default', size = 'default', ...props }, ref) => {
    return (
      <button
        className={buttonVariants({ variant, size }) + ' ' + className}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';

export { Button, buttonVariants };
