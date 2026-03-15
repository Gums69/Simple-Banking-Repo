import { useState, useEffect, useContext } from 'react';
import AuthContext from '../context/AuthContext';
import api from '../utils/api';

import RuPayGateway from '../components/RuPayGateway';
import OTPVerification from '../components/OTPVerification';

const Dashboard = () => {
    const { user } = useContext(AuthContext);
    const [balance, setBalance] = useState(0);
    const [transactions, setTransactions] = useState([]);
    const [activeTab, setActiveTab] = useState('overview'); // overview, deposit, withdraw, transfer
    const [amount, setAmount] = useState('');
    const [recipientAccount, setRecipientAccount] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [showDepositModal, setShowDepositModal] = useState(false);
    const [showWithdrawModal, setShowWithdrawModal] = useState(false);
    const [showTransferOTP, setShowTransferOTP] = useState(false);

    const fetchData = async () => {
        try {
            const userRes = await api.get('/auth/user');
            setBalance(userRes.data.balance);
            const historyRes = await api.get('/banking/history');
            setTransactions(historyRes.data);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        if (user) {
            fetchData();
        }
    }, [user]);

    const handleTransaction = async (type) => {
        setError('');
        setMessage('');

        if (!amount || isNaN(amount) || Number(amount) <= 0) {
            setError('Please enter a valid amount');
            return;
        }

        if (type === 'deposit') {
            setShowDepositModal(true);
        } else if (type === 'withdraw') {
            if (Number(amount) > balance) {
                setError('Insufficient balance');
                return;
            }
            setShowWithdrawModal(true);
        } else if (type === 'transfer') {
            if (Number(amount) > balance) {
                setError('Insufficient balance');
                return;
            }
            if (!recipientAccount) {
                setError('Please enter recipient account number');
                return;
            }
            // Send OTP before showing modal
            try {
                await api.post('/banking/send-otp');
                setShowTransferOTP(true);
            } catch (err) {
                setError(err.response?.data?.msg || 'Failed to send OTP');
            }
        }
    };

    const processTransaction = async (type, otp = null) => {
        try {
            let res;
            if (type === 'deposit') {
                res = await api.post('/banking/deposit', { amount });
                setShowDepositModal(false);
            } else if (type === 'withdraw') {
                // For withdraw, we might want to use the OTP too, but for now let's keep it as is or update it if needed. 
                // The previous code didn't pass OTP to backend for withdraw, but the UI had OTPVerification. 
                // Let's assume the previous OTPVerification for withdraw was just a mock on frontend. 
                // If we want to secure withdraw too, we should update backend for withdraw as well. 
                // For this task, we focus on transfer as requested.
                // But wait, the existing OTPVerification was calling processTransaction('withdraw').
                // Let's leave withdraw as is for now, or maybe the user wants real OTP for withdraw too? 
                // The prompt said "when you are transfering the money".
                // So I will stick to transfer.
                res = await api.post('/banking/withdraw', { amount });
                setShowWithdrawModal(false);
            } else if (type === 'transfer') {
                if (!otp) throw new Error("OTP is required");
                res = await api.post('/banking/transfer', { amount, accountNumber: recipientAccount, otp });
                setShowTransferOTP(false);
            }
            setMessage(res.data.msg);
            setAmount('');
            setRecipientAccount('');
            fetchData();
            setTimeout(() => {
                setMessage('');
                if (type !== 'transfer') setActiveTab('overview');
            }, 3000);
        } catch (err) {
            setError(err.response?.data?.msg || 'Transaction failed');
            setShowDepositModal(false);
            setShowWithdrawModal(false);
            setShowTransferOTP(false);
            throw err; // Re-throw to be caught by OTP component
        }
    };

    return (
        <div className="container mx-auto p-6">
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-8 text-white shadow-xl mb-8">
                <div className="flex flex-col md:flex-row justify-between items-center">
                    <div>
                        <h1 className="text-3xl font-bold mb-2">Hello, {user?.name}</h1>
                        <p className="opacity-80">Account Number: <span className="font-mono bg-white/20 px-2 py-1 rounded">{user?.accountNumber}</span></p>
                    </div>
                    <div className="mt-6 md:mt-0 text-right">
                        <p className="text-sm opacity-80 uppercase tracking-wide">Available Balance</p>
                        <h2 className="text-4xl font-extrabold">₹{balance.toFixed(2)}</h2>
                    </div>
                </div>
            </div>

            {/* Actions Tabs */}
            <div className="flex space-x-4 mb-6 overflow-x-auto pb-2">
                {['overview', 'deposit', 'withdraw', 'transfer', 'history'].map(tab => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 shadow-sm whitespace-nowrap ${activeTab === tab
                            ? 'bg-blue-600 text-white transform scale-105'
                            : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                            }`}
                    >
                        {tab.charAt(0).toUpperCase() + tab.slice(1)}
                    </button>
                ))}
            </div>

            {/* Content Area */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Action Area */}
                <div className="lg:col-span-2 space-y-6">
                    {message && <div className="bg-green-100 text-green-700 p-4 rounded-lg">{message}</div>}
                    {error && <div className="bg-red-100 text-red-700 p-4 rounded-lg">{error}</div>}

                    {activeTab === 'overview' && (
                        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                            <h3 className="text-xl font-bold text-gray-800 mb-6">Account Details</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="p-4 bg-gray-50 rounded-lg">
                                    <p className="text-sm text-gray-500 mb-1">Full Name</p>
                                    <p className="font-semibold text-gray-800 text-lg">{user?.name}</p>
                                </div>
                                <div className="p-4 bg-gray-50 rounded-lg">
                                    <p className="text-sm text-gray-500 mb-1">Email Address</p>
                                    <p className="font-semibold text-gray-800 text-lg">{user?.email}</p>
                                </div>
                                <div className="p-4 bg-gray-50 rounded-lg">
                                    <p className="text-sm text-gray-500 mb-1">Phone Number</p>
                                    <p className="font-semibold text-gray-800 text-lg">{user?.phoneNumber}</p>
                                </div>
                                <div className="p-4 bg-gray-50 rounded-lg">
                                    <p className="text-sm text-gray-500 mb-1">Account Type</p>
                                    <p className="font-semibold text-gray-800 text-lg capitalize">{user?.role}</p>
                                </div>
                            </div>
                        </div>
                    )}

                    {(activeTab === 'deposit' || activeTab === 'withdraw') && (
                        <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100 max-w-lg mx-auto">
                            <h3 className="text-2xl font-bold text-gray-800 mb-6">{activeTab === 'deposit' ? 'Add Funds' : 'Withdraw Funds'}</h3>
                            <div className="mb-6">
                                <label className="block text-sm font-medium text-gray-700 mb-2">Amount</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <span className="text-gray-500 font-bold">₹</span>
                                    </div>
                                    <input
                                        type="number"
                                        value={amount}
                                        onChange={(e) => setAmount(e.target.value)}
                                        className="pl-8 w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none text-lg"
                                        placeholder="0.00"
                                    />
                                </div>
                            </div>
                            <button
                                onClick={() => handleTransaction(activeTab)}
                                className={`w-full py-3 rounded-lg text-white font-bold shadow-md transition transform hover:scale-[1.02] ${activeTab === 'deposit' ? 'bg-green-600 hover:bg-green-700' : 'bg-red-600 hover:bg-red-700'
                                    }`}
                            >
                                {activeTab === 'deposit' ? 'Deposit Now' : 'Withdraw Now'}
                            </button>
                        </div>
                    )}

                    {activeTab === 'transfer' && (
                        <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100 max-w-lg mx-auto">
                            <h3 className="text-2xl font-bold text-gray-800 mb-6">Transfer Money</h3>
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Recipient Account Number</label>
                                    <input
                                        type="text"
                                        value={recipientAccount}
                                        onChange={(e) => setRecipientAccount(e.target.value)}
                                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none"
                                        placeholder="Enter 10-digit account number"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Amount</label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                            <span className="text-gray-500 font-bold">₹</span>
                                        </div>
                                        <input
                                            type="number"
                                            value={amount}
                                            onChange={(e) => setAmount(e.target.value)}
                                            className="pl-8 w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none text-lg"
                                            placeholder="0.00"
                                        />
                                    </div>
                                </div>
                            </div>
                            <button
                                onClick={() => handleTransaction('transfer')}
                                className="w-full mt-8 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg shadow-md transition transform hover:scale-[1.02]"
                            >
                                Send Money
                            </button>
                        </div>
                    )}

                    {activeTab === 'history' && (
                        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                            <h3 className="text-xl font-bold text-gray-800 mb-4">Full Transaction History</h3>
                            {transactions.length === 0 ? (
                                <p className="text-gray-500">No transactions found.</p>
                            ) : (
                                <div className="overflow-x-auto">
                                    <table className="w-full">
                                        <thead>
                                            <tr className="border-b border-gray-100">
                                                <th className="text-left py-3 text-gray-500 font-medium">Type</th>
                                                <th className="text-left py-3 text-gray-500 font-medium">Details</th>
                                                <th className="text-right py-3 text-gray-500 font-medium">Amount</th>
                                                <th className="text-right py-3 text-gray-500 font-medium">Date</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {transactions.map(tx => (
                                                <tr key={tx._id} className="border-b border-gray-50 hover:bg-gray-50 transition">
                                                    <td className="py-4">
                                                        <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${tx.type === 'deposit' ? 'bg-green-100 text-green-700' :
                                                            tx.type === 'withdraw' ? 'bg-red-100 text-red-700' :
                                                                'bg-blue-100 text-blue-700'
                                                            }`}>
                                                            {tx.type}
                                                        </span>
                                                    </td>
                                                    <td className="py-4 text-gray-600">
                                                        {tx.type === 'transfer' ? (
                                                            tx.sender._id === user._id ? `To: ${tx.receiver.name}` : `From: ${tx.sender.name}`
                                                        ) : '-'}
                                                    </td>
                                                    <td className={`py-4 text-right font-bold ${(tx.type === 'deposit' || (tx.type === 'transfer' && tx.receiver._id === user._id))
                                                        ? 'text-green-600'
                                                        : 'text-red-600'
                                                        }`}>
                                                        {(tx.type === 'deposit' || (tx.type === 'transfer' && tx.receiver._id === user._id)) ? '+' : '-'}₹{tx.amount.toFixed(2)}
                                                    </td>
                                                    <td className="py-4 text-right text-sm text-gray-400">
                                                        {new Date(tx.date).toLocaleDateString()}
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </div>
                    )}
                </div>

                {/* Right Sidebar - Quick Stats or Info */}
                <div className="space-y-6">
                    <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl shadow-lg p-6 text-white">
                        <h4 className="text-lg font-bold mb-4">Your Card</h4>
                        <div className="h-40 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 p-4 flex flex-col justify-between relative overflow-hidden">
                            <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 rounded-full bg-white/20 blur-xl"></div>
                            <div className="flex justify-between items-start">
                                <span className="font-bold tracking-widest text-lg">NovaBank</span>
                                <span className="text-xs bg-white/20 px-2 py-1 rounded">DEBIT</span>
                            </div>
                            <div>
                                <p className="font-mono text-lg tracking-wider mb-1">**** **** **** {user?.accountNumber?.slice(-4)}</p>
                                <div className="flex justify-between items-end">
                                    <div>
                                        <p className="text-[10px] opacity-75">CARD HOLDER</p>
                                        <p className="text-sm font-medium uppercase">{user?.name}</p>
                                    </div>
                                    <div className="flex flex-col items-center">
                                        <div className="w-8 h-8 rounded-full bg-red-500/80 -mr-3"></div>
                                        <div className="w-8 h-8 rounded-full bg-yellow-500/80"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>


            {/* Modals */}
            {
                showDepositModal && (
                    <RuPayGateway
                        amount={amount}
                        onSuccess={() => processTransaction('deposit')}
                        onClose={() => setShowDepositModal(false)}
                    />
                )
            }

            {
                showWithdrawModal && (
                    <OTPVerification
                        amount={amount}
                        mobileNumber={user?.phoneNumber}
                        onSuccess={() => processTransaction('withdraw')} // Keeping existing mock flow for withdraw for now unless requested
                        onClose={() => setShowWithdrawModal(false)}
                    />
                )
            }

            {
                showTransferOTP && (
                    <OTPVerification
                        amount={amount}
                        mobileNumber={user?.phoneNumber}
                        onSuccess={(otp) => processTransaction('transfer', otp)}
                        onClose={() => setShowTransferOTP(false)}
                    />
                )
            }
        </div>
    );
};

export default Dashboard;
