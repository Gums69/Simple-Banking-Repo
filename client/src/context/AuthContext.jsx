import { createContext, useReducer, useEffect } from 'react';
import api from '../utils/api';

const AuthContext = createContext();

const initialState = {
    token: localStorage.getItem('token'),
    isAuthenticated: null,
    loading: true,
    user: null
};

const authReducer = (state, action) => {
    switch (action.type) {
        case 'USER_LOADED':
            return {
                ...state,
                isAuthenticated: true,
                loading: false,
                user: action.payload
            };
        case 'LOGIN_SUCCESS':
        case 'REGISTER_SUCCESS':
            localStorage.setItem('token', action.payload.token);
            return {
                ...state,
                ...action.payload,
                isAuthenticated: true,
                loading: false
            };
        case 'AUTH_ERROR':
        case 'LOGIN_FAIL':
        case 'LOGOUT':
            localStorage.removeItem('token');
            return {
                ...state,
                token: null,
                isAuthenticated: false,
                loading: false,
                user: null
            };
        default:
            return state;
    }
};

export const AuthProvider = ({ children }) => {
    const [state, dispatch] = useReducer(authReducer, initialState);

    const loadUser = async () => {
        if (localStorage.token) {
            try {
                const res = await api.get('/auth/user');
                dispatch({
                    type: 'USER_LOADED',
                    payload: res.data
                });
            } catch (err) {
                dispatch({ type: 'AUTH_ERROR' });
            }
        } else {
            dispatch({ type: 'AUTH_ERROR' });
        }
    };

    const login = async (email, password) => {
        try {
            const res = await api.post('/auth/login', { email, password });
            dispatch({
                type: 'LOGIN_SUCCESS',
                payload: res.data
            });
        } catch (err) {
            dispatch({ type: 'LOGIN_FAIL' });
            throw err; // Re-throw to handle in component
        }
    };

    const sendLoginOTP = async (email, password) => {
        try {
            const res = await api.post('/auth/login/send-otp', { email, password });
            return res.data;
        } catch (err) {
            throw err;
        }
    };

    const verifyLoginOTP = async (email, otp) => {
        try {
            const res = await api.post('/auth/login/verify-otp', { email, otp });
            dispatch({
                type: 'LOGIN_SUCCESS',
                payload: res.data
            });
            return res.data;
        } catch (err) {
            throw err;
        }
    };

    const register = async (name, email, password, phoneNumber) => {
        try {
            const res = await api.post('/auth/register', { name, email, password, phoneNumber });
            // Do not dispatch REGISTER_SUCCESS as we wait for approval
            return res.data;
        } catch (err) {
            throw err;
        }
    };

    const logout = () => dispatch({ type: 'LOGOUT' });

    useEffect(() => {
        loadUser();
    }, []);

    return (
        <AuthContext.Provider
            value={{
                token: state.token,
                isAuthenticated: state.isAuthenticated,
                loading: state.loading,
                user: state.user,
                login,
                sendLoginOTP,
                verifyLoginOTP,
                register,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export default AuthContext;
