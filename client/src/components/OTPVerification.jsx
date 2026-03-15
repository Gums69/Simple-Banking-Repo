import { useState } from 'react';

const OTPVerification = ({ onSuccess, onClose, mobileNumber, amount }) => {
    const [otp, setOtp] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (otp.length !== 6) {
            setError('Please enter a valid 6-digit OTP');
            return;
        }

        setLoading(true);
        try {
            await onSuccess(otp); // Pass OTP to parent handler
            // Parent will close modal on success
        } catch (err) {
            setError(err.response?.data?.msg || 'Verification failed');
            setLoading(false);
        }
    };

    const handleResend = async () => {
        // Implement resend logic if provided
        // For now just console log
        console.log("Resend OTP requested");
    };

    return (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 backdrop-blur-sm">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-sm overflow-hidden relative animate-fade-in-up">
                <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-4 flex justify-between items-center text-white">
                    <h3 className="font-bold text-lg">Verify Transaction</h3>
                    <button onClick={onClose} className="text-white/80 hover:text-white">&times;</button>
                </div>

                <div className="p-6">
                    <div className="text-center mb-6">
                        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                            <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"></path></svg>
                        </div>
                        <p className="text-gray-600 text-sm">
                            Enter the OTP sent to <span className="font-mono font-bold text-gray-800">*****{mobileNumber ? mobileNumber.slice(-3) : '***'}</span>
                        </p>
                        <p className="text-xs text-gray-500 mt-1">Amount: <span className="font-bold text-gray-700">₹{amount}</span></p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <input
                                type="text"
                                maxLength="6"
                                value={otp}
                                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                                className="w-full text-center text-3xl font-mono tracking-[0.5em] py-3 border-b-2 border-gray-300 focus:border-blue-600 outline-none transition-colors"
                                placeholder="••••••"
                                autoFocus
                            />
                        </div>

                        {error && <p className="text-red-500 text-xs text-center">{error}</p>}

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg shadow-md flex justify-center items-center transition duration-300"
                        >
                            {loading ? (
                                <>
                                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                                    Verifying...
                                </>
                            ) : 'Verify & Proceed'}
                        </button>
                    </form>

                    <div className="mt-4 text-center">
                        <button type="button" onClick={handleResend} className="text-xs text-blue-500 hover:underline">Resend OTP</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OTPVerification;
