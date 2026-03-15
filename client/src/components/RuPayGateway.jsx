import { useState } from 'react';

const RuPayGateway = ({ amount, onSuccess, onClose }) => {
    const [step, setStep] = useState(1); // 1: Card, 2: OTP, 3: Success
    const [cardDetails, setCardDetails] = useState({
        number: '',
        name: '',
        expiry: '',
        cvv: ''
    });
    const [otp, setOtp] = useState('');
    const [loading, setLoading] = useState(false);

    const handleCardChange = (e) => {
        setCardDetails({ ...cardDetails, [e.target.name]: e.target.value });
    };

    const submitCard = (e) => {
        e.preventDefault();
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            setStep(2);
        }, 1500);
    };

    const submitOtp = (e) => {
        e.preventDefault();
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            setStep(3);
            setTimeout(() => {
                onSuccess();
            }, 2000);
        }, 2000);
    };

    return (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 backdrop-blur-sm">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden relative">
                {/* Header */}
                <div className="bg-gradient-to-r from-orange-500 via-white to-green-500 h-2 absolute top-0 w-full"></div>
                <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                    <div className="flex items-center space-x-2">
                        <div className="bg-orange-500 text-white font-bold px-2 py-0.5 rounded text-xs">RuPay</div>
                        <span className="font-bold text-gray-700">SecurePay</span>
                    </div>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600">&times;</button>
                </div>

                <div className="p-8">
                    {/* Amount Display */}
                    <div className="text-center mb-8">
                        <p className="text-gray-500 text-sm">Total Amount</p>
                        <h2 className="text-4xl font-extrabold text-gray-800">₹{amount}</h2>
                    </div>

                    {step === 1 && (
                        <form onSubmit={submitCard} className="space-y-4">
                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Card Number</label>
                                <input
                                    type="text"
                                    name="number"
                                    maxLength="19"
                                    placeholder="0000 0000 0000 0000"
                                    value={cardDetails.number}
                                    onChange={handleCardChange}
                                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-orange-500 outline-none font-mono"
                                    required
                                />
                                <div className="absolute right-12 top-[165px]">
                                    <img src="https://upload.wikimedia.org/wikipedia/commons/c/cb/Rupay-Logo.png" className="h-4 opacity-50" alt="" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Card Holder Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    placeholder="JOHN DOE"
                                    value={cardDetails.name}
                                    onChange={handleCardChange}
                                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-orange-500 outline-none uppercase"
                                    required
                                />
                            </div>
                            <div className="flex gap-4">
                                <div className="w-1/2">
                                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Expiry</label>
                                    <input
                                        type="text"
                                        name="expiry"
                                        placeholder="MM/YY"
                                        maxLength="5"
                                        value={cardDetails.expiry}
                                        onChange={handleCardChange}
                                        className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-orange-500 outline-none text-center"
                                        required
                                    />
                                </div>
                                <div className="w-1/2">
                                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1">CVV</label>
                                    <input
                                        type="password"
                                        name="cvv"
                                        placeholder="•••"
                                        maxLength="3"
                                        value={cardDetails.cvv}
                                        onChange={handleCardChange}
                                        className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-orange-500 outline-none text-center"
                                        required
                                    />
                                </div>
                            </div>
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 rounded-lg shadow-lg flex justify-center items-center transition"
                            >
                                {loading ? <span className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full mr-2"></span> : 'Pay Now'}
                            </button>
                        </form>
                    )}

                    {step === 2 && (
                        <form onSubmit={submitOtp} className="space-y-6 text-center">
                            <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
                                <p className="text-sm text-blue-800">OTP sent to mobile ending in **89</p>
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Enter One Time Password</label>
                                <input
                                    type="text"
                                    maxLength="6"
                                    value={otp}
                                    onChange={(e) => setOtp(e.target.value)}
                                    className="w-2/3 border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-orange-500 outline-none text-center text-2xl tracking-widest font-mono"
                                    autoFocus
                                />
                            </div>
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-lg shadow-lg flex justify-center items-center transition"
                            >
                                {loading ? 'Verifying...' : 'Submit OTP'}
                            </button>
                            <button type="button" className="text-sm text-gray-500 hover:text-orange-600">Resend OTP</button>
                        </form>
                    )}

                    {step === 3 && (
                        <div className="text-center py-8">
                            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                                </svg>
                            </div>
                            <h3 className="text-2xl font-bold text-gray-800 mb-2">Payment Successful!</h3>
                            <p className="text-gray-500">Redirecting to merchant...</p>
                        </div>
                    )}
                </div>

                <div className="bg-gray-50 p-4 border-t border-gray-100 flex justify-center space-x-4 grayscale opacity-50">
                    <span className="font-bold text-xs text-gray-400">Powered by</span>
                    <div className="font-bold text-gray-600 text-xs italic">NPCI</div>
                </div>
            </div>
        </div>
    );
};

export default RuPayGateway;
