// pages/Login.js
import { FormProvider, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { loginSchema } from '../../utils/validationSchema';
import InputField from '../../component/InputField';
import { loginUser } from '../../api/services';
import { showError, showSuccess } from '../../component/Alert';
import { Link } from 'react-router-dom';
import AuthUtils from '../../utils/authUtils';

const Login = () => {

    const methods = useForm({
    resolver: yupResolver(loginSchema),
    mode: "onTouched",
  });

  const { handleSubmit, formState: { isSubmitting }, reset } = methods;

  const onSubmit = async (data) => {
    try {
      const response = await loginUser(data);     
      
       if (window.history && window.history.replaceState) {
        const path = window.location.pathname;
        window.history.replaceState(null, "", path);
      }

      showSuccess(response?.message || 'Login successful');
        // Store token and user role
      if (response?.data?.token) {
        AuthUtils.setToken(response?.data?.token);
      }
        // Store user role if provided separately
        if (response?.data?.role) {
          AuthUtils.setUserRole(response?.data.role);
        }

      reset();

      const role = AuthUtils.getUserRole();
      
      if (role === 'admin') {
        window.location.href = '/dashboard'; 
      } else if (role === 'user') {
        window.location.href = '/view-task'; 
      }
      // Redirect or something else
    } catch (error) {
      showError(error?.message || 'Login failed');
    }
  };

  return (
     <div className="page-wrapper">
    <div className="signup-container">
      <h2>Login</h2>
      <FormProvider {...methods}>
      <form onSubmit={handleSubmit(onSubmit)}>
        <InputField name="email" label="Email" type="email" />
        <InputField name="password" label="Password" type="password" />
        <button type="submit" className="submit-btn" disabled={isSubmitting}>
          {isSubmitting ? 'Logging in...' : 'Log In'}
        </button>
      </form>
      </FormProvider>

       <div className="form-footer" style={{ marginTop: '20px', textAlign: 'center' }}>
          <p style={{ color: '#666', fontSize: '0.9rem' }}>
            Don't have an account? 
            <Link to="/signup" style={{ color: '#764ba2', textDecoration: 'none', fontWeight: '600', marginLeft: '5px' }}>
              Sign up here
            </Link>
          </p>
        </div>

    </div>
    </div>
  );
};

export default Login;
