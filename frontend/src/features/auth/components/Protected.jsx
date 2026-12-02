
import { useSelector } from 'react-redux';
import { Navigate } from 'react-router';

const Protected = ({ children }) => {
    const { user, loading } = useSelector(state => state.auth);

    if (loading) {
        return (
            <div className="relative min-h-screen w-full overflow-hidden bg-[#090d17] flex items-center justify-center">

                {/* Background Glow */}
                <div className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full bg-indigo-700/20 blur-[130px]" />

                <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] rounded-full bg-purple-700/20 blur-[130px]" />

                {/* Loading Content */}
                <div className="relative flex flex-col items-center text-center px-6">

                    {/* Logo */}
                    <h1 className="text-3xl font-semibold tracking-tight text-white mb-10">
                        Qevro<span className="text-indigo-400">Ai.</span>
                    </h1>

                    {/* Animated Loader */}
                    <div className="relative w-14 h-14 mb-7">

                        <div className="absolute inset-0 rounded-full border-2 border-gray-800" />

                        <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-indigo-400 border-r-purple-400 animate-spin" />

                        <div className="absolute inset-2 rounded-full bg-indigo-500/10 blur-sm" />

                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
                        </div>

                    </div>

                    {/* Loading Text */}
                    <h2 className="text-white text-lg font-medium tracking-wide">
                        Preparing your workspace
                    </h2>

                    <p className="text-gray-500 text-sm mt-2">
                        Just a moment... getting things ready.
                    </p>

                    {/* Animated Dots */}
                    <div className="flex items-center gap-1.5 mt-6">
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce [animation-delay:0ms]" />
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce [animation-delay:150ms]" />
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce [animation-delay:300ms]" />
                    </div>

                </div>
            </div>
        );
    }

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    return children;
};

export default Protected;
