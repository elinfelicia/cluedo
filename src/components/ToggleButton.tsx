import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface ToggleButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'aria-pressed'> {
  pressed: boolean;
  children: ReactNode;
}

/** Toggle button with statically valid aria-pressed for a11y linters. */
export function ToggleButton({ pressed, children, ...props }: ToggleButtonProps) {
  if (pressed) {
    return (
      <button type="button" aria-pressed="true" {...props}>
        {children}
      </button>
    );
  }

  return (
    <button type="button" aria-pressed="false" {...props}>
      {children}
    </button>
  );
}
