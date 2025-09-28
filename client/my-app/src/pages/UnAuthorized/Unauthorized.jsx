import {useNavigate } from "react-router-dom";

const Unauthorized = () => {

  const navigate = useNavigate();
  
    const handleGoBack = () => {
    window.history.back();
  };

  const handleGoHome = () => {    
   navigate("/", { replace: true }); 
  };

  return (
    <div className="unauthorized-container">
      <div className="unauthorized-content">
        <div className="error-icon">
          <svg
            width="120"
            height="120"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="12" cy="12" r="10" stroke="#dc3545" strokeWidth="2"/>
            <path d="m15 9-6 6" stroke="#dc3545" strokeWidth="2" strokeLinecap="round"/>
            <path d="m9 9 6 6" stroke="#dc3545" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </div>
        
        <h1 className="error-title">Access Denied</h1>
        <p className="error-message">
          You don't have permission to access this page. Please contact your administrator if you believe this is an error.
        </p>
        
        <div className="error-actions">
          <button onClick={handleGoBack} className="btn btn-secondary">
            Go Back
          </button>
          <button onClick={handleGoHome} className="btn btn-primary">
            Go to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
};

export default Unauthorized;