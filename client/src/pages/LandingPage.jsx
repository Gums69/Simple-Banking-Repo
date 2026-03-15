import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';


const LandingPage = () => {
    const { t, changeLanguage, currentLanguage, languages } = useLanguage();
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        setIsVisible(true);
    }, []);

    const [messages, setMessages] = useState([
        { role: 'model', text: 'Hello! I am the NovaBank AI Assistant. How can I help you today?' }
    ]);
    const [newMessage, setNewMessage] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSendMessage = async (e) => {
        e.preventDefault();
        if (!newMessage.trim()) return;

        const userMessage = { role: 'user', text: newMessage };
        setMessages(prev => [...prev, userMessage]);
        setNewMessage('');
        setLoading(true);

        try {
            // Updated to use the correct backend port if running locally, or relative path if proxied
            // Assuming the server runs on port 5000 and client on 5173
            const response = await import('axios').then(module => module.default.post('http://localhost:5000/api/chat', { message: userMessage.text }));
            const aiMessage = { role: 'model', text: response.data.reply };
            setMessages(prev => [...prev, aiMessage]);
        } catch (error) {
            console.error('Error sending message:', error);
            const errorMessage = { role: 'model', text: 'Sorry, I am having trouble connecting to the server right now.' };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-900 text-white font-sans overflow-x-hidden">
            {/* Navbar */}
            <nav className="flex justify-between items-center p-6 md:px-12 fixed w-full z-50 bg-gray-900/80 backdrop-blur-md border-b border-gray-800">
                <div className="text-2xl font-extrabold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
                    NovaBank
                </div>
                <div className="space-x-6 hidden md:flex items-center">
                    <a href="#about" className="hover:text-blue-400 transition">{t('about')}</a>
                    <a href="#contact" className="hover:text-blue-400 transition">{t('contact')}</a>
                    <select
                        className="bg-gray-800 text-white border border-gray-700 rounded px-2 py-1 focus:outline-none focus:border-blue-500"
                        onChange={(e) => changeLanguage(e.target.value)}
                        value={currentLanguage}
                    >
                        <option value="en">English</option>
                        <option value="hi">हिंदी</option>
                        <option value="te">తెలుగు</option>
                        <option value="ta">தமிழ்</option>
                        <option value="ml">മലയാളം</option>
                        <option value="kn">ಕನ್ನಡ</option>
                    </select>
                </div>
                <div>
                    <Link to="/login" className="px-6 py-2 rounded-full border border-blue-500 text-blue-400 hover:bg-blue-500 hover:text-white transition duration-300 font-bold">
                        {t('login')}
                    </Link>
                </div>
            </nav>

            {/* Hero Section */}
            <header className="relative h-screen flex items-center justify-center text-center overflow-hidden">
                {/* Background Blobs */}
                <div className="absolute top-0 left-0 w-96 h-96 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
                <div className="absolute top-0 right-0 w-96 h-96 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
                <div className="absolute -bottom-8 left-20 w-96 h-96 bg-emerald-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>

                <div className={`relative z-10 p-6 transition-all duration-1000 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                    <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
                        {t('heroTitle')} <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">{t('heroTitleSpan')}</span>
                    </h1>
                    <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
                        {t('heroDesc')}
                    </p>
                    <div className="flex flex-col md:flex-row gap-4 justify-center">
                        <Link to="/register" className="px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-500 rounded-full font-bold text-lg hover:shadow-lg hover:shadow-blue-500/50 transition transform hover:scale-105">
                            {t('getStarted')}
                        </Link>
                        <a href="#about" className="px-8 py-4 bg-gray-800 rounded-full font-bold text-lg hover:bg-gray-700 transition">
                            {t('learnMore')}
                        </a>
                    </div>
                </div>
            </header>

            {/* About Section */}
            <section id="about" className="py-24 bg-gray-800 relative">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-5xl font-bold mb-4">{t('whyChoose')}</h2>
                        <div className="w-20 h-1 bg-blue-500 mx-auto rounded"></div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        {/* Feature 1 */}
                        <div className="bg-gray-900 p-8 rounded-2xl shadow-xl hover:-translate-y-2 transition duration-300 border border-gray-700">
                            <div className="w-14 h-14 bg-blue-900/50 rounded-xl flex items-center justify-center mb-6 text-blue-400">
                                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
                            </div>
                            <h3 className="text-xl font-bold mb-4">{t('secureGateway')}</h3>
                            <p className="text-gray-400 leading-relaxed">
                                {t('secureGatewayDesc')}
                            </p>
                        </div>

                        {/* Feature 2 */}
                        <div className="bg-gray-900 p-8 rounded-2xl shadow-xl hover:-translate-y-2 transition duration-300 border border-gray-700">
                            <div className="w-14 h-14 bg-purple-900/50 rounded-xl flex items-center justify-center mb-6 text-purple-400">
                                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path></svg>
                            </div>
                            <h3 className="text-xl font-bold mb-4">{t('globalReach')}</h3>
                            <p className="text-gray-400 leading-relaxed">
                                {t('globalReachDesc')}
                            </p>
                        </div>

                        {/* Feature 3 */}
                        <div className="bg-gray-900 p-8 rounded-2xl shadow-xl hover:-translate-y-2 transition duration-300 border border-gray-700">
                            <div className="w-14 h-14 bg-emerald-900/50 rounded-xl flex items-center justify-center mb-6 text-emerald-400">
                                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"></path></svg>
                            </div>
                            <h3 className="text-xl font-bold mb-4">{t('mobileFirst')}</h3>
                            <p className="text-gray-400 leading-relaxed">
                                {t('mobileFirstDesc')}
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact & Helpline Section */}
            <section id="contact" className="py-24 bg-gradient-to-b from-gray-900 to-black">
                <div className="container mx-auto px-6">
                    <div className="max-w-4xl mx-auto bg-gray-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row">
                        <div className="p-10 md:w-1/2 bg-blue-600 relative overflow-hidden">
                            <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-blue-500 rounded-full opacity-50 blur-xl"></div>
                            <h3 className="text-3xl font-bold mb-6">{t('contactUs')}</h3>
                            <p className="text-blue-100 mb-8">
                                {t('contactDesc')}
                            </p>
                            <div className="space-y-4">
                                <div className="flex items-center space-x-4">
                                    <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                                    </div>
                                    <div>
                                        <p className="text-xs text-blue-200 uppercase font-bold">{t('helplineNumber')}</p>
                                        <p className="font-mono text-xl font-bold">0188-6688-2244</p>
                                    </div>
                                </div>
                                <div className="flex items-center space-x-4">
                                    <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                                    </div>
                                    <div>
                                        <p className="text-xs text-blue-200 uppercase font-bold">{t('emailSupport')}</p>
                                        <p className="font-mono text-lg">support@novabank.com</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="md:w-1/2 bg-gray-900 flex flex-col h-[600px] border-l border-gray-700">
                            <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
                                {messages.map((msg, index) => (
                                    <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                        <div className={`max-w-[80%] p-3 rounded-2xl ${msg.role === 'user' ? 'bg-blue-600 text-white rounded-br-none' : 'bg-gray-700 text-gray-200 rounded-bl-none'}`}>
                                            {msg.text}
                                        </div>
                                    </div>
                                ))}
                                {loading && (
                                    <div className="flex justify-start">
                                        <div className="bg-gray-700 text-gray-200 p-3 rounded-2xl rounded-bl-none animate-pulse">
                                            Thinking...
                                        </div>
                                    </div>
                                )}
                            </div>
                            <form onSubmit={handleSendMessage} className="p-4 bg-gray-800 relative">
                                <input
                                    type="text"
                                    className="w-full bg-gray-700 border border-gray-600 rounded-full px-6 py-4 text-white focus:outline-none focus:border-blue-500 transition pr-12"
                                    placeholder="Ask me anything..."
                                    value={newMessage}
                                    onChange={(e) => setNewMessage(e.target.value)}
                                />
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="absolute right-6 top-6 p-2 bg-blue-600 rounded-full text-white hover:bg-blue-500 transition disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path></svg>
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-8 bg-black text-center text-gray-600 text-sm">
                <p>&copy; 2026 NovaBank Systems. All rights reserved.</p>
                <div className="mt-2 space-x-4">
                    <a href="#" className="hover:text-white transition">Privacy Policy</a>
                    <a href="#" className="hover:text-white transition">Terms of Service</a>
                </div>
            </footer>

            <style>{`
                @keyframes blob {
                    0% { transform: translate(0px, 0px) scale(1); }
                    33% { transform: translate(30px, -50px) scale(1.1); }
                    66% { transform: translate(-20px, 20px) scale(0.9); }
                    100% { transform: translate(0px, 0px) scale(1); }
                }
                .animate-blob {
                    animation: blob 7s infinite;
                }
                .animation-delay-2000 {
                    animation-delay: 2s;
                }
                .animation-delay-4000 {
                    animation-delay: 4s;
                }
            `}</style>
        </div>
    );
};

export default LandingPage;
