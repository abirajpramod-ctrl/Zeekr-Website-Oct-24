import React from 'react';

interface FooterProps {
    onNavigate: (view: 'purchaseFlow' | 'preOwned') => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
    return (
        <footer className="bg-zinc-900/50 border-t border-zinc-800 py-12">
            <div className="container mx-auto px-6 text-center text-gray-400">
                <div className="text-3xl font-bold tracking-wider text-white mb-4">
                    ZEEKR
                </div>
                <div className="flex justify-center gap-6 mb-6">
                    <button onClick={() => onNavigate('purchaseFlow')} className="hover:text-white transition-colors">Home</button>
                    <button onClick={() => onNavigate('preOwned')} className="hover:text-white transition-colors">Pre-Owned</button>
                    <a href="#" className="hover:text-white transition-colors">Contact</a>
                    <a href="#" className="hover:text-white transition-colors">Careers</a>
                </div>
                <p className="text-lg font-semibold text-gray-300">"Driven by Innovation. Powered by You."</p>
                <p className="text-sm mt-4">&copy; {new Date().getFullYear()} Zeekr Automotive. All Rights Reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
