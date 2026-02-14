import { cn } from '@/utils/cn';
import { CombinedProps } from '@/utils/types';
import React from 'react';

interface CardProps {
    variant?: 'elevated' | 'outlined' | 'filled';
    padding?: 'none' | 'sm' | 'md' | 'lg';
}

export const Card = <E extends React.ElementType = 'div'>({
    as,
    variant = 'elevated',
    padding = 'md',
    className,
    children,
    ...props
}: CombinedProps<E, CardProps>) => {
    const Component = as || 'div';

    const variants = {
        elevated: 'bg-bg-main shadow-md',
        outlined: 'bg-transparent border border-ui-border',
        filled: 'bg-bg-main/50 ',
    };

    const paddings = {
        none: 'p-0',
        sm: 'p-3',
        md: 'p-6',
        lg: 'p-10',
    };

    return (
        <Component
            className={cn(
                'rounded-xl transition-all duration-200 overflow-hidden',
                variants[variant],
                paddings[padding],
                className
            )}
            {...props}
        >
            {children}
        </Component>
    );
};