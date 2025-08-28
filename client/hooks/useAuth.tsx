import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, AuthState, LoginRequest } from '@shared/auth';

interface AuthContextType extends AuthState {
  login: (credentials: LoginRequest) => Promise<{ success: boolean; message: string }>;
  loginFallback: (credentials: LoginRequest) => Promise<{ success: boolean; message: string }>;
  logout: () => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // Check if user is logged in on app load
  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      const storedToken = localStorage.getItem('auth_token');
      if (!storedToken) {
        setLoading(false);
        return;
      }

      const response = await fetch('/api/auth/profile', {
        headers: {
          'Authorization': `Bearer ${storedToken}`
        }
      });

      if (response.ok) {
        try {
          const data = await response.json();
          if (data.success) {
            setUser(data.user);
            setToken(storedToken);
            setIsAuthenticated(true);
          } else {
            localStorage.removeItem('auth_token');
          }
        } catch (parseError) {
          console.error('Error parsing auth check response:', parseError);
          localStorage.removeItem('auth_token');
        }
      } else {
        console.log('Auth check failed with status:', response.status);
        localStorage.removeItem('auth_token');
      }
    } catch (error) {
      console.error('Auth check error:', error);
      localStorage.removeItem('auth_token');
    } finally {
      setLoading(false);
    }
  };

  const login = async (credentials: LoginRequest): Promise<{ success: boolean; message: string }> => {
    try {
      console.log('Attempting login for:', credentials.username);

      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(credentials)
      });

      console.log('Login response status:', response.status);
      console.log('Login response headers:', Object.fromEntries(response.headers.entries()));

      // Read response body once and handle different content types
      const contentType = response.headers.get('content-type');
      let data: any;

      try {
        if (contentType && contentType.includes('application/json')) {
          data = await response.json();
          console.log('Login response data:', data);
        } else {
          const responseText = await response.text();
          console.error('Non-JSON response received:', responseText);
          return {
            success: false,
            message: `Server error: received ${contentType || 'unknown'} instead of JSON. Response: ${responseText.slice(0, 200)}`
          };
        }
      } catch (parseError) {
        console.error('Error parsing response:', parseError);
        return {
          success: false,
          message: 'Failed to parse server response'
        };
      }

      if (response.ok && data.success) {
        setUser(data.user);
        setToken(data.token);
        setIsAuthenticated(true);
        localStorage.setItem('auth_token', data.token);
        return { success: true, message: data.message };
      } else {
        return { success: false, message: data.message || 'Login failed' };
      }
    } catch (error) {
      console.error('Login error:', error);
      if (error instanceof TypeError && error.message.includes('body stream already read')) {
        return { success: false, message: 'Server configuration error. Please try again.' };
      }
      return { success: false, message: 'Network error occurred' };
    }
  };

  // Fallback login method for debugging
  const loginFallback = async (credentials: LoginRequest): Promise<{ success: boolean; message: string }> => {
    try {
      console.log('Using fallback login method');

      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(credentials)
      });

      // Don't try to parse as JSON if request failed
      if (!response.ok) {
        const errorText = await response.text();
        console.error('Login failed with status:', response.status, 'Response:', errorText);
        return {
          success: false,
          message: `Login failed (${response.status}): ${errorText.slice(0, 100)}`
        };
      }

      // Only parse as JSON if we got a successful response
      const data = await response.json();

      if (data.success) {
        setUser(data.user);
        setToken(data.token);
        setIsAuthenticated(true);
        localStorage.setItem('auth_token', data.token);
        return { success: true, message: data.message };
      } else {
        return { success: false, message: data.message || 'Login failed' };
      }
    } catch (error) {
      console.error('Fallback login error:', error);
      return { success: false, message: 'Network or parsing error' };
    }
  };

  const logout = async () => {
    try {
      await fetch('/api/auth/logout', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      setUser(null);
      setToken(null);
      setIsAuthenticated(false);
      localStorage.removeItem('auth_token');
    }
  };

  const value: AuthContextType = {
    isAuthenticated,
    user,
    token,
    login,
    loginFallback,
    logout,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
