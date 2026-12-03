import { createBrowserRouter } from 'react-router';
import Login from '../features/auth/pages/Login.jsx';
import Register from '../features/auth/pages/Register.jsx';
import Dashboard from '../features/chat/pages/Dashboard.jsx';
import Protected from '../features/auth/components/Protected.jsx';
import {PrivacyPolicy} from '../features/pages/PrivacyPolicy.jsx';
import ForgotPassword from '../features/auth/components/ForgotPassword.jsx';
import ResetPassword from '../features/auth/components/ResetPassword.jsx';

export const appRoutes = createBrowserRouter([
    {
        element: <Login />,
        path: '/login'
    },
    {
        element: <Register />,
        path: '/register'
    },
    {
        element: <Protected><Dashboard /></Protected>,
        path: '/'
    },
    {
        element: <PrivacyPolicy />,
        path: '/privacy-policy'
    },
    {
        element: <ForgotPassword />,
        path: '/forgot-password'
    },
    {
        element: <ResetPassword />,
        path: '/reset-password'
    },
])