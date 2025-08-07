import React from 'react';

const Button = ({ children, onClick, className = '', variant = 'primary', ...props }) => {
  const baseClasses = 'px-4 py-2 rounded-md font-semibold transition-all duration-200 flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 hover:shadow-lg hover:scale-105';
  const variants = {
    primary: 'bg-indigo-500 text-white hover:bg-indigo-600 shadow-md',
    secondary: 'bg-gray-600 text-white hover:bg-gray-700 shadow-md',
    danger: 'bg-red-600 text-white hover:bg-red-700 shadow-md',
    success: 'bg-green-600 text-white hover:bg-green-700 shadow-md',
    warning: 'bg-yellow-600 text-white hover:bg-yellow-700 shadow-md'
  };
  
  return (
    <button 
      onClick={onClick} 
      className={`${baseClasses} ${variants[variant]} ${className}`} 
      {...props}
    >
      {children}
    </button>
  );
};

export default Button; 