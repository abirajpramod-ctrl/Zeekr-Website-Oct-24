import React from 'react';

interface ToastProps {
  message: string;
  isVisible: boolean;
}

const Toast: React.FC<ToastProps> = ({ message, isVisible }) => {
  return (
    <div
      className={`fixed top-5 right-5 z-[200] transition-all duration-300 ease-in-out ${
        isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
      }`}
      role="alert"
      aria-live="assertive"
    >
      {isVisible && (
        <div className="bg-green-600/80 backdrop-blur-md text-white font-bold py-3 px-6 rounded-lg shadow-2xl border border-green-500">
          {message}
        </div>
      )}
    </div>
  );
};

export default Toast;
