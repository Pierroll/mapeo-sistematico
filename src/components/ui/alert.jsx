import React from 'react';

export const Alert = ({ children, className = '' }) => (
  <div className={`bg-blue-50 border-l-4 border-blue-400 p-4 ${className}`}>
    {children}
  </div>
);

export const AlertTitle = ({ children, className = '' }) => (
  <h5 className={`font-bold mb-1 ${className}`}>
    {children}
  </h5>
);

export const AlertDescription = ({ children, className = '' }) => (
  <div className={`text-sm ${className}`}>
    {children}
  </div>
);