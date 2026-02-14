import { cn } from '@/utils/cn';
import { CombinedProps } from '@/utils/types';
import React from 'react';

interface TextProps {
    variant?: 'h1' | 'h2' | 'h3' | 'h4' | 'xl' | 'lg' | 'base' | 'sm';
    weight?: 'light' | 'normal' | 'medium' | 'semibold' | 'bold';
    dimmed?: boolean;
}

export const Text = <E extends React.ElementType = 'p'>({
    as,
    variant = 'base',
    weight,
    dimmed = false,
    className,
    children,
    ...props
}: CombinedProps<E, TextProps>) => {
    const defaultTag = {
        h1: 'h1',
        h2: 'h2',
        h3: 'h3',
        h4: 'h4',
        xl: 'p',
        lg: 'p',
        base: 'p',
        sm: 'p',
    }[variant];

    const Component = as || defaultTag;

    const variantStyles = {
        h1: 'text-h1 font-bold  headFont',
        h2: 'text-h2 font-bold  headFont',
        h3: 'text-h3 font-bold  headFont',
        h4: 'text-h4 font-semibold  headFont',
        xl: 'text-xl ',
        lg: 'text-lg ',
        base: 'text-base ',
        sm: 'text-sm ',
    };

    const weights = {
        light: 'font-light',
        normal: 'font-normal',
        medium: 'font-medium',
        semibold: 'font-semibold',
        bold: 'font-bold',
    };

    return (
        <Component
            className={cn(
                variantStyles[variant],
                weight && weights[weight],
                dimmed ? 'text-text-muted' : 'text-text-main',
                className
            )}
            {...props}
        >
            {children}
        </Component>
    );
};