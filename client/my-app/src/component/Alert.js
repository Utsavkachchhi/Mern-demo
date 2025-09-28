import { toast } from 'react-toastify';

// Common Alert component using react-toastify
export const Alert = {
  // Success Alert
  success: (message, options = {}) => {
    return toast.success(message, {
      position: "top-right",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      ...options
    });
  },

  // Error Alert
  error: (message, options = {}) => {
    return toast.error(message, {
      position: "top-right",
      autoClose: 4000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      ...options
    });
  },

  // Warning Alert
  warning: (message, options = {}) => {
    return toast.warn(message, {
      position: "top-right",
      autoClose: 3500,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      ...options
    });
  },

  // Info Alert
  info: (message, options = {}) => {
    return toast.info(message, {
      position: "top-right",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      ...options
    });
  },

  // Loading Alert (using promise-based toast)
  loading: (message = "Loading...", promiseFunction = null, options = {}) => {
    if (promiseFunction) {
      return toast.promise(
        promiseFunction,
        {
          pending: message,
          success: options.successMessage || 'Operation completed!',
          error: options.errorMessage || 'Something went wrong!'
        },
        {
          position: "top-right",
          ...options
        }
      );
    } else {
      return toast.loading(message, {
        position: "top-right",
        ...options
      });
    }
  },

  // Dismiss all toasts
  dismiss: (toastId = null) => {
    if (toastId) {
      toast.dismiss(toastId);
    } else {
      toast.dismiss();
    }
  },

  // Custom toast with JSX content
  custom: (content, type = 'default', options = {}) => {
    return toast(content, {
      type,
      position: "top-right",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      ...options
    });
  }
};

// Utility functions for quick access
export const showSuccess = (message, options = {}) => Alert.success(message, options);
export const showError = (message, options = {}) => Alert.error(message, options);
export const showWarning = (message, options = {}) => Alert.warning(message, options);
export const showInfo = (message, options = {}) => Alert.info(message, options);
export const showLoading = (message, promiseFunction = null, options = {}) => Alert.loading(message, promiseFunction, options);
export const dismissAlert = (toastId = null) => Alert.dismiss(toastId);

// Quick notification functions
export const notify = {
  success: (message) => showSuccess(message),
  error: (message) => showError(message),
  warning: (message) => showWarning(message),
  info: (message) => showInfo(message)
};

export default Alert;
