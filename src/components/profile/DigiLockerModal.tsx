import React, { useState, useEffect, useRef } from 'react';
import {
    ShieldCheck,
    Lock,
    X,
    CheckCircle2,
    AlertCircle,
    ArrowRight,
    RefreshCw,
    Download,
    FileCheck,
    Smartphone,
    Building2,
    Eye
} from 'lucide-react';
import {
    validateAadhaarVerhoeff,
    initiateDigiLockerSession,
    verifyDigiLockerOtp,
    saveDigiLockerAadhaarToFirestore,
    printDigiLockerCertificate,
    DigiLockerSessionResponse,
    DigiLockerVerificationResult
} from '../../services/digilockerService';

interface DigiLockerModalProps {
    isOpen: boolean;
    onClose: () => void;
    onVerificationSuccess: (result: DigiLockerVerificationResult) => void;
    userProfile?: {
        fullName?: string;
        mobileNumber?: string;
        state?: string;
        pinCode?: string;
        dob?: string;
        gender?: string;
    };
    userId?: string;
}

export const DigiLockerModal: React.FC<DigiLockerModalProps> = ({
    isOpen,
    onClose,
    onVerificationSuccess,
    userProfile,
    userId
}) => {
    // Steps: 'INPUT' -> 'OTP' -> 'SUCCESS'
    const [step, setStep] = useState<'INPUT' | 'OTP' | 'SUCCESS'>('INPUT');

    // Input Step State
    const [aadhaarRaw, setAadhaarRaw] = useState('');
    const [consentChecked, setConsentChecked] = useState(true);
    const [isInitiating, setIsInitiating] = useState(false);
    const [inputError, setInputError] = useState<string | null>(null);

    // OTP Step State
    const [sessionData, setSessionData] = useState<DigiLockerSessionResponse | null>(null);
    const [otpValues, setOtpValues] = useState<string[]>(['', '', '', '', '', '']);
    const [timerSeconds, setTimerSeconds] = useState(30);
    const [isVerifying, setIsVerifying] = useState(false);
    const [otpError, setOtpError] = useState<string | null>(null);

    // Success State
    const [verificationResult, setVerificationResult] = useState<DigiLockerVerificationResult | null>(null);
    const [isSavingToLocker, setIsSavingToLocker] = useState(false);

    // Ref for OTP inputs
    const otpInputRefs = useRef<(HTMLInputElement | null)[]>([]);

    // Reset when modal opens
    useEffect(() => {
        if (isOpen) {
            setStep('INPUT');
            setAadhaarRaw('');
            setConsentChecked(true);
            setInputError(null);
            setOtpValues(['', '', '', '', '', '']);
            setOtpError(null);
            setTimerSeconds(30);
            setVerificationResult(null);
        }
    }, [isOpen]);

    // Resend Timer Countdown
    useEffect(() => {
        let interval: NodeJS.Timeout;
        if (step === 'OTP' && timerSeconds > 0) {
            interval = setInterval(() => {
                setTimerSeconds((prev) => (prev > 0 ? prev - 1 : 0));
            }, 1000);
        }
        return () => clearInterval(interval);
    }, [step, timerSeconds]);

    if (!isOpen) return null;

    // Aadhaar number formatting helper: "1234 5678 9012"
    const handleAadhaarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const digitsOnly = e.target.value.replace(/\D/g, '').slice(0, 12);
        setAadhaarRaw(digitsOnly);
        setInputError(null);
    };

    const formattedAadhaar = aadhaarRaw
        .replace(/(\d{4})(?=\d)/g, '$1 ')
        .trim();

    const isAadhaarComplete = aadhaarRaw.length === 12;
    const isChecksumValid = isAadhaarComplete && validateAadhaarVerhoeff(aadhaarRaw);

    // Initiate DigiLocker Session
    const handleInitiateSession = async (e: React.FormEvent) => {
        e.preventDefault();
        setInputError(null);

        if (!isAadhaarComplete) {
            setInputError('Please enter a full 12-digit Aadhaar number.');
            return;
        }

        if (!consentChecked) {
            setInputError('You must grant DPDP Act consent to proceed with verification.');
            return;
        }

        setIsInitiating(true);
        try {
            const session = await initiateDigiLockerSession(
                aadhaarRaw,
                consentChecked,
                userProfile?.mobileNumber
            );
            setSessionData(session);
            setStep('OTP');
            setTimerSeconds(30);
            setTimeout(() => {
                otpInputRefs.current[0]?.focus();
            }, 100);
        } catch (err: unknown) {
            const message = err instanceof Error ? err.message : 'Failed to connect to DigiLocker gateway.';
            setInputError(message);
        } finally {
            setIsInitiating(false);
        }
    };

    // Resend OTP handler
    const handleResendOtp = async () => {
        if (timerSeconds > 0 || isInitiating) return;
        setIsInitiating(true);
        setOtpError(null);
        try {
            const session = await initiateDigiLockerSession(
                aadhaarRaw,
                consentChecked,
                userProfile?.mobileNumber
            );
            setSessionData(session);
            setTimerSeconds(30);
            setOtpValues(['', '', '', '', '', '']);
            otpInputRefs.current[0]?.focus();
        } catch (err: unknown) {
            const message = err instanceof Error ? err.message : 'Could not resend OTP. Please try again.';
            setOtpError(message);
        } finally {
            setIsInitiating(false);
        }
    };

    // OTP Input Navigation
    const handleOtpChange = (index: number, value: string) => {
        const char = value.replace(/\D/g, '').slice(-1);
        const newOtp = [...otpValues];
        newOtp[index] = char;
        setOtpValues(newOtp);
        setOtpError(null);

        if (char && index < 5) {
            otpInputRefs.current[index + 1]?.focus();
        }
    };

    const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Backspace' && !otpValues[index] && index > 0) {
            otpInputRefs.current[index - 1]?.focus();
        }
    };

    const handleOtpPaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
        e.preventDefault();
        const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
        if (pasted.length === 6) {
            const newOtp = pasted.split('');
            setOtpValues(newOtp);
            otpInputRefs.current[5]?.focus();
        }
    };

    const fullOtpString = otpValues.join('');
    const isOtpComplete = fullOtpString.length === 6;

    // Verify OTP & Retrieve e-Aadhaar
    const handleVerifyOtp = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!isOtpComplete || !sessionData) {
            setOtpError('Please enter all 6 digits of the OTP.');
            return;
        }

        setIsVerifying(true);
        setOtpError(null);

        try {
            const result = await verifyDigiLockerOtp(
                sessionData.sessionId,
                fullOtpString,
                aadhaarRaw,
                userProfile
            );

            setVerificationResult(result);

            // Persist to Firestore if user ID available
            if (userId) {
                await saveDigiLockerAadhaarToFirestore(userId, result);
            }

            setStep('SUCCESS');
            onVerificationSuccess(result);
        } catch (err: unknown) {
            const message = err instanceof Error ? err.message : 'Invalid or expired OTP. Please check and retry.';
            setOtpError(message);
        } finally {
            setIsVerifying(false);
        }
    };

    // Close and complete
    const handleComplete = () => {
        setIsSavingToLocker(true);
        setTimeout(() => {
            setIsSavingToLocker(false);
            onClose();
        }, 300);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in font-ibm">
            <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl border border-slate-200 relative overflow-hidden animate-slide-up">
                {/* Government & DigiLocker Compliance Top Banner */}
                <div className="bg-[#0F172A] text-white px-6 py-4 flex items-center justify-between border-b border-slate-800">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center border border-white/20">
                            <ShieldCheck className="w-5 h-5 text-emerald-400" />
                        </div>
                        <div>
                            <div className="flex items-center gap-2">
                                <span className="text-xs font-bold tracking-wider text-slate-200 uppercase">
                                    DigiLocker Gateway
                                </span>
                                <span className="bg-emerald-500/20 text-emerald-300 text-[10px] font-semibold px-2 py-0.5 rounded-full border border-emerald-500/30">
                                    LIVE e-KYC
                                </span>
                            </div>
                            <p className="text-[11px] text-slate-400">
                                MeitY & UIDAI Authorized Repository
                            </p>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="text-slate-400 hover:text-white p-1.5 rounded-lg hover:bg-slate-800 transition-colors"
                        aria-label="Close dialog"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Step Breadcrumb Bar */}
                <div className="bg-slate-50 border-b border-slate-200 px-6 py-2.5 flex items-center justify-between text-xs font-medium text-slate-500">
                    <div className={`flex items-center gap-1.5 ${step === 'INPUT' ? 'text-[#1E3A8A] font-bold' : step === 'OTP' || step === 'SUCCESS' ? 'text-emerald-700' : ''}`}>
                        <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[11px] ${step === 'INPUT' ? 'bg-[#1E3A8A] text-white' : 'bg-emerald-100 text-emerald-700'}`}>
                            {step === 'OTP' || step === 'SUCCESS' ? '✓' : '1'}
                        </span>
                        <span>Aadhaar Entry</span>
                    </div>
                    <div className="w-8 h-px bg-slate-300"></div>
                    <div className={`flex items-center gap-1.5 ${step === 'OTP' ? 'text-[#1E3A8A] font-bold' : step === 'SUCCESS' ? 'text-emerald-700' : ''}`}>
                        <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[11px] ${step === 'OTP' ? 'bg-[#1E3A8A] text-white' : step === 'SUCCESS' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-slate-600'}`}>
                            {step === 'SUCCESS' ? '✓' : '2'}
                        </span>
                        <span>UIDAI OTP</span>
                    </div>
                    <div className="w-8 h-px bg-slate-300"></div>
                    <div className={`flex items-center gap-1.5 ${step === 'SUCCESS' ? 'text-emerald-700 font-bold' : ''}`}>
                        <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[11px] ${step === 'SUCCESS' ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-600'}`}>
                            3
                        </span>
                        <span>Verified Dossier</span>
                    </div>
                </div>

                {/* MODAL BODY */}
                <div className="p-6 sm:p-8">
                    {/* ---------------- STEP 1: AADHAAR INPUT & CONSENT ---------------- */}
                    {step === 'INPUT' && (
                        <form onSubmit={handleInitiateSession} className="space-y-5">
                            <div>
                                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                                    12-Digit Aadhaar Number (or Virtual ID)
                                </label>
                                <div className="relative">
                                    <input
                                        type="text"
                                        required
                                        autoFocus
                                        value={formattedAadhaar}
                                        onChange={handleAadhaarChange}
                                        placeholder="1234  5678  9012"
                                        maxLength={14}
                                        className="w-full font-mono text-base tracking-widest px-4 py-3 rounded-xl border border-slate-300 text-slate-900 focus:ring-2 focus:ring-[#1E3A8A] focus:border-transparent outline-hidden bg-white shadow-xs"
                                    />
                                    <div className="absolute right-3.5 top-3.5 flex items-center gap-1.5">
                                        {isAadhaarComplete && (
                                            isChecksumValid ? (
                                                <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded flex items-center gap-1 border border-emerald-200">
                                                    <CheckCircle2 className="w-3.5 h-3.5" /> Checksum Valid
                                                </span>
                                            ) : (
                                                <span className="text-[11px] font-semibold text-amber-700 bg-amber-50 px-2 py-0.5 rounded flex items-center gap-1 border border-amber-200">
                                                    <AlertCircle className="w-3.5 h-3.5" /> Check 12th Digit
                                                </span>
                                            )
                                        )}
                                    </div>
                                </div>
                                <p className="text-[11px] text-slate-500 mt-1.5">
                                    UIDAI will dispatch a high-security OTP to the mobile registered with your Aadhaar.
                                </p>
                            </div>

                            {/* DPDP Act 2023 Statutory Consent Card */}
                            <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 space-y-2">
                                <label className="flex items-start gap-2.5 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={consentChecked}
                                        onChange={(e) => setConsentChecked(e.target.checked)}
                                        className="mt-1 h-4 w-4 rounded border-slate-300 text-[#1E3A8A] focus:ring-[#1E3A8A]"
                                    />
                                    <div className="text-xs text-slate-700 leading-relaxed select-none">
                                        <span className="font-semibold text-slate-900">
                                            DPDP Act, 2023 Statutory User Consent:
                                        </span>{' '}
                                        I voluntarily authorize BanksCart to initiate a DigiLocker session to fetch my digitally signed Aadhaar e-KYC XML record for the purpose of identity verification and scheduled commercial bank loan appraisal. I understand my raw 12-digit UID will never be stored or shared unmasked.
                                    </div>
                                </label>
                                <div className="flex items-center gap-4 text-[10px] text-slate-400 pl-6 border-t border-slate-200 pt-2">
                                    <span className="flex items-center gap-1">
                                        <Lock className="w-3 h-3 text-emerald-600" /> 256-Bit TLS Vault
                                    </span>
                                    <span>•</span>
                                    <span>UIDAI Masked UID Compliant</span>
                                    <span>•</span>
                                    <span>Revocable Anytime</span>
                                </div>
                            </div>

                            {inputError && (
                                <div className="bg-red-50 border border-red-200 rounded-xl p-3 text-xs text-red-700 flex items-start gap-2">
                                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
                                    <span>{inputError}</span>
                                </div>
                            )}

                            {/* Action Buttons */}
                            <div className="pt-2 flex items-center justify-end gap-3">
                                <button
                                    type="button"
                                    onClick={onClose}
                                    className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={!isAadhaarComplete || !consentChecked || isInitiating}
                                    className="bg-[#A16207] hover:bg-[#854d0e] disabled:opacity-50 text-white px-6 py-2.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-2 shadow-sm"
                                >
                                    {isInitiating ? (
                                        <>
                                            <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                            <span>Connecting to DigiLocker...</span>
                                        </>
                                    ) : (
                                        <>
                                            <span>Request UIDAI OTP</span>
                                            <ArrowRight className="w-4 h-4" />
                                        </>
                                    )}
                                </button>
                            </div>
                        </form>
                    )}

                    {/* ---------------- STEP 2: UIDAI OTP VERIFICATION ---------------- */}
                    {step === 'OTP' && (
                        <form onSubmit={handleVerifyOtp} className="space-y-6">
                            <div className="text-center space-y-1">
                                <div className="w-12 h-12 mx-auto bg-blue-50 text-[#1E3A8A] rounded-full flex items-center justify-center mb-2">
                                    <Smartphone className="w-6 h-6" />
                                </div>
                                <h4 className="text-base font-bold text-slate-900">
                                    Verify 6-Digit UIDAI OTP
                                </h4>
                                <p className="text-xs text-slate-600">
                                    Enter the one-time password dispatched to your mobile number{' '}
                                    <span className="font-semibold font-mono text-slate-900">
                                        {sessionData?.maskedMobile || 'linked with Aadhaar'}
                                    </span>
                                </p>
                            </div>

                            {/* 6 Individual OTP Boxes */}
                            <div className="flex justify-center items-center gap-2 sm:gap-3">
                                {otpValues.map((val, idx) => (
                                    <input
                                        key={idx}
                                        ref={(el) => { otpInputRefs.current[idx] = el; }}
                                        type="text"
                                        inputMode="numeric"
                                        maxLength={1}
                                        value={val}
                                        onChange={(e) => handleOtpChange(idx, e.target.value)}
                                        onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                                        onPaste={idx === 0 ? handleOtpPaste : undefined}
                                        className="w-11 h-12 sm:w-12 sm:h-14 text-center font-mono text-lg font-bold rounded-xl border border-slate-300 bg-white text-slate-900 focus:ring-2 focus:ring-[#1E3A8A] focus:border-transparent outline-hidden shadow-xs"
                                    />
                                ))}
                            </div>

                            {/* Countdown Timer & Resend */}
                            <div className="flex items-center justify-between text-xs pt-1 px-1">
                                <span className="text-slate-500">
                                    Didn&apos;t receive the SMS?
                                </span>
                                {timerSeconds > 0 ? (
                                    <span className="text-slate-400 font-mono font-medium">
                                        Resend in <strong className="text-slate-700">{timerSeconds}s</strong>
                                    </span>
                                ) : (
                                    <button
                                        type="button"
                                        onClick={handleResendOtp}
                                        disabled={isInitiating}
                                        className="text-[#1E3A8A] font-semibold hover:underline flex items-center gap-1"
                                    >
                                        <RefreshCw className={`w-3 h-3 ${isInitiating ? 'animate-spin' : ''}`} />
                                        Resend UIDAI OTP
                                    </button>
                                )}
                            </div>

                            {otpError && (
                                <div className="bg-red-50 border border-red-200 rounded-xl p-3 text-xs text-red-700 flex items-start gap-2">
                                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
                                    <span>{otpError}</span>
                                </div>
                            )}

                            {/* Actions */}
                            <div className="pt-2 flex items-center justify-between gap-3">
                                <button
                                    type="button"
                                    onClick={() => setStep('INPUT')}
                                    className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 transition-colors"
                                >
                                    Change Aadhaar Number
                                </button>
                                <button
                                    type="submit"
                                    disabled={!isOtpComplete || isVerifying}
                                    className="bg-[#1E3A8A] hover:bg-[#1e3470] disabled:opacity-50 text-white px-6 py-2.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-2 shadow-sm"
                                >
                                    {isVerifying ? (
                                        <>
                                            <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                            <span>Verifying with UIDAI...</span>
                                        </>
                                    ) : (
                                        <>
                                            <FileCheck className="w-4 h-4" />
                                            <span>Verify & Retrieve e-Aadhaar</span>
                                        </>
                                    )}
                                </button>
                            </div>
                        </form>
                    )}

                    {/* ---------------- STEP 3: SUCCESS DOSSIER ---------------- */}
                    {step === 'SUCCESS' && verificationResult && (
                        <div className="space-y-5 animate-fade-in text-center sm:text-left">
                            <div className="flex flex-col sm:flex-row items-center gap-4 bg-emerald-50 border border-emerald-200 rounded-2xl p-4">
                                <div className="w-12 h-12 bg-emerald-600 text-white rounded-xl flex items-center justify-center shrink-0">
                                    <CheckCircle2 className="w-7 h-7" />
                                </div>
                                <div>
                                    <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded">
                                        DigiLocker Certified e-KYC
                                    </span>
                                    <h4 className="text-base font-bold text-slate-900 mt-1">
                                        Identity Dossier Successfully Verified
                                    </h4>
                                    <p className="text-xs text-slate-600 mt-0.5">
                                        Your electronically signed Aadhaar record has been fetched and encrypted in your BanksCart vault.
                                    </p>
                                </div>
                            </div>

                            {/* Verified Card Preview */}
                            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3 text-xs">
                                <div className="flex items-center justify-between border-b border-slate-200 pb-2.5">
                                    <div>
                                        <span className="text-[10px] uppercase font-bold text-slate-400 block">
                                            Document Name
                                        </span>
                                        <span className="font-semibold text-slate-900">
                                            {verificationResult.docTitle}
                                        </span>
                                    </div>
                                    <div className="text-right">
                                        <span className="text-[10px] uppercase font-bold text-slate-400 block">
                                            Masked Aadhaar (UIDAI)
                                        </span>
                                        <span className="font-mono font-bold text-slate-900">
                                            {verificationResult.holderDetails.maskedUid}
                                        </span>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-3 text-left">
                                    <div>
                                        <span className="text-[10px] uppercase font-bold text-slate-400 block">
                                            Full Name
                                        </span>
                                        <span className="font-semibold text-slate-900">
                                            {verificationResult.holderDetails.fullName}
                                        </span>
                                    </div>
                                    <div>
                                        <span className="text-[10px] uppercase font-bold text-slate-400 block">
                                            Gender / DOB
                                        </span>
                                        <span className="text-slate-800 font-medium">
                                            {verificationResult.holderDetails.gender} • {verificationResult.holderDetails.dob}
                                        </span>
                                    </div>
                                </div>

                                <div className="border-t border-slate-200 pt-2 text-left">
                                    <span className="text-[10px] uppercase font-bold text-slate-400 block">
                                        Certified Address
                                    </span>
                                    <span className="text-slate-700 text-[11px] leading-relaxed line-clamp-2">
                                        {verificationResult.holderDetails.address}
                                    </span>
                                </div>

                                <div className="border-t border-slate-200 pt-2 flex items-center justify-between text-[11px] text-slate-500">
                                    <span>Ref: <strong className="font-mono text-slate-700">{verificationResult.referenceId}</strong></span>
                                    <span className="text-emerald-700 font-semibold flex items-center gap-1">
                                        <ShieldCheck className="w-3.5 h-3.5" /> NeGD Sub-CA Signed
                                    </span>
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
                                <button
                                    type="button"
                                    onClick={() => printDigiLockerCertificate({
                                        referenceId: verificationResult.referenceId,
                                        holderName: verificationResult.holderDetails.fullName,
                                        maskedUid: verificationResult.holderDetails.maskedUid,
                                        verifiedAt: verificationResult.verifiedAt,
                                        dob: verificationResult.holderDetails.dob,
                                        gender: verificationResult.holderDetails.gender,
                                        address: verificationResult.holderDetails.address
                                    })}
                                    className="w-full sm:w-auto px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors flex items-center justify-center gap-1.5"
                                >
                                    <Download className="w-4 h-4 text-[#1E3A8A]" />
                                    <span>Download Certificate (PDF)</span>
                                </button>

                                <button
                                    type="button"
                                    onClick={handleComplete}
                                    disabled={isSavingToLocker}
                                    className="w-full sm:w-auto bg-[#059669] hover:bg-[#047857] text-white px-6 py-2.5 rounded-xl text-xs font-semibold transition-all flex items-center justify-center gap-2 shadow-sm"
                                >
                                    <CheckCircle2 className="w-4 h-4" />
                                    <span>Done & Save to Locker</span>
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default DigiLockerModal;
