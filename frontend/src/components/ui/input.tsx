import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  variant?: 'default' | 'outlined' | 'underlined';
  type?: string;
}

const Input: React.FC<InputProps> = ({
  className,
  type = 'text',
  variant = 'default',
  ...props
}) => {
  const baseClasses = 'rounded-md border-input bg-background px-3 py-2 text-sm placeholder-muted-foreground file:border-0 file:bg-transparent file:text-sm file:placeholder-muted-focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none';
  const variantClasses = {
    default: '',
    outlined: 'border-0 pr-0.5',
    underlined: 'border-0 px-0 py-1 rounded-none bg-transparent outline-none outline-1 outline-offset-0 outline-border focus:outline-2 focus:border-primary',
  };
  
  return (
    <input
      type={type}
      className={[
        baseClasses,
        variantClasses[variant as keyof typeof variantClasses],
        className,
      ].join(' ') }
      {...props}
    />
  );
};

export { Input };
export type { InputProps };
