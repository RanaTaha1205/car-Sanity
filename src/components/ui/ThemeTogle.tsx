"use client"
import React, { useEffect, useState } from 'react';
import { Button } from './Button';
import { Sun, Moon } from 'lucide-react';

export const ThemeToggle: React.FC = () => {
    const [isLight, setIsLight] = useState(false); // default = dark

    useEffect(() => {
        const root = document.documentElement;

        if (isLight) {
            root.classList.add('light');
        } else {
            root.classList.remove('light');
        }
    }, [isLight]);

    return (
        <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsLight(!isLight)}
            aria-label="Toggle Theme"
            leftIcon={isLight ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
        >
            {isLight ? 'Dark Mode' : 'Light Mode'}
        </Button>
    );
};
