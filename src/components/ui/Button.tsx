
import { cn } from '@/utils/cn';
import { CombinedProps } from '@/utils/types';
import React from 'react';

interface ButtonProps {
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
    size?: 'sm' | 'md' | 'lg';
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
    onClick?: (event: React.MouseEvent<HTMLElement>) => void;
}

export const Button = <E extends React.ElementType = 'button'>({
    as,
    variant = 'primary',
    size = 'md',
    leftIcon,
    rightIcon,
    className,
    children,
    onClick,
    ...props
}: CombinedProps<E, ButtonProps>) => {
    const Component = as || 'button';

    const variants = {
        primary: 'bg-accent  hover:bg-accent-hover ',
        secondary: 'bg-bg-surface  border border-ui-border hover:bg-ui-border',
        outline: 'bg-transparent border border-text-muted  hover:bg-white/5',
        ghost: 'bg-transparent hover:bg-white/5',
    };

    const sizes = {
        sm: 'px-3 py-1.5 text-xs ',
        md: 'px-4 py-2 text-sm ',
        lg: 'px-6 py-3 text-textBase ',
    };

    return (
        <Component
            onClick={onClick}
            className={cn(
                'inline-flex items-center justify-center font-medium transition-all duration-200 ease-in-out cursor-pointer',
                variants[variant],
                sizes[size],
                className
            )}
            {...props}
        >
            {leftIcon && <span className="mr-2 inline-flex items-center">{leftIcon}</span>}
            {children}
            {rightIcon && <span className="ml-2 inline-flex items-center">{rightIcon}</span>}
        </Component>
    );
};
