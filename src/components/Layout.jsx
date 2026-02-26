import React from 'react';
import Navbar from './Navbar';

const Layout = ({ children }) => {
    return (
        <div className="min-h-screen flex flex-col bg-background">
            <Navbar />
            <main className="flex-grow w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {children}
            </main>
            <footer className="bg-surface border-t border-slate-700 py-6 mt-auto">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-textMuted text-sm">
                    &copy; {new Date().getFullYear()} Knowledge Sharing Platform. All rights reserved.
                </div>
            </footer>
        </div>
    );
};

export default Layout;
