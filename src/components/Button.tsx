import React, { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react';
import Link from 'next/link';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline';
  href?: string;
  className?: string;
  children: React.ReactNode;
  ariaLabel?: AnchorHTMLAttributes<HTMLAnchorElement>['aria-label'];
}

export default function Button({
  variant = 'primary',
  href,
  className = '',
  children,
  ariaLabel,
  style,
  ...props
}: ButtonProps) {
  const baseClass = `btn btn-${variant} ${className}`;

  if (href) {
    if (href.startsWith('http')) {
      return (
        <a
          href={href}
          className={baseClass}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={ariaLabel}
          style={style}
        >
          {children}
        </a>
      );
    }
    if (href.startsWith('mailto:') || href.startsWith('tel:')) {
      return (
        <a href={href} className={baseClass} aria-label={ariaLabel} style={style}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={baseClass} aria-label={ariaLabel} style={style}>
        {children}
      </Link>
    );
  }

  return (
    <button className={baseClass} aria-label={ariaLabel} style={style} {...props}>
      {children}
    </button>
  );
}
