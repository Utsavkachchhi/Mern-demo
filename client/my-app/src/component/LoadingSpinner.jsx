import React from 'react';

const LoadingSpinner = ({ 
  size = 'medium', 
  color = '#764ba2', 
  text = 'Loading...',
  fullScreen = false 
}) => {
  const sizeClasses = {
    small: 'spinner-small',
    medium: 'spinner-medium', 
    large: 'spinner-large'
  };

  return (
    <div className={`loading-container ${fullScreen ? 'loading-fullscreen' : ''}`}>
      <div className="loading-content">
        <div 
          className={`loading-spinner ${sizeClasses[size]}`}
          style={{ borderTopColor: color }}
        ></div>
        {text && <p className="loading-text">{text}</p>}
      </div>
    </div>
  );
};

export default LoadingSpinner;
