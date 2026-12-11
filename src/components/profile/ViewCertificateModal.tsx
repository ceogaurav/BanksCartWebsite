import React from 'react';
import { ShieldCheck, X, Download, Printer, CheckCircle2, Lock, Building2 } from 'lucide-react';
import { printDigiLockerCertificate } from '../../services/digilockerService';

interface ViewCertificateModalProps {
    isOpen: boolean;
    onClose: () => void;
    docData: {
        docType: string;
        title: string;
        referenceId?: string;
        maskedId: string;
        holderName: string;
        verifiedAt: string;
        authority: string;
        dob?: string;
        gender?: string;
        address?: string;
        digitalSignature?: string;
    };
}

export const ViewCertificateModal: React.FC<ViewCertificateModalProps> = ({
    isOpen,
    onClose,
    docData
}) => {
    if (!isOpen) return null;

    const formattedDate = new Date(docData.verifiedAt || Date.now()).toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });

    const handlePrint = () => {
        printDigiLockerCertificate({
            referenceId: docData.referenceId || `DL-${Date.now()}`,
            holderName: docData.holderName,
            maskedUid: docData.maskedId,
            verifiedAt: docData.verifiedAt,
            dob: docData.dob,
            gender: docData.gender,
            address: docData.address
        });
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in font-ibm">
            <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl border border-slate-200 relative overflow-hidden animate-slide-up">
                {/* Header */}
                <div className="bg-[#0F172A] text-white px-6 py-4 flex items-center justify-between border-b border-slate-800">
                    <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center border border-emerald-500/30">
                            <ShieldCheck className="w-5 h-5" />
                        </div>
                        <div>
                            <span className="text-xs font-bold tracking-wider text-slate-200 uppercase">
                                Verified Government Certificate
                            </span>
                            <p className="text-[11px] text-slate-400">
                                {docData.authority}
                            </p>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="text-slate-400 hover:text-white p-1.5 rounded-lg hover:bg-slate-800 transition-colors"
                        aria-label="Close modal"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Content */}
                <div className="p-6 sm:p-8 space-y-5">
                    {/* Status Ribbon */}
                    <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3.5 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                            <div>
                                <h4 className="text-xs font-bold text-slate-900">
                                    Official DigiLocker Verified Record
                                </h4>
                                <span className="text-[11px] text-slate-600">
                                    Legally valid under IT Act, 2000 & Aadhaar Act, 2016
                                </span>
                            </div>
                        </div>
                        <span className="bg-emerald-600 text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                            Active
                        </span>
                    </div>

                    {/* Certificate Summary */}
                    <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3 text-xs">
                        <div className="flex justify-between items-center border-b border-slate-200 pb-2">
                            <span className="text-slate-500">Document Type</span>
                            <span className="font-bold text-slate-900">{docData.title}</span>
                        </div>
                        <div className="flex justify-between items-center border-b border-slate-200 pb-2">
                            <span className="text-slate-500">Identity Holder</span>
                            <span className="font-semibold text-slate-900">{docData.holderName}</span>
                        </div>
                        <div className="flex justify-between items-center border-b border-slate-200 pb-2">
                            <span className="text-slate-500">Masked Identifier</span>
                            <span className="font-mono font-bold text-slate-900">{docData.maskedId}</span>
                        </div>
                        <div className="flex justify-between items-center border-b border-slate-200 pb-2">
                            <span className="text-slate-500">Verification Reference</span>
                            <span className="font-mono text-slate-700">{docData.referenceId || 'DL-UIDAI-2026-92819'}</span>
                        </div>
                        <div className="flex justify-between items-center border-b border-slate-200 pb-2">
                            <span className="text-slate-500">Verified Timestamp</span>
                            <span className="font-mono text-slate-700">{formattedDate}</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-slate-500">Digital Signer</span>
                            <span className="text-emerald-700 font-semibold">{docData.digitalSignature || 'NeGD / UIDAI Sub-CA'}</span>
                        </div>
                    </div>

                    {/* Security Notice */}
                    <div className="flex items-center gap-2 text-[11px] text-slate-500 bg-blue-50/50 p-2.5 rounded-lg border border-blue-100">
                        <Lock className="w-4 h-4 text-[#1E3A8A] shrink-0" />
                        <span>Stored in your encrypted vault. Shared only with your explicit loan application consents.</span>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center justify-end gap-3 pt-2">
                        <button
                            onClick={onClose}
                            className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 transition-colors"
                        >
                            Close
                        </button>
                        <button
                            onClick={handlePrint}
                            className="bg-[#1E3A8A] hover:bg-[#1e3470] text-white px-5 py-2.5 rounded-xl text-xs font-semibold transition-colors flex items-center gap-2 shadow-sm"
                        >
                            <Download className="w-4 h-4" />
                            <span>Download / Print Official PDF</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ViewCertificateModal;
