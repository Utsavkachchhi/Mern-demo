export const AuthUtils = {
  // Get token from localStorage
  getToken: () => {
    return localStorage.getItem('token');
  },

  // Set token to localStorage
  setToken: (token) => {
    localStorage.setItem('token', token);
  },

  // Remove token from localStorage
  removeToken: () => {
    localStorage.removeItem('token');
  },

  // Check if user is authenticated
  isAuthenticated: () => {
    const token = localStorage.getItem('token');
    return !!token && token !== 'null' && token !== 'undefined';
  },

  // Check if token is expired (optional - requires JWT decoding)
  isTokenExpired: (token = null) => {
    const authToken = token || localStorage.getItem('token');
    
    if (!authToken) return true;

    try {
      // Decode JWT token (basic check - you might want to use a library like jwt-decode)
      const payload = JSON.parse(atob(authToken.split('.')[1]));
      const currentTime = Date.now() / 1000;
      
      return payload.exp < currentTime;
    } catch (error) {
      // If token can't be decoded, consider it expired
      console.error('Error decoding token:', error);
      return true;
    }
  },

  // Get user info from token (if stored in JWT)
  getUserFromToken: () => {
    const token = localStorage.getItem('token');
    
    if (!token) return null;

    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return payload.user || payload;
    } catch (error) {
      console.error('Error decoding user from token:', error);
      return null;
    }
  },

  // Get user role from token or localStorage
  getUserRole: () => {
    try {
      // First try to get from token
      const user = AuthUtils.getUserFromToken();
      if (user && user.role) {
        return user.role;
      }

      // Fallback to localStorage if role is stored separately
      const role = localStorage.getItem('userRole');
      return role || null;
    } catch (error) {
      console.error('Error getting user role:', error);
      return null;
    }
  },

  // Check if user has specific role
  hasRole: (requiredRole) => {
    const userRole = AuthUtils.getUserRole();
    return userRole === requiredRole;
  },

  // Check if user has any of the specified roles
  hasAnyRole: (requiredRoles = []) => {
    const userRole = AuthUtils.getUserRole();
    return requiredRoles.includes(userRole);
  },

  // Check if user is admin
  isAdmin: () => {
    return AuthUtils.hasRole('admin');
  },

  // Check if user is user (regular user)
  isUser: () => {
    return AuthUtils.hasRole('user');
  },

  // Set user role (call this after login if role comes separately)
  setUserRole: (role) => {
    localStorage.setItem('userRole', role);
  },

  // Clear all auth data
  clearAuthData: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('userRole');
    localStorage.removeItem('refreshToken');
  },

  // Redirect to login
  redirectToLogin: () => {
    window.location.href = '/';
  },

  // Redirect to unauthorized page
  redirectToUnauthorized: () => {
    window.location.href = '/unauthorized';
  }
};

export default AuthUtils;