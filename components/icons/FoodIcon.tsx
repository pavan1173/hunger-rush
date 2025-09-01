import React from 'react';

export const Logo: React.FC<{ className?: string }> = ({ className = "h-10" }) => (
    <div className={`flex items-center gap-2 font-black text-2xl ${className}`}>
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-teal-500">
            <path d="M13.5 2.06262C13.5 2.06262 13.5 6.06262 15.5 8.06262C17.5 10.0626 20.5 10.0626 20.5 10.0626" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M10.5 14.0626C10.5 14.0626 10.5 18.0626 8.5 20.0626C6.5 22.0626 3.5 22.0626 3.5 22.0626" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M12 22.0626V3.06262C12 3.06262 10.5 2.06262 8.5 2.06262C6.5 2.06262 4.5 3.56262 4.5 5.56262C4.5 7.56262 6 9.06262 8.5 9.06262C11 9.06262 12 11.0626 12 11.0626" stroke="url(#paint0_linear_105_198)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <defs>
                <linearGradient id="paint0_linear_105_198" x1="8.25" y1="2.06262" x2="8.25" y2="22.0626" gradientUnits="userSpaceOnUse">
                <stop stopColor="#f59e0b"/>
                <stop offset="1" stopColor="#ef4444"/>
                </linearGradient>
            </defs>
        </svg>
        <span className="bg-gradient-to-r from-teal-500 to-cyan-500 bg-clip-text text-transparent">
            Hunger Rush
        </span>
    </div>
);