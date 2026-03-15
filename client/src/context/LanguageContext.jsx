import { createContext, useState, useContext } from 'react';

const LanguageContext = createContext();

export const useLanguage = () => useContext(LanguageContext);

const translations = {
    en: {
        about: "About",
        contact: "Contact",
        login: "Login",
        heroTitle: "Banking for the",
        heroTitleSpan: "Future",
        heroDesc: "Experience valid security, lightning-fast transactions, and a user interface designed for humans, not robots.",
        getStarted: "Get Started",
        learnMore: "Learn More",
        whyChoose: "Why Choose NovaBank?",
        secureGateway: "Secure Gateway",
        secureGatewayDesc: "Our RuPay and Razorpay integrations ensure your money is handled with the highest standard of encryption.",
        globalReach: "Global Reach",
        globalReachDesc: "Seamlessly convert currency from USD to INR using our real-time crypto-powered conversion tools.",
        mobileFirst: "Mobile First",
        mobileFirstDesc: "Register with your mobile number and enjoy OTP-verified transactions right from your pocket.",
        contactUs: "Contact Us",
        contactDesc: "Have questions? Our support team is here to help you 24/7.",
        helplineNumber: "Helpline Number",
        emailSupport: "Email Support",
        yourName: "Your Name",
        message: "Message",
        sendMessage: "Send Message",
        chatGreeting: "Hello! I am the NovaBank AI Assistant. How can I help you today?",
        chatPlaceholder: "Ask me anything about NovaBank...",
        thinking: "Thinking..."
    },
    hi: {
        about: "हमारे बारे में",
        contact: "संपर्क करें",
        login: "लॉग इन करें",
        heroTitle: "भविष्य के लिए",
        heroTitleSpan: "बैंकिंग",
        heroDesc: "वैध सुरक्षा, बिजली की तेजी से लेनदेन, और मनुष्यों के लिए डिज़ाइन किए गए उपयोगकर्ता इंटरफ़ेस का अनुभव करें, रोबोट के लिए नहीं।",
        getStarted: "शुरू करें",
        learnMore: "और जानें",
        whyChoose: "नोवाबैंक क्यों चुनें?",
        secureGateway: "सुरक्षित गेटवे",
        secureGatewayDesc: "हमारा RuPay और Razorpay एकीकरण सुनिश्चित करता है कि आपके पैसे को एन्क्रिप्शन के उच्चतम मानक के साथ संभाला जाए।",
        globalReach: "वैश्विक पहुंच",
        globalReachDesc: "हमारे रीयल-टाइम क्रिप्टो-पावर्ड रूपांतरण टूल का उपयोग करके USD से INR में मुद्रा को आसानी से बदलें।",
        mobileFirst: "मोबाइल प्रथम",
        mobileFirstDesc: "अपने मोबाइल नंबर के साथ रजिस्टर करें और अपनी जेब से सही OTP- सत्यापित लेनदेन का आनंद लें।",
        contactUs: "संपर्क करें",
        contactDesc: "कोई सवाल? हमारी सहायता टीम 24/7 आपकी मदद के लिए यहां है।",
        helplineNumber: "हेल्पलाइन नंबर",
        emailSupport: "ईमेल सहायता",
        yourName: "आपका नाम",
        message: "संदेश",
        sendMessage: "संदेश भेजें",
        chatGreeting: "नमस्ते! मैं नोवाबैंक एआई असिस्टेंट हूं। आज मैं आपकी कैसे मदद कर सकता हूं?",
        chatPlaceholder: "नोवाबैंक के बारे में मुझसे कुछ भी पूछें...",
        thinking: "सोच रहा हूँ..."
    },
    te: {
        about: "గురించి",
        contact: "సంప్రదించండి",
        login: "లాగిన్",
        heroTitle: "భవిష్యత్తు కోసం",
        heroTitleSpan: "బ్యాంకింగ్",
        heroDesc: "చెల్లుబాటు అయ్యే భద్రత, మెరుపు-వేగవంతమైన లావాదేవీలు మరియు రోబోట్‌ల కోసం కాకుండా మనుషుల కోసం రూపొందించిన వినియోగదారు ఇంటర్‌ఫేస్‌ను అనుభవించండి.",
        getStarted: "ప్రారంభించండి",
        learnMore: "మరింత తెలుసుకోండి",
        whyChoose: "నోవాబ్యాంక్‌ను ఎందుకు ఎంచుకోవాలి?",
        secureGateway: "సురక్షిత గేట్‌వే",
        secureGatewayDesc: "మా RuPay మరియు Razorpay ఇంటిగ్రేషన్‌లు మీ డబ్బు ఎన్‌క్రిప్షన్ యొక్క అత్యున్నత ప్రమాణంతో నిర్వహించబడుతుందని నిర్ధారిస్తాయి.",
        globalReach: "ప్రపంచ విస్తరణ",
        globalReachDesc: "మా రియల్-టైమ్ క్రిప్టో-ఆధారిత మార్పిడి సాధనాలను ఉపయోగించి USD నుండి INR కి కరెన్సీని సజావుగా మార్చండి.",
        mobileFirst: "మొబైల్ ఫస్ట్",
        mobileFirstDesc: "మీ మొబైల్ నంబర్‌తో నమోదు చేసుకోండి మరియు మీ జేబు నుండే OTP- ధృవీకరించబడిన లావాదేవీలను ఆస్వాదించండి.",
        contactUs: "మమ్మల్ని సంప్రదించండి",
        contactDesc: "ప్రశ్నలు ఉన్నాయా? మా మద్దతు బృందం మీకు 24/7 సహాయం చేయడానికి ఇక్కడ ఉంది.",
        helplineNumber: "హెల్ప్‌లైన్ నంబర్",
        emailSupport: "ఇమెయిల్ మద్దతు",
        yourName: "మీ పేరు",
        message: "సందేశం",
        sendMessage: "సందేశం పంపండి",
        chatGreeting: "హలో! నేను నోవాబ్యాంక్ AI అసిస్టెంట్. ఈ రోజు నేను మీకు ఎలా సహాయం చేయగలను?",
        chatPlaceholder: "నోవాబ్యాంక్ గురించి నన్ను ఏదైనా అడగండి...",
        thinking: "ఆలోచిస్తున్నాను..."
    },
    ta: {
        about: "பற்றி",
        contact: "தொடர்பு",
        login: "உள்நுழைய",
        heroTitle: "எதிர்காலத்திற்கான",
        heroTitleSpan: "வங்கி",
        heroDesc: "செல்லுபடியாகும் பாதுகாப்பு, மின்னல் வேக பரிவர்த்தனைகள் மற்றும் ரோபோக்களுக்காக அல்லாமல் மனிதர்களுக்காக வடிவமைக்கப்பட்ட பயனர் இடைமுகத்தை அனுபவிக்கவும்.",
        getStarted: "தொடங்குங்கள்",
        learnMore: "மேலும் அறிக",
        whyChoose: "நோவாபேங்கை ஏன் தேர்வு செய்ய வேண்டும்?",
        secureGateway: "பாதுகாப்பான நுழைவாயில்",
        secureGatewayDesc: "எங்கள் RuPay மற்றும் Razorpay ஒருங்கிணைப்புகள் உங்கள் பணம் மிக உயர்ந்த குறியாக்கத் தரத்துடன் கையாளப்படுவதை உறுதி செய்கின்றன.",
        globalReach: "உலகளாவிய ரீச்",
        globalReachDesc: "எங்கள் நிகழ்நேர கிரிப்டோ-இயங்கும் மாற்றும் கருவிகளைப் பயன்படுத்தி USD இலிருந்து INR க்கு நாணயத்தை மாற்றவும்.",
        mobileFirst: "மொபைல் முதல்",
        mobileFirstDesc: "உங்கள் மொபைல் எண்ணுடன் பதிவுசெய்து, உங்கள் பாக்கெட்டிலிருந்து OTP- சரிபார்க்கப்பட்ட பரிவர்த்தனைகளை அனுபவிக்கவும்.",
        contactUs: "எங்களை தொடர்பு கொள்ள",
        contactDesc: "கேள்விகள் உள்ளதா? எங்கள் ஆதரவு குழு உங்களுக்கு உதவ இங்கே உள்ளது 24/7.",
        helplineNumber: "உதவி எண்",
        emailSupport: "மின்னஞ்சல் ஆதரவு",
        yourName: "உங்கள் பெயர்",
        message: "செய்தி",
        sendMessage: "செய்தி அனுப்பவும்",
        chatGreeting: "வணக்கம்! நான் நோவாபேங்க் AI உதவியாளர். இன்று நான் உங்களுக்கு எப்படி உதவ முடியும்?",
        chatPlaceholder: "நோவாபேங்க் பற்றி என்னிடம் எதையும் கேளுங்கள்...",
        thinking: "யோசிக்கிறேன்..."
    },
    ml: {
        about: "കുറിച്ച്",
        contact: "ബന്ധപ്പെടുക",
        login: "ലോഗിൻ",
        heroTitle: "ഭാവിയിലേക്കുള്ള",
        heroTitleSpan: "ബാങ്കിംഗ്",
        heroDesc: "സാധുവായ സുരക്ഷ, മിന്നൽ വേഗത്തിലുള്ള ഇടപാടുകൾ, റോബോട്ടുകൾക്കല്ല, മനുഷ്യർക്കായി രൂപകൽപ്പന ചെയ്ത ഉപയോക്തൃ ഇന്റർഫേസ് എന്നിവ അനുഭവിക്കുക.",
        getStarted: "ആരംഭിക്കുക",
        learnMore: "കൂടുതൽ പഠിക്കുക",
        whyChoose: "നോവാബാങ്ക് തിരഞ്ഞെടുക്കുന്നത് എന്തുകൊണ്ട്?",
        secureGateway: "സുരക്ഷിത ഗേറ്റ്‌വേ",
        secureGatewayDesc: "ഞങ്ങളുടെ RuPay, Razorpay സംയോജനങ്ങൾ നിങ്ങളുടെ പണം എൻ‌ക്രിപ്ഷന്റെ ഏറ്റവും ഉയർന്ന നിലവാരത്തിൽ കൈകാര്യം ചെയ്യുന്നുവെന്ന് ഉറപ്പാക്കുന്നു.",
        globalReach: "ആഗോള എത്തിച്ചേരൽ",
        globalReachDesc: "ഞങ്ങളുടെ തത്സമയ ക്രിപ്‌റ്റോ-പവർ പരിവർത്തന ഉപകരണങ്ങൾ ഉപയോഗിച്ച് USD- ൽ നിന്ന് INR- ലേക്ക് കറൻസി പരിവർത്തനം ചെയ്യുക.",
        mobileFirst: "മൊബൈൽ ആദ്യം",
        mobileFirstDesc: "നിങ്ങളുടെ മൊബൈൽ നമ്പർ ഉപയോഗിച്ച് രജിസ്റ്റർ ചെയ്യുക, നിങ്ങളുടെ പോക്കറ്റിൽ നിന്ന് തന്നെ OTP- പരിശോധിച്ച ഇടപാടുകൾ ആസ്വദിക്കുക.",
        contactUs: "ഞങ്ങളെ ബന്ധപ്പെടുക",
        contactDesc: "ചോദ്യങ്ങളുണ്ടോ? നിങ്ങളെ സഹായിക്കാൻ ഞങ്ങളുടെ സപ്പോർട്ട് ടീം ഇവിടെയുണ്ട് 24/7.",
        helplineNumber: "ഹെൽപ്പ് ലൈൻ നമ്പർ",
        emailSupport: "ഇമെയിൽ പിന്തുണ",
        yourName: "നിങ്ങളുടെ പേര്",
        message: "സന്ദേശം",
        sendMessage: "സന്ദേശം അയയ്ക്കുക",
        chatGreeting: "ഹലോ! ഞാൻ നോവാബാങ്ക് AI അസിസ്റ്റന്റ്. ഇന്ന് എനിക്ക് നിങ്ങളെ എങ്ങനെ സഹായിക്കാനാകും?",
        chatPlaceholder: "നോവാബാങ്കിനെക്കുറിച്ച് എന്നോട് എന്തും ചോദിക്കുക...",
        thinking: "ചിന്തിക്കുന്നു..."
    },
    kn: {
        about: "ಬಗ್ಗೆ",
        contact: "ಸಂಪರ್ಕಿಸಿ",
        login: "ಲಾಗಿನ್",
        heroTitle: "ಭವಿಷ್ಯಕ್ಕಾಗಿ",
        heroTitleSpan: "ಬ್ಯಾಂಕಿಂಗ್",
        heroDesc: "ಮಾನ್ಯ ಭದ್ರತೆ, ಮಿಂಚಿನ ವೇಗದ ವಹಿವಾಟುಗಳು ಮತ್ತು ರೋಬೋಟ್‌ಗಳಿಗಲ್ಲ, ಮನುಷ್ಯರಿಗಾಗಿ ವಿನ್ಯಾಸಗೊಳಿಸಲಾದ ಬಳಕೆದಾರ ಇಂಟರ್ಫೇಸ್ ಅನ್ನು ಅನುಭವಿಸಿ.",
        getStarted: "ಪ್ರಾರಂಭಿಸಿ",
        learnMore: "ಇನ್ನಷ್ಟು ತಿಳಿಯಿರಿ",
        whyChoose: "ನೋವಾಬ್ಯಾಂಕ್ ಅನ್ನು ಏಕೆ ಆರಿಸಬೇಕು?",
        secureGateway: "ಸುರಕ್ಷಿತ ಗೇಟ್‌ವೇ",
        secureGatewayDesc: "ನಮ್ಮ RuPay ಮತ್ತು Razorpay ಏಕೀಕರಣಗಳು ನಿಮ್ಮ ಹಣವನ್ನು ಎನ್‌ಕ್ರಿಪ್ಶನ್‌ನ ಅತ್ಯುನ್ನತ ಗುಣಮಟ್ಟದೊಂದಿಗೆ ನಿರ್ವಹಿಸ ಲಾಗುತ್ತದೆ ಎಂದು ಖಚಿತಪಡಿಸುತ್ತದೆ.",
        globalReach: "ಜಾಗತಿಕ ತಲುಪು",
        globalReachDesc: "ನಮ್ಮ ನೈಜ-ಸಮಯದ ಕ್ರಿಪ್ಟೋ-ಚಾಲಿತ ಪರಿವರ್ತನೆ ಸಾಧನಗಳನ್ನು ಬಳಸಿಕೊಂಡು USD ನಿಂದ INR ಗೆ ಕರೆನ್ಸಿಯನ್ನು ಮನಬಂದಂತೆ ಪರಿವರ್ತಿಸಿ.",
        mobileFirst: "ಮೊಬೈಲ್ ಮೊದಲು",
        mobileFirstDesc: "ನಿಮ್ಮ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯೊಂದಿಗೆ ನೋಂದಾಯಿಸಿ ಮತ್ತು ನಿಮ್ಮ ಜೇಬಿನಿಂದಲೇ OTP- ಪರಿಶೀಲಿಸಿದ ವಹಿವಾಟುಗಳನ್ನು ಆನಂದಿಸಿ.",
        contactUs: "ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ",
        contactDesc: "ಪ್ರಶ್ನೆಗಳಿವೆಯೇ? ನಿಮಗೆ ಸಹಾಯ ಮಾಡಲು ನಮ್ಮ ಬೆಂಬಲ ತಂಡ ಇಲ್ಲಿದೆ 24/7.",
        helplineNumber: "ಸಹಾಯವಾಣಿ ಸಂಖ್ಯೆ",
        emailSupport: "ಇಮೇಲ್ ಬೆಂಬಲ",
        yourName: "ನಿಮ್ಮ ಹೆಸರು",
        message: "ಸಂದೇಶ",
        sendMessage: "ಸಂದೇಶ ಕಳುಹಿಸಿ",
        chatGreeting: "ನಮಸ್ಕಾರ! ನಾನು ನೋವಾಬ್ಯಾಂಕ್ ಎಐ ಸಹಾಯಕ. ಇಂದು ನಾನು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಲ್ಲೆ?",
        chatPlaceholder: "ನೋವಾಬ್ಯಾಂಕ್ ಬಗ್ಗೆ ನನ್ನನ್ನು ಏನಾದರೂ ಕೇಳಿ...",
        thinking: "ಯೋಚಿಸುತ್ತಿದ್ದೇನೆ..."
    }
};

export const LanguageProvider = ({ children }) => {
    const [currentLanguage, setCurrentLanguage] = useState('en');

    const t = (key) => {
        return translations[currentLanguage][key] || key;
    };

    const changeLanguage = (lang) => {
        if (translations[lang]) {
            setCurrentLanguage(lang);
        }
    };

    return (
        <LanguageContext.Provider value={{ currentLanguage, changeLanguage, t, languages: Object.keys(translations) }}>
            {children}
        </LanguageContext.Provider>
    );
};

export default LanguageContext;
