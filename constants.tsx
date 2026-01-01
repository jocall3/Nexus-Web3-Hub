
import React from 'react';

export const EthereumIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2.69769L11.9323 2.74316V15.185L18.4201 11.514L12 2.69769Z" fill="#C0C0C0"/>
        <path d="M12 2.69769L5.57993 11.514L12 15.185V2.69769Z" fill="white"/>
        <path d="M12 16.327L11.9406 16.3813V21.3023L12 21.4395L18.4201 12.656L12 16.327Z" fill="#C0C0C0"/>
        <path d="M12 21.4395V16.327L5.57993 12.656L12 21.4395Z" fill="white"/>
        <path d="M12 15.185L18.4201 11.514L12.0001 7.85093L12 15.185Z" fill="#E0E0E0"/>
        <path d="M5.57993 11.514L12 15.185V7.85093L5.57993 11.514Z" fill="#F0F0F0"/>
    </svg>
);

export const SwapIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
    </svg>
);

export const StakeIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
    </svg>
);

export const SecurityShieldIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.232A1.99 1.99 0 0018 3.5v-1a1.99 1.99 0 00-1.285-.826l-7-2.916a2 2 0 00-1.43 0l-7 2.916A2 2 0 002 2.5v1A1.99 1.99 0 002.382 4.768L12 13.916l9.618-9.148zM12 14.5l-5.618 5.332A1.99 1.99 0 006 20.5v1a1.99 1.99 0 001.285.826l7 2.916a2 2 0 001.43 0l7-2.916A2 2 0 0022 21.5v-1a1.99 1.99 0 00-.382-1.732L12 14.5z" />
    </svg>
);

export const GovernanceIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h2a2 2 0 002-2V7a2 2 0 00-2-2h-2V3a1 1 0 00-1-1H6a1 1 0 00-1 1v2H3a2 2 0 00-2 2v11a2 2 0 002 2h2v-2a1 1 0 001-1V9a1 1 0 011-1h10a1 1 0 011 1v9a1 1 0 001 1v2zm-4-10v5m-2-5h4m-2-2v9" />
    </svg>
);

export const BridgeIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
    </svg>
);

export const DappIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m14-6h2m-2 6h2M12 10.5V12m0-4.5V6m0 10.5V18m-4.5-4.5h-2m-4.5 0H5m11.5 0h2m-4.5 0h2m-4.5-4.5v2m0-2v-2m0 11.5v2m0-2v-2M12 12h.01" />
    </svg>
);

export const AIIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4.546 17H3.5a1 1 0 01-1-1V5.5a1 1 0 011-1h5.618c.532 0 .956.444.864.908l-.636 3.124A1 1 0 014.5 9h1.5c2.348 0 4.25 1.902 4.25 4.25s-1.902 4.25-4.25 4.25H4.5M12 20.25V21m4.232-4.232l.707.707M21 12h-1" />
    </svg>
);
