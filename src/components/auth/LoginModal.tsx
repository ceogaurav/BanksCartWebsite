import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { 
    signInWithEmailAndPassword, 
    createUserWithEmailAndPassword, 
    signInWithPopup, 
    GoogleAuthProvider, 
    sendPasswordResetEmail,
    updateProfile 
} from 'firebase/auth';
import { auth, db } from '../../config/firebase';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { 
    X, 
    Mail, 
    Lock, 
    ArrowLeft, 
    User as UserIcon, 
    Eye, 
    EyeOff, 
    Smartphone, 
    ShieldCheck, 
    CheckCircle2, 
    AlertCircle, 
    RefreshCw 
} from 'lucide-react';

export const LoginModal: React.FC = () => {
    const { isLoginModalOpen, closeLoginModal } = useAuth();
    
    // Top-level View: 'login' | 'signup' | 'forgotPassword'
    const [view, setView] = useState<'login' | 'signup' | 'forgotPassword'>('login');
    
    // Login Sub-Method: 'mobile' (OTP) | 'email' (Password)
    const [authMethod, setAuthMethod] = useState<'mobile' | 'email'>('mobile');

    // Form Fields
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [mobileNumber, setMobileNumber] = useState('');
    const [otp, setOtp] = useState(['', '', '', '', '', '']);
    const [isOtpSent, setIsOtpSent] = useState(false);
    const [resendTimer, setResendTimer] = useState(30);
    const [showPassword, setShowPassword] = useState(false);
    const [rememberMe, setRememberMe] = useState(true);
    const [termsAccepted, setTermsAccepted] = useState(true);

    // Feedback States
    const [error, setError] = useState('');
    const [successMessage, setSuccessMessage] = useState('');
    const [loading, setLoading] = useState(false);

    // Resend countdown timer
    useEffect(() => {
        let interval: any = null;
        if (isOtpSent && resendTimer > 0) {
            interval = setInterval(() => {
                setResendTimer(prev => prev - 1);
            }, 1000);
        }
        return () => clearInterval(interval);
    }, [isOtpSent, resendTimer]);

    // Reset fields on modal open/close
    useEffect(() => {
        if (!isLoginModalOpen) {
            setError('');
            setSuccessMessage('');
            setIsOtpSent(false);
            setResendTimer(30);
            setOtp(['', '', '', '', '', '']);
            setLoading(false);
            setShowPassword(false);
        }
    }, [isLoginModalOpen]);

    if (!isLoginModalOpen) return null;

    const toggleView = (newView: 'login' | 'signup' | 'forgotPassword') => {
        setView(newView);
        setError('');
        setSuccessMessage('');
        setIsOtpSent(false);
    };

    // Helper: Check if using dummy Firebase credentials in development
    const isDummyApiKey = () => {
        const apiKey = auth.app.options.apiKey;
        return !apiKey || apiKey.startsWith('AIzaSyDummy');
    };

    // --- 1. Mobile OTP Handlers (Indian Fintech Standard) ---
    const handleSendOtp = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        const cleanedPhone = mobileNumber.replace(/\D/g, '');
        if (cleanedPhone.length !== 10 || !/^[6-9]/.test(cleanedPhone)) {
            setError('Please enter a valid 10-digit Indian mobile number starting with 6-9.');
            return;
        }

        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            setIsOtpSent(true);
            setResendTimer(30);
            setSuccessMessage(`OTP sent to +91 ${cleanedPhone.slice(0, 5)} ${cleanedPhone.slice(5)}`);
        }, 500);
    };

    const handleOtpChange = (index: number, val: string) => {
        const char = val.slice(-1).replace(/\D/g, '');
        const newOtp = [...otp];
        newOtp[index] = char;
        setOtp(newOtp);

        if (char && index < 5) {
            const nextInput = document.getElementById(`login-otp-${index + 1}`);
            if (nextInput) nextInput.focus();
        }
    };

    const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Backspace' && !otp[index] && index > 0) {
            const prevInput = document.getElementById(`login-otp-${index - 1}`);
            if (prevInput) prevInput.focus();
        }
    };

    const handleVerifyOtp = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        const enteredOtp = otp.join('');

        if (enteredOtp.length !== 6) {
            setError('Please enter complete 6-digit OTP.');
            return;
        }

        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            closeLoginModal();
        }, 500);
    };

    // --- 2. Email & Password Sign In ---
    const handleEmailLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            if (isDummyApiKey()) {
                setTimeout(() => {
                    closeLoginModal();
                }, 400);
                return;
            }
            await signInWithEmailAndPassword(auth, email, password);
            closeLoginModal();
        } catch (err: any) {
            if (err.code === 'auth/invalid-credential' || err.code === 'auth/user-not-found' || err.code === 'auth/wrong-password') {
                setError('Invalid email or password. Please verify your credentials.');
            } else if (err.code === 'auth/too-many-requests') {
                setError('Account temporarily locked due to multiple failed attempts. Reset password or try again later.');
            } else {
                setError('Unable to sign in. Please verify your connection or try again.');
            }
        } finally {
            setLoading(false);
        }
    };

    // --- 3. Google Social Login ---
    const handleGoogleLogin = async () => {
        setError('');
        setLoading(true);
        try {
            if (isDummyApiKey()) {
                setTimeout(() => {
                    closeLoginModal();
                }, 400);
                return;
            }
            const provider = new GoogleAuthProvider();
            const result = await signInWithPopup(auth, provider);
            
            if (result.user) {
                const userDocRef = doc(db, 'users', result.user.uid);
                const userDoc = await getDoc(userDocRef);
                if (!userDoc.exists()) {
                    await setDoc(userDocRef, {
                        fullName: result.user.displayName || 'Google User',
                        email: result.user.email,
                        photoURL: result.user.photoURL,
                        createdAt: new Date().toISOString(),
                        role: 'user'
                    });
                }
            }
            closeLoginModal();
        } catch (err: any) {
            if (err.code !== 'auth/popup-closed-by-user') {
                setError('Google authentication failed. Please try email or mobile OTP.');
            }
        } finally {
            setLoading(false);
        }
    };

    // --- 4. User Sign Up ---
    const handleSignup = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (!termsAccepted) {
            setError('Please agree to the Terms of Service & Privacy Policy.');
            return;
        }

        if (password.length < 6) {
            setError('Password must be at least 6 characters.');
            return;
        }

        setLoading(true);
        try {
            if (isDummyApiKey()) {
                setTimeout(() => {
                    closeLoginModal();
                }, 400);
                return;
            }

            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            if (fullName && userCredential.user) {
                await updateProfile(userCredential.user, { displayName: fullName });
                await setDoc(doc(db, 'users', userCredential.user.uid), {
                    fullName,
                    email,
                    mobileNumber,
                    createdAt: new Date().toISOString(),
                    role: 'user'
                }, { merge: true });
            }
            closeLoginModal();
        } catch (err: any) {
            if (err.code === 'auth/email-already-in-use') {
                setError('An account with this email already exists. Please sign in instead.');
            } else if (err.code === 'auth/weak-password') {
                setError('Password is too weak. Please include letters and numbers.');
            } else {
                setError('Failed to create account. Please try again.');
            }
        } finally {
            setLoading(false);
        }
    };

    // --- 5. Forgot Password ---
    const handleForgotPassword = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setSuccessMessage('');
        setLoading(true);

        if (!email) {
            setError('Please enter your registered email address.');
            setLoading(false);
            return;
        }

        try {
            if (isDummyApiKey()) {
                setSuccessMessage('Password reset link sent (simulated for local preview).');
                setLoading(false);
                return;
            }
            await sendPasswordResetEmail(auth, email);
            setSuccessMessage('Password recovery link dispatched. Please check your inbox.');
        } catch (err: any) {
            if (err.code === 'auth/user-not-found') {
                setError('No registered account associated with this email.');
            } else {
                setError('Unable to send password recovery link. Please try again.');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div 
            className="fixed inset-0 z-[100] overflow-y-auto font-ibm" 
            aria-labelledby="modal-title" 
            role="dialog" 
            aria-modal="true"
        >
            <div className="flex items-center justify-center min-h-screen p-4 sm:p-6 text-center">
                {/* Backdrop with Soft Blur */}
                <div 
                    className="fixed inset-0 bg-slate-950/65 backdrop-blur-xs transition-opacity duration-300" 
                    onClick={closeLoginModal}
                    aria-hidden="true"
                />

                {/* Modal Card */}
                <div className="relative inline-block w-full max-w-[420px] bg-white rounded-3xl text-left overflow-hidden shadow-2xl border border-slate-100 transform transition-all my-8 z-10">
                    
                    {/* Top Institutional Accent Strip */}
                    <div className="h-1.5 w-full bg-gradient-to-r from-[#1E3A8A] via-[#D97706] to-[#059669]" />

                    <div className="p-6 sm:p-7">

                        {/* Top Bar: Brand, Security Pill & Close Action */}
                        <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-slate-100">
                            {view === 'forgotPassword' ? (
                                <button
                                    type="button"
                                    onClick={() => toggleView('login')}
                                    className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
                                >
                                    <ArrowLeft className="w-4 h-4 stroke-[2]" />
                                    <span>Back to Sign In</span>
                                </button>
                            ) : (
                                <div className="flex items-center gap-2">
                                    <img 
                                        src="/logos/bankscartlogof.jpg" 
                                        alt="BanksCart" 
                                        style={{ height: '22px', width: 'auto' }}
                                        className="h-[22px] w-auto object-contain"
                                    />
                                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                        256-Bit SSL
                                    </span>
                                </div>
                            )}

                            <button 
                                onClick={closeLoginModal} 
                                className="p-1.5 -mr-1 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                                aria-label="Close modal"
                            >
                                <X className="w-5 h-5 stroke-[2]" />
                            </button>
                        </div>

                        {/* View Title & Subtitle */}
                        <div className="text-center mb-5">
                            <h2 id="modal-title" className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                                {view === 'login' ? 'Login to your account' : view === 'signup' ? 'Create your account' : 'Reset your password'}
                            </h2>
                            <p className="text-xs text-slate-500 mt-1 font-normal">
                                {view === 'login' 
                                    ? 'Access your personalized loan & credit dashboard' 
                                    : view === 'signup' 
                                    ? 'Compare 70+ partner banks & track loan applications' 
                                    : 'Enter your registered email to receive reset instructions'}
                            </p>
                        </div>

                        {/* Error Alert */}
                        {error && (
                            <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-xl text-xs flex items-start gap-2.5">
                                <AlertCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                                <span className="leading-relaxed">{error}</span>
                            </div>
                        )}

                        {/* Success Alert */}
                        {successMessage && (
                            <div className="mb-4 p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs flex items-start gap-2.5">
                                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                                <span className="leading-relaxed">{successMessage}</span>
                            </div>
                        )}

                        {/* ================= VIEW 1: LOGIN ================= */}
                        {view === 'login' && (
                            <>
                                {/* Continue with Google Button */}
                                <button
                                    type="button"
                                    onClick={handleGoogleLogin}
                                    disabled={loading}
                                    className="w-full h-11 flex items-center justify-center gap-3 px-4 border border-slate-200 hover:border-slate-300 rounded-xl bg-white hover:bg-slate-50 text-slate-700 text-xs sm:text-sm font-semibold shadow-2xs hover:shadow-xs transition-all active:scale-[0.99] cursor-pointer disabled:opacity-60"
                                >
                                    <svg 
                                        width="18" 
                                        height="18" 
                                        viewBox="0 0 24 24" 
                                        style={{ width: '18px', height: '18px', flexShrink: 0 }}
                                    >
                                        <path
                                            fill="#4285F4"
                                            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                                        />
                                        <path
                                            fill="#34A853"
                                            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                                        />
                                        <path
                                            fill="#FBBC05"
                                            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                                        />
                                        <path
                                            fill="#EA4335"
                                            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                                        />
                                    </svg>
                                    <span>Continue with Google</span>
                                </button>

                                {/* Divider */}
                                <div className="relative my-4">
                                    <div className="absolute inset-0 flex items-center">
                                        <div className="w-full border-t border-slate-200" />
                                    </div>
                                    <div className="relative flex justify-center text-xs">
                                        <span className="px-3 bg-white text-slate-400 font-medium text-[11px]">
                                            or continue with
                                        </span>
                                    </div>
                                </div>

                                {/* Auth Method Switcher (Indian Fintech Standard: Mobile OTP vs Email) */}
                                <div className="grid grid-cols-2 p-1 bg-slate-100 rounded-xl mb-4">
                                    <button
                                        type="button"
                                        onClick={() => { setAuthMethod('mobile'); setError(''); setSuccessMessage(''); }}
                                        className={`py-2 text-xs font-semibold rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                                            authMethod === 'mobile' 
                                                ? 'bg-white text-slate-900 shadow-2xs font-bold' 
                                                : 'text-slate-500 hover:text-slate-800'
                                        }`}
                                    >
                                        <Smartphone className="w-3.5 h-3.5 text-[#1E3A8A]" />
                                        <span>Mobile OTP</span>
                                        <span className="px-1.5 py-0.2 rounded text-[9px] bg-amber-100 text-amber-800 font-bold">Fast</span>
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => { setAuthMethod('email'); setError(''); setSuccessMessage(''); }}
                                        className={`py-2 text-xs font-semibold rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                                            authMethod === 'email' 
                                                ? 'bg-white text-slate-900 shadow-2xs font-bold' 
                                                : 'text-slate-500 hover:text-slate-800'
                                        }`}
                                    >
                                        <Mail className="w-3.5 h-3.5 text-slate-600" />
                                        <span>Email & Pass</span>
                                    </button>
                                </div>

                                {/* --- SUB-METHOD A: MOBILE NUMBER & OTP --- */}
                                {authMethod === 'mobile' && (
                                    <>
                                        {!isOtpSent ? (
                                            <form onSubmit={handleSendOtp} className="space-y-3">
                                                <div>
                                                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                                                        Indian Mobile Number
                                                    </label>
                                                    <div className="relative flex items-center">
                                                        <div className="absolute left-0 inset-y-0 pl-3.5 flex items-center pointer-events-none text-xs font-bold text-slate-600 border-r border-slate-200 pr-2.5">
                                                            <span className="mr-1">🇮🇳</span> +91
                                                        </div>
                                                        <input
                                                            type="tel"
                                                            required
                                                            maxLength={10}
                                                            value={mobileNumber}
                                                            onChange={(e) => setMobileNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
                                                            placeholder="Enter 10-digit number"
                                                            className="w-full h-11 pl-[84px] pr-4 bg-slate-50/70 border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 text-sm font-medium focus:bg-white focus:outline-none focus:border-[#1E3A8A] focus:ring-4 focus:ring-[#1E3A8A]/10 transition-all font-mono tracking-wider"
                                                        />
                                                    </div>
                                                </div>

                                                <p className="text-[11px] text-slate-500 flex items-center gap-1.5">
                                                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                                                    Instant OTP verification via SMS
                                                </p>

                                                <button
                                                    type="submit"
                                                    disabled={loading || mobileNumber.length !== 10}
                                                    className="w-full h-11 bg-[#1E3A8A] hover:bg-[#172554] active:scale-[0.99] text-white rounded-xl text-xs sm:text-sm font-bold shadow-xs hover:shadow transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 mt-1"
                                                >
                                                    {loading ? (
                                                        <>
                                                            <RefreshCw className="w-4 h-4 animate-spin" />
                                                            <span>Sending OTP...</span>
                                                        </>
                                                    ) : (
                                                        <span>Get OTP via SMS</span>
                                                    )}
                                                </button>
                                            </form>
                                        ) : (
                                            <form onSubmit={handleVerifyOtp} className="space-y-3.5">
                                                <div className="flex items-center justify-between text-xs">
                                                    <span className="text-slate-600 font-medium">
                                                        OTP sent to <strong className="text-slate-900 font-mono">+91 {mobileNumber}</strong>
                                                    </span>
                                                    <button
                                                        type="button"
                                                        onClick={() => { setIsOtpSent(false); setOtp(['', '', '', '', '', '']); }}
                                                        className="text-[#1E3A8A] font-semibold hover:underline cursor-pointer"
                                                    >
                                                        Change
                                                    </button>
                                                </div>

                                                <div className="flex justify-between gap-1.5">
                                                    {otp.map((digit, idx) => (
                                                        <input
                                                            key={idx}
                                                            id={`login-otp-${idx}`}
                                                            type="text"
                                                            inputMode="numeric"
                                                            maxLength={1}
                                                            value={digit}
                                                            onChange={(e) => handleOtpChange(idx, e.target.value)}
                                                            onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                                                            className="w-10 sm:w-11 h-11 text-center text-base sm:text-lg font-bold font-mono bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:bg-white focus:border-[#1E3A8A] focus:ring-4 focus:ring-[#1E3A8A]/10 transition-all"
                                                        />
                                                    ))}
                                                </div>

                                                <div className="flex items-center justify-between text-xs text-slate-500 pt-0.5">
                                                    {resendTimer > 0 ? (
                                                        <span>Resend in <strong className="text-slate-800 font-mono">{resendTimer}s</strong></span>
                                                    ) : (
                                                        <button
                                                            type="button"
                                                            onClick={handleSendOtp}
                                                            className="text-[#1E3A8A] font-bold hover:underline cursor-pointer"
                                                        >
                                                            Resend OTP now
                                                        </button>
                                                    )}
                                                    <span className="text-[10px] text-emerald-600 font-medium">Demo: Any 6 digits</span>
                                                </div>

                                                <button
                                                    type="submit"
                                                    disabled={loading || otp.join('').length !== 6}
                                                    className="w-full h-11 bg-[#1E3A8A] hover:bg-[#172554] active:scale-[0.99] text-white rounded-xl text-xs sm:text-sm font-bold shadow-xs hover:shadow transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                                                >
                                                    {loading ? (
                                                        <>
                                                            <RefreshCw className="w-4 h-4 animate-spin" />
                                                            <span>Verifying...</span>
                                                        </>
                                                    ) : (
                                                        <span>Verify & Sign In</span>
                                                    )}
                                                </button>
                                            </form>
                                        )}
                                    </>
                                )}

                                {/* --- SUB-METHOD B: EMAIL & PASSWORD --- */}
                                {authMethod === 'email' && (
                                    <form onSubmit={handleEmailLogin} className="space-y-3">
                                        {/* Email Field */}
                                        <div className="relative">
                                            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                                                <Mail className="w-4 h-4 stroke-[1.75]" />
                                            </div>
                                            <input
                                                type="email"
                                                required
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                placeholder="Email address"
                                                className="w-full h-11 pl-10 pr-4 bg-slate-50/70 border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 text-xs sm:text-sm font-medium focus:bg-white focus:outline-none focus:border-[#1E3A8A] focus:ring-4 focus:ring-[#1E3A8A]/10 transition-all"
                                            />
                                        </div>

                                        {/* Password Field with Eye Toggle */}
                                        <div className="relative">
                                            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                                                <Lock className="w-4 h-4 stroke-[1.75]" />
                                            </div>
                                            <input
                                                type={showPassword ? 'text' : 'password'}
                                                required
                                                value={password}
                                                onChange={(e) => setPassword(e.target.value)}
                                                placeholder="Password"
                                                className="w-full h-11 pl-10 pr-10 bg-slate-50/70 border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 text-xs sm:text-sm font-medium focus:bg-white focus:outline-none focus:border-[#1E3A8A] focus:ring-4 focus:ring-[#1E3A8A]/10 transition-all"
                                            />
                                            <button
                                                type="button"
                                                onClick={() => setShowPassword(!showPassword)}
                                                className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
                                                aria-label={showPassword ? "Hide password" : "Show password"}
                                            >
                                                {showPassword ? (
                                                    <EyeOff className="w-4 h-4 stroke-[1.75]" />
                                                ) : (
                                                    <Eye className="w-4 h-4 stroke-[1.75]" />
                                                )}
                                            </button>
                                        </div>

                                        {/* Remember Me & Forgot Password Row */}
                                        <div className="flex items-center justify-between pt-0.5 text-xs">
                                            <label className="flex items-center gap-2 cursor-pointer select-none text-slate-600">
                                                <input
                                                    type="checkbox"
                                                    checked={rememberMe}
                                                    onChange={(e) => setRememberMe(e.target.checked)}
                                                    className="w-4 h-4 rounded border-slate-300 text-[#1E3A8A] focus:ring-[#1E3A8A]"
                                                />
                                                <span className="text-slate-600 text-[11px]">Remember me</span>
                                            </label>
                                            <button
                                                type="button"
                                                onClick={() => toggleView('forgotPassword')}
                                                className="font-semibold text-[#1E3A8A] hover:text-blue-900 hover:underline transition-colors cursor-pointer text-[11px]"
                                            >
                                                Forgot Password?
                                            </button>
                                        </div>

                                        {/* Sign In Submit Button */}
                                        <button
                                            type="submit"
                                            disabled={loading}
                                            className="w-full h-11 bg-[#1E3A8A] hover:bg-[#172554] active:scale-[0.99] text-white rounded-xl text-xs sm:text-sm font-bold shadow-xs hover:shadow transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 mt-1"
                                        >
                                            {loading ? (
                                                <>
                                                    <RefreshCw className="w-4 h-4 animate-spin" />
                                                    <span>Signing In...</span>
                                                </>
                                            ) : (
                                                <span>Sign In</span>
                                            )}
                                        </button>
                                    </form>
                                )}

                                {/* Footer: New User Signup */}
                                <div className="mt-5 pt-3.5 border-t border-slate-100 text-center text-xs text-slate-600">
                                    Don't have an account?{' '}
                                    <button
                                        type="button"
                                        onClick={() => toggleView('signup')}
                                        className="text-[#1E3A8A] font-bold hover:underline hover:text-blue-900 transition-colors cursor-pointer"
                                    >
                                        Create an account
                                    </button>
                                </div>
                            </>
                        )}

                        {/* ================= VIEW 2: SIGN UP ================= */}
                        {view === 'signup' && (
                            <>
                                {/* Continue with Google Button */}
                                <button
                                    type="button"
                                    onClick={handleGoogleLogin}
                                    disabled={loading}
                                    className="w-full h-11 flex items-center justify-center gap-3 px-4 border border-slate-200 hover:border-slate-300 rounded-xl bg-white hover:bg-slate-50 text-slate-700 text-xs sm:text-sm font-semibold shadow-2xs hover:shadow-xs transition-all active:scale-[0.99] cursor-pointer disabled:opacity-60"
                                >
                                    <svg 
                                        width="18" 
                                        height="18" 
                                        viewBox="0 0 24 24"
                                        style={{ width: '18px', height: '18px', flexShrink: 0 }}
                                    >
                                        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                                        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                                        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                                        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                                    </svg>
                                    <span>Sign up with Google</span>
                                </button>

                                {/* Divider */}
                                <div className="relative my-4">
                                    <div className="absolute inset-0 flex items-center">
                                        <div className="w-full border-t border-slate-200" />
                                    </div>
                                    <div className="relative flex justify-center text-xs">
                                        <span className="px-3 bg-white text-slate-400 font-medium text-[11px]">
                                            or register with details
                                        </span>
                                    </div>
                                </div>

                                <form onSubmit={handleSignup} className="space-y-3">
                                    {/* Full Name */}
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                                            <UserIcon className="w-4 h-4 stroke-[1.75]" />
                                        </div>
                                        <input
                                            type="text"
                                            required
                                            value={fullName}
                                            onChange={(e) => setFullName(e.target.value)}
                                            placeholder="Full Name (as per PAN)"
                                            className="w-full h-11 pl-10 pr-4 bg-slate-50/70 border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 text-xs sm:text-sm font-medium focus:bg-white focus:outline-none focus:border-[#1E3A8A] focus:ring-4 focus:ring-[#1E3A8A]/10 transition-all"
                                        />
                                    </div>

                                    {/* Indian Mobile Number */}
                                    <div className="relative flex items-center">
                                        <div className="absolute left-0 inset-y-0 pl-3.5 flex items-center pointer-events-none text-xs font-bold text-slate-600 border-r border-slate-200 pr-2.5">
                                            <span className="mr-1">🇮🇳</span> +91
                                        </div>
                                        <input
                                            type="tel"
                                            maxLength={10}
                                            value={mobileNumber}
                                            onChange={(e) => setMobileNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
                                            placeholder="Mobile number"
                                            className="w-full h-11 pl-[84px] pr-4 bg-slate-50/70 border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 text-xs sm:text-sm font-medium focus:bg-white focus:outline-none focus:border-[#1E3A8A] focus:ring-4 focus:ring-[#1E3A8A]/10 transition-all font-mono"
                                        />
                                    </div>

                                    {/* Email */}
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                                            <Mail className="w-4 h-4 stroke-[1.75]" />
                                        </div>
                                        <input
                                            type="email"
                                            required
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            placeholder="Email address"
                                            className="w-full h-11 pl-10 pr-4 bg-slate-50/70 border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 text-xs sm:text-sm font-medium focus:bg-white focus:outline-none focus:border-[#1E3A8A] focus:ring-4 focus:ring-[#1E3A8A]/10 transition-all"
                                        />
                                    </div>

                                    {/* Password */}
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                                            <Lock className="w-4 h-4 stroke-[1.75]" />
                                        </div>
                                        <input
                                            type={showPassword ? 'text' : 'password'}
                                            required
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            placeholder="Password (minimum 6 characters)"
                                            className="w-full h-11 pl-10 pr-10 bg-slate-50/70 border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 text-xs sm:text-sm font-medium focus:bg-white focus:outline-none focus:border-[#1E3A8A] focus:ring-4 focus:ring-[#1E3A8A]/10 transition-all"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
                                            aria-label={showPassword ? "Hide password" : "Show password"}
                                        >
                                            {showPassword ? (
                                                <EyeOff className="w-4 h-4 stroke-[1.75]" />
                                            ) : (
                                                <Eye className="w-4 h-4 stroke-[1.75]" />
                                            )}
                                        </button>
                                    </div>

                                    {/* Consent Checkbox */}
                                    <div className="flex items-start gap-2 pt-0.5 text-left">
                                        <input
                                            type="checkbox"
                                            id="terms-check"
                                            checked={termsAccepted}
                                            onChange={(e) => setTermsAccepted(e.target.checked)}
                                            className="mt-0.5 w-4 h-4 rounded border-slate-300 text-[#1E3A8A] focus:ring-[#1E3A8A]"
                                        />
                                        <label htmlFor="terms-check" className="text-[11px] text-slate-500 leading-tight">
                                            I agree to the BanksCart <a href="/terms" target="_blank" rel="noreferrer" className="text-[#1E3A8A] font-semibold hover:underline">Terms of Service</a> & <a href="/privacy" target="_blank" rel="noreferrer" className="text-[#1E3A8A] font-semibold hover:underline">Privacy Policy</a> (DPDP Act 2023 compliant).
                                        </label>
                                    </div>

                                    {/* Submit Button */}
                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className="w-full h-11 bg-[#1E3A8A] hover:bg-[#172554] active:scale-[0.99] text-white rounded-xl text-xs sm:text-sm font-bold shadow-xs hover:shadow transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 mt-1"
                                    >
                                        {loading ? (
                                            <>
                                                <RefreshCw className="w-4 h-4 animate-spin" />
                                                <span>Creating Account...</span>
                                            </>
                                        ) : (
                                            <span>Create Free Account</span>
                                        )}
                                    </button>
                                </form>

                                {/* Footer: Back to Sign In */}
                                <div className="mt-5 pt-3.5 border-t border-slate-100 text-center text-xs text-slate-600">
                                    Already have an account?{' '}
                                    <button
                                        type="button"
                                        onClick={() => toggleView('login')}
                                        className="text-[#1E3A8A] font-bold hover:underline hover:text-blue-900 transition-colors cursor-pointer"
                                    >
                                        Sign in here
                                    </button>
                                </div>
                            </>
                        )}

                        {/* ================= VIEW 3: FORGOT PASSWORD ================= */}
                        {view === 'forgotPassword' && (
                            <form onSubmit={handleForgotPassword} className="space-y-3">
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                                        <Mail className="w-4 h-4 stroke-[1.75]" />
                                    </div>
                                    <input
                                        type="email"
                                        required
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="Registered email address"
                                        className="w-full h-11 pl-10 pr-4 bg-slate-50/70 border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 text-xs sm:text-sm font-medium focus:bg-white focus:outline-none focus:border-[#1E3A8A] focus:ring-4 focus:ring-[#1E3A8A]/10 transition-all"
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={loading || !!successMessage}
                                    className="w-full h-11 bg-[#1E3A8A] hover:bg-[#172554] active:scale-[0.99] text-white rounded-xl text-xs sm:text-sm font-bold shadow-xs hover:shadow transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                                >
                                    {loading ? (
                                        <>
                                            <RefreshCw className="w-4 h-4 animate-spin" />
                                            <span>Sending Link...</span>
                                        </>
                                    ) : (
                                        <span>Send Recovery Link</span>
                                    )}
                                </button>

                                <div className="pt-2 text-center">
                                    <button
                                        type="button"
                                        onClick={() => toggleView('login')}
                                        className="text-xs font-semibold text-slate-500 hover:text-slate-900 transition-colors cursor-pointer"
                                    >
                                        Return to Sign In
                                    </button>
                                </div>
                            </form>
                        )}

                    </div>

                    {/* Bottom Institutional Trust Ribbon */}
                    <div className="bg-slate-50 border-t border-slate-100 px-6 py-2.5 text-center text-[11px] text-slate-500 flex items-center justify-center gap-1.5 font-medium">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>Protected by 256-Bit Bank Encryption • DPDP Act 2023 Compliant</span>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default LoginModal;
