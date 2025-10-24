import React from 'react';

interface LoginPageProps {
    onLoginSuccess: () => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLoginSuccess }) => {

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        // Simulate successful login
        onLoginSuccess();
    };

    return (
        <section className="min-h-screen flex flex-col items-center justify-center bg-black p-4">
            <div className="text-4xl font-bold tracking-wider text-white mb-8">
                ZEEKR
            </div>
            <div className="w-full max-w-sm bg-zinc-900 border border-zinc-800 rounded-xl shadow-2xl shadow-sky-500/10 p-8">
                <h2 className="text-2xl font-bold text-white text-center mb-6">Login to Continue</h2>
                <form onSubmit={handleLogin} className="flex flex-col gap-4">
                    <input 
                        type="email" 
                        placeholder="Email Address" 
                        defaultValue="abiraj@zeekr.com"
                        className="bg-zinc-800 border border-zinc-700 rounded-md px-4 py-3 focus:ring-2 focus:ring-sky-500 focus:outline-none transition-shadow" 
                        required 
                    />
                    <input 
                        type="password" 
                        placeholder="Password" 
                        defaultValue="password"
                        className="bg-zinc-800 border border-zinc-700 rounded-md px-4 py-3 focus:ring-2 focus:ring-sky-500 focus:outline-none transition-shadow" 
                        required 
                    />
                    <div className="flex items-center justify-between text-sm text-gray-400">
                        <label className="flex items-center gap-2 cursor-pointer">
                            <input type="checkbox" className="form-checkbox bg-zinc-800 border-zinc-600 text-sky-500 focus:ring-sky-500" />
                            Remember me
                        </label>
                        <a href="#" className="hover:text-sky-400 transition-colors">Forgot Password?</a>
                    </div>
                    <button type="submit" className="bg-sky-500 text-white font-bold py-3 mt-4 rounded-lg text-lg hover:bg-sky-400 transition-all duration-300 shadow-lg hover:shadow-sky-500/50">
                        Login
                    </button>
                </form>
            </div>
        </section>
    );
};

export default LoginPage;
