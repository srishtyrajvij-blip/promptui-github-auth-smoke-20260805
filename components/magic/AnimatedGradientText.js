'use client';
import React from 'react';
import { cn } from '../../lib/utils';
export default function AnimatedGradientText({ children, className = '', from = '#38bdf8', via = '#a78bfa', to = '#f472b6', }) {
    return (<span data-promptui-id="promptui-components-magic-animatedgradienttext-span-1" className={cn('promptui-gradient-fx inline-block bg-clip-text text-transparent', className)} style={{
            backgroundImage: `linear-gradient(90deg, ${from}, ${via}, ${to}, ${from})`,
            backgroundSize: '200% auto',
        }}>
      {children}
    </span>);
}
