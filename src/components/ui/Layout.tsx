import { cn } from '@/utils/cn';
import React from 'react';

interface FlexProps extends React.HTMLAttributes<HTMLDivElement> {
    direction?: 'row' | 'row-reverse' | 'column' | 'column-reverse';
    directionSm?: 'row' | 'row-reverse' | 'column' | 'column-reverse';
    align?: 'flex-start' | 'center' | 'flex-end' | 'baseline' | 'stretch';
    justify?: 'flex-start' | 'center' | 'flex-end' | 'space-between' | 'space-around' | 'space-evenly';
    gap?: number | string;      // Desktop/large screens
    gapSm?: number | string;    // Mobile/small screens
}

export const Flex: React.FC<FlexProps> = ({
    direction = 'row',
    directionSm,
    align = 'stretch',
    justify = 'flex-start',
    gap = 1,        // Desktop default
    gapSm,          // Mobile (optional)
    className,
    style,
    children,
    ...props
}) => {
    const parseGap = (gapValue: number | string) => {
        return typeof gapValue === 'number' ? `${gapValue}rem` : gapValue;
    };

    const flexStyle: React.CSSProperties = {
        '--flex-direction': directionSm || direction,
        '--flex-direction-sm': direction,
        '--flex-align': align,
        '--flex-justify': justify,
        '--flex-gap': parseGap(gapSm || gap),      // Mobile uses gapSm or falls back to gap
        '--flex-gap-sm': parseGap(gap),             // Desktop uses gap
        ...style,
    } as React.CSSProperties;

    return (
        <div
            className={cn('flex-layout flex-wrap lg:flex-nowrap', className)}
            style={flexStyle}
            {...props}
        >
            {children}
        </div>
    );
};

interface GridProps extends React.HTMLAttributes<HTMLDivElement> {
    cols?: number;
    colsSm?: number;
    gap?: number | string;      // Desktop/large screens
    gapSm?: number | string;    // Mobile/small screens
}

export const Grid: React.FC<GridProps> = ({
    cols = 1,
    colsSm,
    gap = 1,        // Desktop default
    gapSm,          // Mobile (optional)
    className,
    style,
    children,
    ...props
}) => {
    const parseGap = (gapValue: number | string) => {
        return typeof gapValue === 'number' ? `${gapValue}rem` : gapValue;
    };

    const gridStyle: React.CSSProperties = {
        '--grid-cols': cols,
        '--grid-cols-sm': colsSm ?? cols,
        '--grid-gap': parseGap(gap),
        '--grid-gap-sm': parseGap(gapSm ?? gap),
        ...style,
    } as React.CSSProperties;


    return (
        <div
            className={cn('grid-layout', className)}
            style={gridStyle}
            {...props}
        >
            {children}
        </div>
    );
};

export const Container: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({ className, children, ...props }) => {
    return (
        <div className={cn('max-w-7xl mx-auto px-4 sm:px-6 lg:px-8', className)} {...props}>
            {children}
        </div>
    );
};

