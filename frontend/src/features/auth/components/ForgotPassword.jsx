
import { useState } from 'react';
import { Link } from 'react-router';
import { Mail, ArrowLeft, CheckCircle, LoaderCircle } from 'lucide-react';
import { requestPasswordReset } from '../services/auth.api.js';

const ForgotPassword = () => {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);
        setError('');

        try {
            await requestPasswordReset(email.trim());
            setSuccess(true);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.response?.data?.error ||
                'Unable to send reset link. Please try again.'
            );
        } finally {
            setLoading(false);
        }
    };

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
                                <Mail className="text-indigo-400" size={23} />
                            </div>

                            <h2 className="text-3xl font-semibold text-white tracking-tight">
                                Forgot password?
                            </h2>

                            <p className="text-sm text-gray-400 mt-3 mb-8 leading-6">
                                Enter your registered email address and
                                we'll send you a password reset link.
                            </p>

                            <form onSubmit={handleSubmit} className="space-y-5">

                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-2">
                                        Email address
                                    </label>

                                    <input
                                        type="email"
                                        placeholder="you@example.com"
                                        value={email}
                                        onChange={(e) => {
                                            setEmail(e.target.value);
                                            setError('');
                                        }}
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
                                    disabled={loading || !email.trim()}
                                    className="w-full h-12 rounded-lg bg-indigo-600 text-white text-sm font-medium transition-all hover:bg-indigo-500 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                                >
                                    {loading ? (
                                        <>
                                            <LoaderCircle size={18} className="animate-spin" />
                                            Sending...
                                        </>
                                    ) : (
                                        'Send Reset Link'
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
                                Check your email
                            </h2>

                            <p className="text-sm text-gray-400 mt-4 leading-6">
                                If an account exists for
                                <span className="text-indigo-400 font-medium">
                                    {' '}{email}
                                </span>
                                , a password reset link has been sent.
                            </p>

                            <Link
                                to="/login"
                                className="inline-flex items-center justify-center gap-2 mt-8 text-sm text-indigo-400 hover:text-indigo-300"
                            >
                                <ArrowLeft size={16} />
                                Back to Login
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ForgotPassword;
