import React, { ReactNode } from 'react';
interface SectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
}
export function Section({ children, className = '', id }: SectionProps) {
  return <section id={id} className={`relative w-full px-4 md:px-8 lg:px-12 py-16 md:py-32 lg:py-48 overflow-hidden ${className}`}>
      <div className="max-w-[1800px] mx-auto relative z-10">{children}</div>
    </section>;
}