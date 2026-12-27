import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  header?: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
}

const Card: React.FC<CardProps> = ({
  className,
  header,
  footer,
  children,
  ...props
}) => {
  return (
    <div
      className={[
        'rounded-md border bg-card p-6 shadow-sm',
        className,
      ].join(' ') }
      {...props}
    >
      {header && <div className="mb-4 flex items-start">{header}</div>}
      {children}
      {footer && <div className="mt-4 flex items-end justify-end">{footer}</div>}
    </div>
  );
};

export { Card };
export type { CardProps };
