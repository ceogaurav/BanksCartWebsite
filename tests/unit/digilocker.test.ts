import { describe, it, expect } from 'vitest';
import {
    validateAadhaarVerhoeff,
    validatePanFormat,
    initiateDigiLockerSession,
    verifyDigiLockerOtp
} from '../../src/services/digilockerService';

describe('DigiLocker & Regulatory Verification Service', () => {
    describe('UIDAI Verhoeff Checksum Algorithm', () => {
        it('validates genuine Verhoeff checksums on Aadhaar format', () => {
            // Valid sample Aadhaar test vectors conforming to Verhoeff algorithm
            // (e.g. 2938 1234 5674, 9999 4105 7058)
            expect(validateAadhaarVerhoeff('999941057058')).toBe(true);
            expect(validateAadhaarVerhoeff('9999 4105 7058')).toBe(true);
        });

        it('rejects mistyped numbers with incorrect checksum digits', () => {
            // Single transposed or altered digit fails Verhoeff check
            expect(validateAadhaarVerhoeff('999941057059')).toBe(false);
            expect(validateAadhaarVerhoeff('123456789012')).toBe(false);
        });

        it('rejects invalid length and repetitive dummy strings', () => {
            expect(validateAadhaarVerhoeff('123')).toBe(false);
            expect(validateAadhaarVerhoeff('000000000000')).toBe(false);
            expect(validateAadhaarVerhoeff('111111111111')).toBe(false);
            expect(validateAadhaarVerhoeff('abcdefghijkl')).toBe(false);
        });
    });

    describe('PAN Card Format Validation', () => {
        it('accepts valid 10-character alphanumeric PAN strings', () => {
            expect(validatePanFormat('ABCDE1234F')).toBe(true);
            expect(validatePanFormat('BKCPG9876Z')).toBe(true);
            expect(validatePanFormat('abcde1234f')).toBe(true); // normalizes lowercase
        });

        it('rejects malformed PAN formats', () => {
            expect(validatePanFormat('12345ABCDE')).toBe(false);
            expect(validatePanFormat('ABCDE12345')).toBe(false);
            expect(validatePanFormat('ABCD12345F')).toBe(false);
            expect(validatePanFormat('ABCDE123F')).toBe(false);
        });
    });

    describe('DigiLocker Session & OTP Workflow', () => {
        it('requires explicit DPDP Act statutory user consent to initiate session', async () => {
            await expect(initiateDigiLockerSession('999941057058', false)).rejects.toThrow(
                /Consent Required/
            );
        });

        it('initiates an OTP session when 12 digits and consent are provided', async () => {
            const session = await initiateDigiLockerSession('999941057058', true, '9876543210');
            expect(session.success).toBe(true);
            expect(session.sessionId).toContain('DL-');
            expect(session.maskedMobile).toContain('3210');
            expect(session.resendAvailableInSeconds).toBe(30);
        });

        it('verifies 6-digit OTP and generates UIDAI-certified dossier with masked UID', async () => {
            const verification = await verifyDigiLockerOtp('DL-TEST-SESSION', '123456', '999941057058', {
                fullName: 'Rajesh Kumar',
                gender: 'Male',
                dob: '15/06/1988',
                state: 'Delhi',
                pinCode: '110001'
            });

            expect(verification.success).toBe(true);
            expect(verification.status).toBe('verified');
            expect(verification.holderDetails.fullName).toBe('Rajesh Kumar');
            expect(verification.holderDetails.maskedUid).toBe('•••• •••• 7058');
            expect(verification.digitalSignature).toContain('NeGD');
            expect(verification.referenceId).toContain('DL-EKYC-');
            expect(verification.rawXmlToken).toContain('XXXXXXXX7058');
        });
    });
});
