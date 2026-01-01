import React, { ButtonHTMLAttributes } from 'react';
import styles from './button.module.css';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  isLoading?: boolean;
  variant?: 'primary' | 'secondary';
  /**
   * Accessible label for the button if children are not sufficient (e.g. icon only)
   */
  'aria-label'?: string;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ children, className, isLoading, variant = 'primary', disabled, ...props }, ref) => {
    // Manual class joining to avoid dependencies
    const rootClassName = [
      styles.button,
      styles[variant],
      className
    ].filter(Boolean).join(' ');

    return (
      <button
        ref={ref}
        className={rootClassName}
        disabled={disabled || isLoading}
        aria-busy={isLoading}
        {...props}
      >
        {isLoading && (
          <span
            className={styles.spinner}
            aria-hidden="true"
            role="presentation"
          />
        )}
        <span>
            {isLoading ? 'Loading...' : children}
        </span>
      </button>
    );
  }
);
Button.displayName = "Button";
