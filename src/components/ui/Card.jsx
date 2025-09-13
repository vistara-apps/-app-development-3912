import React from 'react';

const Card = ({ 
  children, 
  variant = 'default', 
  className = '', 
  ...props 
}) => {
  const variants = {
    default: 'bg-surface border border-warm-200 shadow-card',
    elevated: 'bg-surface border border-warm-200 shadow-modal',
    featured: 'bg-gradient-to-br from-warm-50 to-surface border border-accent/20 shadow-card ring-1 ring-accent/10'
  };
  
  return (
    <div 
      className={`rounded-lg overflow-hidden ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;