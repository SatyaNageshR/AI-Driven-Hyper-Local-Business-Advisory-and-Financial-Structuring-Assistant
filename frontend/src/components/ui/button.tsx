import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  asChild?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  className,
  variant = 'primary',
  size = 'md',
  asChild = false,
  ...props
}) => {
  const baseClasses = 'inline-flex items-center justify-rounded rounded-md text-sm font-medium transition-colors focus-outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none';
  
  const variantClasses = {
    primary: 'bg-primary text-primary-foreground hover:bg-primary/90',
    secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
    outline: 'border border-input bg-background hover:bg-accent',
    ghost: 'hover:bg-accent',
  };
  
  const sizeClasses = {
    sm: 'h-8 rounded-md px-3 text-xs',
    md: 'h-10 rounded-md px-4 text-base',
    lg: 'h-12 rounded-md px-8 text-lg',
  };
  
  return asChild ? (
    <button className={className} {...props} />
  ) : (
    <button
      className={[
        baseClasses,
        variantClasses[variant as keyof typeof variantClasses],
        sizeClasses[size as keyof typeof sizeClasses],
        className,
      ].join(' ') }
      {...props}
    />
  );
};

export { Button };
export type { ButtonProps };
