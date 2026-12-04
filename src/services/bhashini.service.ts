import axios from 'axios';
import { BhashiniTranslateRequest, BhashiniTranslateResponse } from '../types/api.types';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api/v1';

// Curated Indic legal and UI dictionary for instant offline/synchronous localization
export const INDIC_TRANSLATIONS: Record<string, Record<string, string>> = {
  hi: {
    'Legal Triage': 'कानूनी जांच',
    'Constitution & Laws': 'संविधान और कानून',
    'Architecture': 'सिस्टम संरचना',
    'Privacy Guarantee': 'गोपनीयता गारंटी',
    'Launch Triage': 'जांच शुरू करें',
    'Citizen Legal Triage & Automated Rights Navigator': 'नागरिक कानूनी सहायता और स्वचालित अधिकार नेविगेटर',
    'Know Your Legal Rights Instantly': 'अपने कानूनी अधिकार तुरंत जानें',
    'Start Free Legal Triage': 'मुफ़्त कानूनी जांच शुरू करें',
    'Voice Triage (Indic)': 'आवाज़ से जांच (भारतीय भाषा)',
    'Describe Your Legal Issue': 'अपनी कानूनी समस्या का विवरण दें',
    'Describe Your Legal Issue in Detail': 'अपनी कानूनी समस्या का पूरा विवरण लिखें',
    'Run Legal Triage Analysis': 'कानूनी विश्लेषण चलाएं',
    'Start Triage': 'कानूनी जांच शुरू करें',
    'Voice Input': 'आवाज़ द्वारा इनपुट',
    'Legal Sections': 'लागू कानूनी धाराएं',
    'Actionable Steps': 'उठाए जाने वाले कदम',
    'Draft Legal Notice': 'कानूनी नोटिस का प्रारूप बनाएं',
    'PII Protected': 'व्यक्तिगत डेटा पूर्णतः सुरक्षित',
    'Download Report': 'रिपोर्ट डाउनलोड करें'
  },
  ta: {
    'Legal Triage': 'சட்டப் பரிசோதனை',
    'Constitution & Laws': 'அரசியலமைப்பு & சட்டங்கள்',
    'Architecture': 'கணினி கட்டமைப்பு',
    'Privacy Guarantee': 'தனியுரிமை உத்தரவாதம்',
    'Launch Triage': 'பரிசோதனையை தொடங்கு',
    'Citizen Legal Triage & Automated Rights Navigator': 'குடிமக்கள் சட்ட உதவி மற்றும் தானியங்கி உரிமைகள் வழிகாட்டி',
    'Know Your Legal Rights Instantly': 'உங்கள் சட்ட உரிமைகளை உடனடியாக அறிந்து கொள்ளுங்கள்',
    'Start Free Legal Triage': 'இலவச சட்ட பரிசோதனையை தொடங்குங்கள்',
    'Voice Triage (Indic)': 'குரல் வழி சட்ட உதவி',
    'Describe Your Legal Issue': 'உங்கள் சட்டப் பிரச்சனையை விவரிக்கவும்',
    'Describe Your Legal Issue in Detail': 'உங்கள் சட்டப் பிரச்சனையை விரிவாக விவரிக்கவும்',
    'Run Legal Triage Analysis': 'சட்ட பகுப்பாய்வை இயக்கு',
    'Start Triage': 'சட்டப் பரிசோதனையைத் தொடங்குங்கள்',
    'Voice Input': 'குரல் உள்ளீடு',
    'Legal Sections': 'பொருந்தக்கூடிய சட்டப் பிரிவுகள்',
    'Actionable Steps': 'செயல்பட வேண்டிய படிகள்'
  },
  bn: {
    'Legal Triage': 'আইনি মূল্যায়ন',
    'Constitution & Laws': 'সংবিধান ও আইন',
    'Architecture': 'সিস্টেম আর্কিটেকচার',
    'Privacy Guarantee': 'গোপনীয়তা সুরক্ষা',
    'Launch Triage': 'মূল্যায়ন শুরু করুন',
    'Citizen Legal Triage & Automated Rights Navigator': 'নাগরিক আইনি সহায়তা ও অধিকার নির্দেশিকা',
    'Know Your Legal Rights Instantly': 'আপনার আইনি অধিকার অবিলম্বে জানুন',
    'Start Free Legal Triage': 'বিনামূল্যে আইনি মূল্যায়ন শুরু করুন',
    'Voice Triage (Indic)': 'ভয়েস ট্রায়াজ',
    'Describe Your Legal Issue': 'আপনার আইনি সমস্যা বর্ণনা করুন',
    'Describe Your Legal Issue in Detail': 'আপনার আইনি সমস্যা বিস্তারিত লিখুন',
    'Run Legal Triage Analysis': 'আইনি বিশ্লেষণ চালান',
    'Start Triage': 'আইনি মূল্যায়ন শুরু করুন',
    'Voice Input': 'ভয়েস ইনপুট'
  },
  te: {
    'Legal Triage': 'న్యాయ పరిశీలన',
    'Constitution & Laws': 'రాజ్యాంగం & చట్టాలు',
    'Architecture': 'సిస్టమ్ ఆర్కిటెక్చర్',
    'Privacy Guarantee': 'గోప్యతా హామీ',
    'Launch Triage': 'పరిశీలన ప్రారంభించు',
    'Citizen Legal Triage & Automated Rights Navigator': 'పౌర న్యాయ సహాయం మరియు హక్కుల మార్గదర్శి',
    'Know Your Legal Rights Instantly': 'మీ చట్టపరమైన హక్కులను తక్షణమే తెలుసుకోండి',
    'Start Free Legal Triage': 'ఉచిత న్యాయ పరిశీలన ప్రారంభించండి',
    'Voice Triage (Indic)': 'వాయిస్ ట్రయాజ్',
    'Describe Your Legal Issue': 'మీ న్యాయ సమస్యను వివరించండి',
    'Describe Your Legal Issue in Detail': 'మీ న్యాయ సమస్యను వివరంగా రాయండి',
    'Run Legal Triage Analysis': 'న్యాయ విశ్లేషణ ప్రారంభించు',
    'Start Triage': 'పరిశీలన ప్రారంభించండి'
  },
  mr: {
    'Legal Triage': 'कायदेशीर तपासणी',
    'Constitution & Laws': 'संविधान व कायदे',
    'Architecture': 'प्रणाली रचना',
    'Privacy Guarantee': 'गोपनीयता हमी',
    'Launch Triage': 'तपासणी सुरू करा',
    'Citizen Legal Triage & Automated Rights Navigator': 'नागरिक कायदेशीर सहाय्य आणि अधिकार मार्गदर्शक',
    'Know Your Legal Rights Instantly': 'तुमचे कायदेशीर अधिकार त्वरित जाणून घ्या',
    'Start Free Legal Triage': 'मोफत कायदेशीर तपासणी सुरू करा',
    'Voice Triage (Indic)': 'व्हॉइस तपासणी',
    'Describe Your Legal Issue': 'तुमची कायदेशीर समस्या सांगा',
    'Describe Your Legal Issue in Detail': 'तुमची कायदेशीर समस्या सविस्तर लिहा',
    'Run Legal Triage Analysis': 'कायदेशीर विश्लेषण चालवा',
    'Start Triage': 'तपासणी सुरू करा'
  },
  gu: {
    'Legal Triage': 'કાનૂની તપાસ',
    'Constitution & Laws': 'બંધારણ અને કાયદા',
    'Architecture': 'સિસ્ટમ આર્કિટેક્ચર',
    'Privacy Guarantee': 'ગોપનીયતા ગેરંટી',
    'Launch Triage': 'તપાસ શરૂ કરો',
    'Citizen Legal Triage & Automated Rights Navigator': 'નાગરિક કાનૂની સહાય અને અધિકાર માર્ગદર્શિકા',
    'Know Your Legal Rights Instantly': 'તમારા કાનૂની અધિકારો તરત જ જાણો',
    'Start Free Legal Triage': 'મફત કાનૂની તપાસ શરૂ કરો',
    'Voice Triage (Indic)': 'વૉઇસ તપાસ',
    'Describe Your Legal Issue': 'તમારી કાનૂની સમસ્યાનું વર્ણન કરો',
    'Describe Your Legal Issue in Detail': 'તમારી કાનૂની સમસ્યા વિગતવાર લખો',
    'Run Legal Triage Analysis': 'કાનૂની વિશ્લેષણ ચલાવો',
    'Start Triage': 'તપાસ શરૂ કરો'
  },
  kn: {
    'Legal Triage': 'ಕಾನೂನು ಪರಿಶೀಲನೆ',
    'Constitution & Laws': 'ಸಂವಿಧಾನ ಮತ್ತು ಕಾನೂನುಗಳು',
    'Architecture': 'ವ್ಯವಸ್ಥೆಯ ವಿನ್ಯಾಸ',
    'Privacy Guarantee': 'ಗೌಪ್ಯತಾ ಭರವಸೆ',
    'Launch Triage': 'ತನಿಖೆ ಪ್ರಾರಂಭಿಸಿ',
    'Citizen Legal Triage & Automated Rights Navigator': 'ನಾಗರಿಕ ಕಾನೂನು ನೆರವು ಮತ್ತು ಹಕ್ಕುಗಳ ಮಾರ್ಗದರ್ಶಿ',
    'Know Your Legal Rights Instantly': 'ನಿಮ್ಮ ಕಾನೂನು ಹಕ್ಕುಗಳನ್ನು ತಕ್ಷಣವೇ ತಿಳಿಯಿರಿ',
    'Start Free Legal Triage': 'ಉಚಿತ ಕಾನೂನು ಪರಿಶೀಲನೆ ಪ್ರಾರಂಭಿಸಿ',
    'Voice Triage (Indic)': 'ಧ್ವನಿ ಪರಿಶೀಲನೆ',
    'Describe Your Legal Issue': 'ನಿಮ್ಮ ಕಾನೂನು ಸಮಸ್ಯೆಯನ್ನು ವಿವರಿಸಿ',
    'Describe Your Legal Issue in Detail': 'ನಿಮ್ಮ ಕಾನೂನು ಸಮಸ್ಯೆಯನ್ನು ವಿವರವಾಗಿ ಬರೆಯಿರಿ',
    'Run Legal Triage Analysis': 'ಕಾನೂನು ವಿಶ್ಲೇಷಣೆ ನಡೆಸಿ',
    'Start Triage': 'ತನಿಖೆ ಪ್ರಾರಂಭಿಸಿ'
  }
};

