import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export function Card({ children, className = '', hover = false }: CardProps) {
  return (
    <div
      className={`rounded-2xl border border-slate-100 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 ${
        hover ? 'transition-all duration-200 hover:shadow-md hover:border-emerald-200 dark:hover:border-emerald-800' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
}
