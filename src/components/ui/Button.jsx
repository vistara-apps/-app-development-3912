import React from 'react';

const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  ...props 
}) => {
  const baseClasses = 'inline-flex items-center justify-center font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variants = {
    primary: 'bg-primary text-white hover:bg-blue-600 shadow-sm hover:shadow-md',
    secondary: 'bg-warm-100 text-text-primary hover:bg-warm-200 border border-warm-300',
    accent: 'bg-accent text-white hover:bg-orange-500 shadow-sm hover:shadow-md',
    outline: 'border border-warm-300 text-text-primary hover:bg-warm-50',
    ghost: 'text-text-primary hover:bg-warm-100'
  };
  
  const sizes = {
    sm: 'px-3 py-1.5 text-sm rounded-md',
    md: 'px-4 py-2 text-base rounded-lg',
    lg: 'px-6 py-3 text-lg rounded-xl'
  };
  
  return (
    <button 
      className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;