export class BhashiniService {
  /**
   * Translate text via local Indic dictionary first, then backend /api/v1/translate proxy
   * (no Bhashini secrets exposed in client bundles).
   */
  public static async translateText(req: BhashiniTranslateRequest): Promise<BhashiniTranslateResponse> {
    if (req.targetLang === 'en' || req.targetLang === req.sourceLang) {
      return {
        translatedText: req.text,
        sourceLang: req.sourceLang,
        targetLang: req.targetLang,
        confidenceScore: 1.0
      };
    }

    if (INDIC_TRANSLATIONS[req.targetLang]?.[req.text]) {
      return {
        translatedText: INDIC_TRANSLATIONS[req.targetLang][req.text],
        sourceLang: req.sourceLang,
        targetLang: req.targetLang,
        confidenceScore: 0.98
      };
    }

    if (import.meta.env.VITE_USE_MOCK_ENGINE !== 'true') {
      try {
        const response = await axios.post<BhashiniTranslateResponse>(
          `${API_BASE_URL}/translate`,
          req,
          { timeout: 6000 }
        );
        if (response.data?.translatedText) {
          return response.data;
        }
      } catch (err) {
        console.warn('Translation proxy unreachable, returning source text:', err);
      }
    }

    return {
      translatedText: req.text,
      sourceLang: req.sourceLang,
      targetLang: req.targetLang,
      confidenceScore: 0.9
    };
  }
}
