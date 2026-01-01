
import React, { useState } from 'react';
import { DataProvider } from './context/DataContext';
import CryptoView from './views/CryptoView';

const App: React.FC = () => {
    return (
        <DataProvider>
            <div className="min-h-screen bg-[#0f172a] text-slate-200 selection:bg-cyan-500/30">
                {/* Header / Sidebar Placeholder */}
                <header className="fixed top-0 left-0 right-0 z-40 h-16 bg-[#0f172a]/80 backdrop-blur-md border-b border-slate-800 flex items-center px-6">
                    <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-gradient-to-tr from-cyan-500 to-indigo-600 rounded-lg flex items-center justify-center">
                            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                        </div>
                        <h1 className="text-xl font-black tracking-tighter uppercase text-white">Nexus Hub</h1>
                    </div>
                </header>

                <main className="pt-24 pb-12 px-4 md:px-8 max-w-7xl mx-auto">
                    <CryptoView />
                </main>
            </div>
        </DataProvider>
    );
};

export default App;
