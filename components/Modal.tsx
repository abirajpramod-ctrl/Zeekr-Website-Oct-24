import React from 'react';
import { CloseIcon, EmailIcon, WhatsAppIcon } from './IconComponents';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm"
      onClick={onClose}
      aria-modal="true"
      role="dialog"
    >
      <div
        className="relative bg-zinc-900 border border-zinc-700 rounded-xl shadow-2xl shadow-sky-500/10 p-8 w-full max-w-md m-4 text-white animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors" aria-label="Close modal">
          <CloseIcon />
        </button>
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">Create Your Zeekr Account</h2>
          <p className="text-gray-400 mb-6">Already have an account? <a href="#" className="text-sky-400 hover:underline">Log in.</a></p>
        </div>
        <form className="flex flex-col gap-4">
          <input type="email" placeholder="Email Address" className="bg-zinc-800 border border-zinc-700 rounded-md px-4 py-3 focus:ring-2 focus:ring-sky-500 focus:outline-none transition-shadow" />
          <input type="password" placeholder="Password" className="bg-zinc-800 border border-zinc-700 rounded-md px-4 py-3 focus:ring-2 focus:ring-sky-500 focus:outline-none transition-shadow" />
          <input type="tel" placeholder="Mobile Number" className="bg-zinc-800 border border-zinc-700 rounded-md px-4 py-3 focus:ring-2 focus:ring-sky-500 focus:outline-none transition-shadow" />
          <div className="flex items-center justify-center gap-6 text-gray-400 my-2">
              <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="form-checkbox bg-zinc-800 border-zinc-600 text-sky-500 focus:ring-sky-500" defaultChecked/>
                  <EmailIcon />
                  Email
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="form-checkbox bg-zinc-800 border-zinc-600 text-sky-500 focus:ring-sky-500" defaultChecked/>
                  <WhatsAppIcon />
                  WhatsApp
              </label>
          </div>
          <button type="submit" className="bg-sky-500 text-white font-bold py-3 px-8 rounded-lg text-lg hover:bg-sky-400 transition-all duration-300 shadow-lg hover:shadow-sky-500/50 transform hover:scale-105">
            Create Account
          </button>
        </form>
      </div>
      <style>{`
        @keyframes fade-in {
            from { opacity: 0; transform: scale(0.95); }
            to { opacity: 1; transform: scale(1); }
        }
        .animate-fade-in {
            animation: fade-in 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default Modal;
