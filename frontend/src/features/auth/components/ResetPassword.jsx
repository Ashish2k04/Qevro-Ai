
import { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router';
import {
    LockKeyhole,
    ArrowLeft,
    CheckCircle,
    LoaderCircle
} from 'lucide-react';

import {
    verifyResetToken,
    resetPassword
} from '../services/auth.api.js';

const ResetPassword = () => {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();

    const token = searchParams.get('token');

    const [checkingToken, setCheckingToken] = useState(true);
    const [validToken, setValidToken] = useState(false);

    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState('');

    // Verify token before showing the form
    useEffect(() => {
        let active = true;

        const checkToken = async () => {
            if (!token) {
                navigate('/login', { replace: true });
                return;
            }

            try {
                await verifyResetToken(token);

                if (active) {
                    setValidToken(true);
                }
            } catch {
                if (active) {
                    navigate('/login', {
                        replace: true,
                        state: {
                            message: 'Your password reset link is invalid or expired.'
                        }
                    });
                }
            } finally {
                if (active) {
                    setCheckingToken(false);
                }
            }
        };

        checkToken();

        return () => {
            active = false;
        };
    }, [token, navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (newPassword.length < 6 || newPassword.length > 20) {
            setError('Password must be between 6 and 20 characters.');
            return;
        }

        if (newPassword !== confirmPassword) {
            setError('Passwords do not match.');
            return;
        }

        setLoading(true);

        try {
            await resetPassword(token, newPassword);
            setSuccess(true);

            setTimeout(() => {
                navigate('/login', { replace: true });
            }, 2500);

        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.response?.data?.error ||
                'Unable to reset password. Please try again.'
            );
        } finally {
            setLoading(false);
        }
    };

    if (checkingToken) {
        return (
            <div className="min-h-screen bg-gray-900 flex items-center justify-center">
                <LoaderCircle className="animate-spin text-indigo-400" size={32} />
            </div>
        );
    }

    if (!validToken) return null;

    return (
        <div className="min-h-screen w-full bg-[#f7f7f5] flex">
            <div className="relative flex-1 m-4 min-h-[calc(100vh-2rem)] rounded-3xl overflow-hidden bg-gray-900 flex items-center justify-center px-6 py-12">

                {/* Background Glow */}
                <div className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full bg-indigo-700/20 blur-[130px]" />
                <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] rounded-full bg-purple-700/20 blur-[130px]" />

                <div className="relative w-full max-w-md">

                    <div className="mb-10">
                        <h1 className="text-3xl font-semibold tracking-tight text-white">
                            Qevro<span className="text-indigo-400">Ai.</span>
                        </h1>
                    </div>

                    {!success ? (
                        <>
                            <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mb-6">
                                <LockKeyhole className="text-indigo-400" size={23} />
                            </div>

                            <h2 className="text-3xl font-semibold text-white tracking-tight">
                                Reset password
                            </h2>

                            <p className="text-sm text-gray-400 mt-3 mb-8 leading-6">
                                Create a new password for your Qevro-AI account.
                            </p>

                            <form onSubmit={handleSubmit} className="space-y-5">

                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-2">
                                        New Password
                                    </label>

                                    <input
                                        type="password"
                                        placeholder="Enter new password"
                                        value={newPassword}
                                        onChange={(e) => setNewPassword(e.target.value)}
                                        minLength={6}
                                        maxLength={20}
                                        required
                                        disabled={loading}
                                        className="w-full h-12 px-4 rounded-lg border border-gray-700 bg-white text-sm text-gray-900 outline-none placeholder:text-gray-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 disabled:opacity-60"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-2">
                                        Confirm Password
                                    </label>

                                    <input
                                        type="password"
                                        placeholder="Confirm new password"
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        minLength={6}
                                        maxLength={20}
                                        required
                                        disabled={loading}
                                        className="w-full h-12 px-4 rounded-lg border border-gray-700 bg-white text-sm text-gray-900 outline-none placeholder:text-gray-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 disabled:opacity-60"
                                    />
                                </div>

                                {error && (
                                    <p className="text-sm text-red-400">
                                        {error}
                                    </p>
                                )}

                                <button
                                    type="submit"
                                    disabled={loading || !newPassword || !confirmPassword}
                                    className="w-full h-12 rounded-lg bg-indigo-600 text-white text-sm font-medium transition-all hover:bg-indigo-500 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                                >
                                    {loading ? (
                                        <>
                                            <LoaderCircle size={18} className="animate-spin" />
                                            Updating...
                                        </>
                                    ) : (
                                        'Reset Password'
                                    )}
                                </button>
                            </form>

                            <Link
                                to="/login"
                                className="flex items-center justify-center gap-2 mt-8 text-sm text-gray-400 hover:text-indigo-400 transition-colors"
                            >
                                <ArrowLeft size={16} />
                                Back to Login
                            </Link>
                        </>
                    ) : (
                        <div className="text-center">
                            <div className="w-16 h-16 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center mx-auto mb-6">
                                <CheckCircle size={32} className="text-green-400" />
                            </div>

                            <h2 className="text-3xl font-semibold text-white">
                                Password reset successful!
                            </h2>

                            <p className="text-sm text-gray-400 mt-4 leading-6">
                                Your password has been updated successfully.
                            </p>

                            <p className="text-xs text-gray-500 mt-6">
                                Redirecting you to login...
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ResetPassword;
