/**
 * ================================================================================
 * MandiDirect — Complete Single-File React Frontend (All 16 Modules Combined)
 * ================================================================================
 * Drop into any React + Vite + Tailwind project (e.g. as src/App.jsx) alongside
 * mandidirect_frontend.css (imported in src/main.jsx) and install:
 *   npm install react react-dom lucide-react recharts leaflet socket.io-client
 *
 * Set backend API URL in .env:
 *   VITE_API_URL=http://localhost:8000
 * ================================================================================
 */

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { io } from 'socket.io-client';
import L from 'leaflet';
import {
  Area,
  CartesianGrid,
  ComposedChart,
  Legend,
  Line,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts';
import {
  AlertTriangle,
  ArrowLeft,
  Award,
  BarChart3,
  Bell,
  Bot,
  Brain,
  Building2,
  CalendarClock,
  Camera,
  CheckCircle,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  CloudRain,
  Copy,
  Cpu,
  CreditCard,
  ExternalLink,
  Filter,
  Flag,
  Gavel,
  Globe,
  History,
  KeyRound,
  Landmark,
  Leaf,
  Loader2,
  Lock,
  LogOut,
  MapPin,
  Menu,
  MessageSquare,
  Mic,
  MicOff,
  Package,
  Phone,
  PhoneCall,
  PhoneIncoming,
  PhoneOff,
  Plus,
  PlusCircle,
  Printer,
  QrCode,
  Radar,
  Radio,
  Receipt,
  RotateCcw,
  Scale,
  Search,
  Send,
  ShieldAlert,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Snowflake,
  Sparkles,
  Sprout,
  Star,
  Stethoscope,
  Tag,
  Thermometer,
  ThumbsUp,
  TrendingUp,
  Truck,
  Upload,
  UserCheck,
  Users,
  Volume2,
  VolumeX,
  Wallet,
  X,
  XCircle
} from 'lucide-react';

// ==============================================================================
// SECTION: i18n.js
// ==============================================================================
/**
 * MandiDirect — Complete 22 Constitutionally Scheduled Indian Languages + English Localization
 * Covers: Assamese (as), Bengali (bn), Bodo (brx), Dogri (doi), Gujarati (gu), Hindi (hi),
 * Kannada (kn), Kashmiri (ks), Konkani (kok), Maithili (mai), Malayalam (ml), Manipuri (mni),
 * Marathi (mr), Nepali (ne), Odia (or), Punjabi (pa), Sanskrit (sa), Santali (sat),
 * Sindhi (sd), Tamil (ta), Telugu (te), Urdu (ur), plus English (en).
 */

const TOLL_FREE_NUMBER = '1800-120-2474';
const GOVT_KISAN_NUMBER = '1800-180-1551';

const RTL_LANGS = new Set(['ur', 'ks', 'sd']);
function isRtlLanguage(code) {
  return RTL_LANGS.has(code);
}

const ALL_22_LANGUAGES_FALLBACK = [
  { code: 'en', name: 'English', native: 'English', speech_code: 'en-IN', scheduled: false, rtl: false },
  { code: 'kn', name: 'Kannada', native: 'ಕನ್ನಡ', speech_code: 'kn-IN', scheduled: true, rtl: false },
  { code: 'hi', name: 'Hindi', native: 'हिन्दी', speech_code: 'hi-IN', scheduled: true, rtl: false },
  { code: 'as', name: 'Assamese', native: 'অসমীয়া', speech_code: 'as-IN', scheduled: true, rtl: false },
  { code: 'bn', name: 'Bengali', native: 'বাংলা', speech_code: 'bn-IN', scheduled: true, rtl: false },
  { code: 'brx', name: 'Bodo', native: 'बड़ो', speech_code: 'hi-IN', scheduled: true, rtl: false },
  { code: 'doi', name: 'Dogri', native: 'डोगरी', speech_code: 'hi-IN', scheduled: true, rtl: false },
  { code: 'gu', name: 'Gujarati', native: 'ગુજરાતી', speech_code: 'gu-IN', scheduled: true, rtl: false },
  { code: 'ks', name: 'Kashmiri', native: 'کٲشُر', speech_code: 'ur-IN', scheduled: true, rtl: true },
  { code: 'kok', name: 'Konkani', native: 'कोंकणी', speech_code: 'kok-IN', scheduled: true, rtl: false },
  { code: 'mai', name: 'Maithili', native: 'मैथिली', speech_code: 'hi-IN', scheduled: true, rtl: false },
  { code: 'ml', name: 'Malayalam', native: 'മലയാളം', speech_code: 'ml-IN', scheduled: true, rtl: false },
  { code: 'mni', name: 'Manipuri', native: 'মৈতৈলোন্', speech_code: 'bn-IN', scheduled: true, rtl: false },
  { code: 'mr', name: 'Marathi', native: 'मराठी', speech_code: 'mr-IN', scheduled: true, rtl: false },
  { code: 'ne', name: 'Nepali', native: 'नेपाली', speech_code: 'ne-NP', scheduled: true, rtl: false },
  { code: 'or', name: 'Odia', native: 'ଓଡ଼ିଆ', speech_code: 'or-IN', scheduled: true, rtl: false },
  { code: 'pa', name: 'Punjabi', native: 'ਪੰਜਾਬੀ', speech_code: 'pa-IN', scheduled: true, rtl: false },
  { code: 'sa', name: 'Sanskrit', native: 'संस्कृतम्', speech_code: 'hi-IN', scheduled: true, rtl: false },
  { code: 'sat', name: 'Santali', native: 'ᱥᱟᱱᱛᱟᱲᱤ', speech_code: 'hi-IN', scheduled: true, rtl: false },
  { code: 'sd', name: 'Sindhi', native: 'سنڌي', speech_code: 'ur-IN', scheduled: true, rtl: true },
  { code: 'ta', name: 'Tamil', native: 'தமிழ்', speech_code: 'ta-IN', scheduled: true, rtl: false },
  { code: 'te', name: 'Telugu', native: 'తెలుగు', speech_code: 'te-IN', scheduled: true, rtl: false },
  { code: 'ur', name: 'Urdu', native: 'اردو', speech_code: 'ur-IN', scheduled: true, rtl: true },
];

// Full UI Navigation & Core Marketplace Labels in ALL 22 Scheduled Indian Languages + English
const UI_STRINGS = {
  en: {
    brandSub: 'Direct Farmer-to-Market Live Exchange',
    navBidding: 'Live Bidding Floor',
    navIntel: 'Past / Present / Future AI',
    navScams: 'Scam Shield',
    navStore: 'Equipment & Rewards',
    navWallet: 'Prepaid Wallet',
    navAdmin: 'Admin Center',
    simpleModeBtn: 'Simple Farmer Mode',
    proModeBtn: 'Full Pro View',
    callHelplineShort: 'Free Call',
    freeBadge: '100% FREE FOR FARMERS',
    listCrop: 'List Crop (Free)',
    askVoice: 'Ask AI Voice Agent',
    heroTitle: 'Stock-Market Style Live Crop Bidding',
    heroSub: 'Zero commission agents. Real-time competitive bids, XGBoost price forecasts & 22-language AI voice guidance.',
  },
  kn: {
    brandSub: 'ನೇರ ರೈತ-ಮಾರುಕಟ್ಟೆ ಲೈವ್ ಬಿಡ್ಡಿಂಗ್ ವೇದಿಕೆ',
    navBidding: 'ಲೈವ್ ಬಿಡ್ಡಿಂಗ್',
    navIntel: 'AI ಮಾರುಕಟ್ಟೆ ದರ',
    navScams: 'ವಂಚನೆ ರಕ್ಷಣೆ',
    navStore: 'ಉಪಕರಣ & ರಿವಾರ್ಡ್ಸ್',
    navWallet: 'ಪ್ರೀಪೇಯ್ಡ್ ವಾಲೆಟ್',
    navAdmin: 'ಅಡ್ಮಿನ್ ಕೇಂದ್ರ',
    simpleModeBtn: 'ಸರಳ ರೈತ ಮೋಡ್',
    proModeBtn: 'ಪೂರ್ಣ ಪ್ರೊ ವೀಕ್ಷಣೆ',
    callHelplineShort: 'ಉಚಿತ ಕರೆ',
    freeBadge: 'ರೈತರಿಗೆ 100% ಉಚಿತ',
    listCrop: 'ಬೆಳೆ ಪಟ್ಟಿ ಮಾಡಿ (ಉಚಿತ)',
    askVoice: 'AI ಧ್ವನಿ ಸಹಾಯಕ',
    heroTitle: 'ಷೇರು ಮಾರುಕಟ್ಟೆ ಮಾದರಿಯ ನೇರ ಬೆಳೆ ಬಿಡ್ಡಿಂಗ್',
    heroSub: 'ಮಧ್ಯವರ್ತಿಗಳಿಲ್ಲದೆ ನೇರ ಮಾರಾಟ. ಲೈವ್ ಬಿಡ್‌ಗಳು, AI ಬೆಲೆ ಮುನ್ಸೂಚನೆ ಮತ್ತು 22 ಭಾರತೀಯ ಭಾಷೆಗಳಲ್ಲಿ ಧ್ವನಿ ಮಾರ್ಗದರ್ಶನ.',
  },
  hi: {
    brandSub: 'सीधा किसान-से-बाज़ार लाइव बोली मंच',
    navBidding: 'लाइव बोली मंच',
    navIntel: 'AI मंडी भाव',
    navScams: 'धोखाधड़ी सुरक्षा',
    navStore: 'उपकरण और रिवॉर्ड्स',
    navWallet: 'प्रीपेड वॉलेट',
    navAdmin: 'एडमिन केंद्र',
    simpleModeBtn: 'सरल किसान मोड',
    proModeBtn: 'पूरा प्रो व्यू',
    callHelplineShort: 'मुफ़्त कॉल',
    freeBadge: 'किसानों के लिए 100% मुफ़्त',
    listCrop: 'फसल लिस्ट करें (मुफ़्त)',
    askVoice: 'AI वॉइस सहायक',
    heroTitle: 'स्टॉक-मार्केट स्टाइल लाइव फसल बोली',
    heroSub: 'बिना बिचौलियों के सीधा व्यापार। लाइव बोलियाँ, AI मूल्य पूर्वानुमान और 22 भारतीय भाषाओं में सहायता।',
  },
  ta: {
    brandSub: 'நேரடி விவசாயி-சந்தை ஏல தளம்',
    navBidding: 'நேரடி ஏலம்',
    navIntel: 'AI சந்தை விலை',
    navScams: 'மோசடி பாதுகாப்பு',
    navStore: 'கருவிகள் & வெகுமதி',
    navWallet: 'வாலெட்',
    navAdmin: 'நிர்வாகம்',
    simpleModeBtn: 'எளிய விவசாயி முறை',
    proModeBtn: 'முழு பார்வை',
    callHelplineShort: 'இலவச அழைப்பு',
    freeBadge: 'விவசாயிகளுக்கு 100% இலவசம்',
    listCrop: 'பயிர் பட்டியலிடு (இலவசம்)',
    askVoice: 'AI குரல் உதவியாளர்',
    heroTitle: 'பங்குச் சந்தை பாணி நேரடி பயிர் ஏலம்',
    heroSub: 'இடைத்தரகர்கள் இல்லை. நேரடி ஏலங்கள், AI விலை கணிப்பு மற்றும் 22 இந்திய மொழிகளில் குரல் வழிகாட்டல்.',
  },
  te: {
    brandSub: 'ప్రత్యక్ష రైతు-మార్కెట్ లైవ్ వేలం వేదిక',
    navBidding: 'లైవ్ వేలం',
    navIntel: 'AI మార్కెట్ ధర',
    navScams: 'మోసం రక్షణ',
    navStore: 'పరికరాలు & రివార్డులు',
    navWallet: 'ప్రీపెయిడ్ వాలెట్',
    navAdmin: 'అడ్మిన్ కేంద్రం',
    simpleModeBtn: 'సులభ రైతు మోడ్',
    proModeBtn: 'పూర్తి ప్రో వ్యూ',
    callHelplineShort: 'ఉచిత కాల్',
    freeBadge: 'రైతులకు 100% ఉచితం',
    listCrop: 'పంట నమోదు (ఉచితం)',
    askVoice: 'AI వాయిస్ అసిస్టెంట్',
    heroTitle: 'స్టాక్-మార్కెట్ తరహా లైవ్ పంట వేలం',
    heroSub: 'దళారులు లేని ప్రత్యక్ష వ్యాపారం. లైవ్ బిడ్లు, AI ధర అంచనాలు మరియు 22 భారతీయ భాషలలో వాయిస్ సహాయం.',
  },
  mr: {
    brandSub: 'थेट शेतकरी-बाजार लाईव्ह लिलाव व्यासपीठ',
    navBidding: 'लाईव्ह लिलाव',
    navIntel: 'AI बाजारभाव',
    navScams: 'फसवणूक सुरक्षा',
    navStore: 'अवजारे व रिवॉर्ड्स',
    navWallet: 'प्रीपेड वॉलेट',
    navAdmin: 'अ‍ॅडमिन केंद्र',
    simpleModeBtn: 'सोपा शेतकरी मोड',
    proModeBtn: 'पूर्ण प्रो व्ह्यू',
    callHelplineShort: 'मोफत कॉल',
    freeBadge: 'शेतकऱ्यांसाठी 100% मोफत',
    listCrop: 'पीक नोंदवा (मोफत)',
    askVoice: 'AI व्हॉइस सहाय्यक',
    heroTitle: 'स्टॉक-मार्केट शैलीतील थेट पीक लिलाव',
    heroSub: 'मध्यस्थांशिवाय थेट विक्री. लाईव्ह बोली, AI किंमत अंदाज आणि 22 भारतीय भाषांमध्ये व्हॉइस मार्गदर्शन.',
  },
  ml: {
    brandSub: 'നേരിട്ടുള്ള കർഷക-വിപണി ലൈവ് ലേല വേദി',
    navBidding: 'ലൈവ് ലേലം',
    navIntel: 'AI വിപണി നിരക്ക്',
    navScams: 'തട്ടിപ്പ് സുരക്ഷ',
    navStore: 'ഉപകരണങ്ങൾ & പോയിന്റ്',
    navWallet: 'വാലറ്റ്',
    navAdmin: 'അഡ്മിൻ',
    simpleModeBtn: 'ലളിത കർഷക മോഡ്',
    proModeBtn: 'പൂർണ്ണ പ്രോ വ്യൂ',
    callHelplineShort: 'സൗജന്യ കോൾ',
    freeBadge: 'കർഷകർക്ക് 100% സൗജന്യം',
    listCrop: 'വിള ലിസ്റ്റ് ചെയ്യുക',
    askVoice: 'AI വോയ്സ് സഹായി',
    heroTitle: 'സ്റ്റോക്ക് മാർക്കറ്റ് ശൈലിയിലുള്ള ലൈവ് വിള ലേലം',
    heroSub: 'ഇടനിലക്കാരില്ലാതെ നേരിട്ടുള്ള വിൽപ്പന. ലൈവ് ലേലവും 22 ഭാഷകളിൽ AI ശബ്ദ സഹായവും.',
  },
  bn: {
    brandSub: 'সরাসরি কৃষক-থেকে-বাজার লাইভ বিডিং প্ল্যাটফর্ম',
    navBidding: 'লাইভ বিডিং',
    navIntel: 'AI বাজার দর',
    navScams: 'প্রতারণা সুরক্ষা',
    navStore: 'যন্ত্রপাতি ও রিওয়ার্ড',
    navWallet: 'প্রিপেইড ওয়ালেট',
    navAdmin: 'অ্যাডমিন কেন্দ্র',
    simpleModeBtn: 'সহজ কৃষক মোড',
    proModeBtn: 'সম্পূর্ণ প্রো ভিউ',
    callHelplineShort: 'বিনামূল্যে কল',
    freeBadge: 'কৃষকদের জন্য ১০০% বিনামূল্যে',
    listCrop: 'ফসল তালিকাভুক্ত করুন',
    askVoice: 'AI ভয়েস সহায়ক',
    heroTitle: 'স্টক-মার্কেট স্টাইল লাইভ ফসল বিডিং',
    heroSub: 'কোনো মধ্যস্থতাকারী নেই। রিয়েল-টাইম বিড, AI মূল্য পূর্বাভাস এবং ২২টি ভাষায় ভয়েস সহায়তা।',
  },
  gu: {
    brandSub: 'સીધું ખેડૂત-થી-બજાર લાઇવ બિડિંગ પ્લેટફોર્મ',
    navBidding: 'લાઇવ બિડિંગ',
    navIntel: 'AI બજાર ભાવ',
    navScams: 'છેતરપિંડી સુરક્ષા',
    navStore: 'સાધનો અને રિવોર્ડ્સ',
    navWallet: 'પ્રીપેડ વોલેટ',
    navAdmin: 'એડમિન કેન્દ્ર',
    simpleModeBtn: 'સરળ ખેડૂત મોડ',
    proModeBtn: 'સંપૂર્ણ પ્રો વ્યૂ',
    callHelplineShort: 'મફત કોલ',
    freeBadge: 'ખેડૂતો માટે 100% મફત',
    listCrop: 'પાક નોંધાવો (મફત)',
    askVoice: 'AI વોઇસ સહાયક',
    heroTitle: 'સ્ટોક-માર્કેટ સ્ટાઇલ લાઇવ પાક હરાજી',
    heroSub: 'દલાલો વિના સીધું વેચાણ. લાઇવ બોલી, AI ભાવ આગાહી અને 22 ભારતીય ભાષાઓમાં વોઇસ મદદ.',
  },
  pa: {
    brandSub: 'ਸਿੱਧਾ ਕਿਸਾਨ-ਤੋਂ-ਮੰਡੀ ਲਾਈਵ ਬੋਲੀ ਮੰਚ',
    navBidding: 'ਲਾਈਵ ਬੋਲੀ',
    navIntel: 'AI ਮੰਡੀ ਭਾਅ',
    navScams: 'ਧੋਖਾਧੜੀ ਸੁਰੱਖਿਆ',
    navStore: 'ਔਜ਼ਾਰ ਅਤੇ ਰਿਵਾਰਡ',
    navWallet: 'ਪ੍ਰੀਪੇਡ ਵਾਲਿਟ',
    navAdmin: 'ਐਡਮਿਨ ਕੇਂਦਰ',
    simpleModeBtn: 'ਆਸਾਨ ਕਿਸਾਨ ਮੋਡ',
    proModeBtn: 'ਪੂਰਾ ਪ੍ਰੋ ਵਿਊ',
    callHelplineShort: 'ਮੁਫ਼ਤ ਕਾਲ',
    freeBadge: 'ਕਿਸਾਨਾਂ ਲਈ 100% ਮੁਫ਼ਤ',
    listCrop: 'ਫ਼ਸਲ ਲਿਸਟ ਕਰੋ (ਮੁਫ਼ਤ)',
    askVoice: 'AI ਵੌਇਸ ਸਹਾਇਕ',
    heroTitle: 'ਸਟਾਕ-ਮਾਰਕੀਟ ਸ਼ੈਲੀ ਲਾਈਵ ਫ਼ਸਲ ਬੋਲੀ',
    heroSub: 'ਵਿਚੋਲਿਆਂ ਤੋਂ ਬਿਨਾਂ ਸਿੱਧੀ ਵਿਕਰੀ। ਲਾਈਵ ਬੋਲੀ, AI ਭਾਅ ਅੰਦਾਜ਼ਾ ਅਤੇ 22 ਭਾਸ਼ਾਵਾਂ ਵਿੱਚ ਆਵਾਜ਼ ਸਹਾਇਤਾ।',
  },
  or: {
    brandSub: 'ସିଧାସଳଖ କୃଷକ-ବଜାର ଲାଇଭ୍ ନିଲାମ ମଞ୍ଚ',
    navBidding: 'ଲାଇଭ୍ ନିଲାମ',
    navIntel: 'AI ମଣ୍ଡି ଦର',
    navScams: 'ଠକେଇ ସୁରକ୍ଷା',
    navStore: 'ଯନ୍ତ୍ରପାତି ଓ ପୁରସ୍କାର',
    navWallet: 'ପ୍ରିପେଡ୍ ୱାଲେଟ୍',
    navAdmin: 'ଆଡମିନ୍ କେନ୍ଦ୍ର',
    simpleModeBtn: 'ସରଳ କୃଷକ ମୋଡ୍',
    proModeBtn: 'ସମ୍ପୂର୍ଣ୍ଣ ପ୍ରୋ ଭ୍ୟୁ',
    callHelplineShort: 'ମାଗଣା କଲ୍',
    freeBadge: 'ଚାଷୀଙ୍କ ପାଇଁ 100% ମାଗଣା',
    listCrop: 'ଫସଲ ତାଲିକା କରନ୍ତୁ',
    askVoice: 'AI ଭଏସ୍ ସହାୟକ',
    heroTitle: 'ଷ୍ଟକ୍-ମାର୍କେଟ୍ ଶୈଳୀ ଲାଇଭ୍ ଫସଲ ନିଲାମ',
    heroSub: 'ଦଲାଲ ବିନା ସିଧା ବିକ୍ରି। ଲାଇଭ୍ ବିଡ୍, AI ଦର ପୂର୍ବାନୁମାନ ଏବଂ 22 ଭାରତୀୟ ଭାଷାରେ ଭଏସ୍ ସହାୟତା।',
  },
  as: {
    brandSub: 'পোনপটীয়া কৃষক-বজাৰ লাইভ নিলাম মঞ্চ',
    navBidding: 'লাইভ নিলাম',
    navIntel: 'AI বজাৰ দৰ',
    navScams: 'প্ৰতাৰণা সুৰক্ষা',
    navStore: 'সঁজুলি আৰু পুৰস্কাৰ',
    navWallet: 'প্ৰিপেইড ৱালেট',
    navAdmin: 'এডমিন কেন্দ্ৰ',
    simpleModeBtn: 'সহজ কৃষক মোড',
    proModeBtn: 'সম্পূৰ্ণ প্ৰ’ ভিউ',
    callHelplineShort: 'বিনামূলীয়া কল',
    freeBadge: 'কৃষকৰ বাবে ১০০% বিনামূলীয়া',
    listCrop: 'শস্য তালিকাভুক্ত কৰক',
    askVoice: 'AI ভয়েচ সহায়ক',
    heroTitle: 'ষ্টক-মাৰ্কেট শৈলীৰ লাইভ শস্য নিলাম',
    heroSub: 'মধ্যভোগী নোহোৱাকৈ পোনপটীয়া বিক্ৰী। লাইভ বিড আৰু ২২ টা ভাষাত AI সহায়।',
  },
  ur: {
    brandSub: 'براہِ راست کسان تا منڈی لائیو بولی پلیٹ فارم',
    navBidding: 'لائیو بولی',
    navIntel: 'AI منڈی نرخ',
    navScams: 'دھوکہ دہی تحفظ',
    navStore: 'آلات اور انعامات',
    navWallet: 'پری پیڈ والٹ',
    navAdmin: 'ایڈمن سینٹر',
    simpleModeBtn: 'آسان کسان موڈ',
    proModeBtn: 'مکمل پرو ویو',
    callHelplineShort: 'مفت کال',
    freeBadge: 'کسانوں کے لیے 100% مفت',
    listCrop: 'فصل لسٹ کریں (مفت)',
    askVoice: 'AI وائس معاون',
    heroTitle: 'اسٹاک مارکیٹ طرز کی لائیو فصل بولی',
    heroSub: 'بچولیوں کے بغیر براہِ راست فروخت۔ لائیو بولیاں، AI نرخ کی پیش گوئی اور 22 زبانوں میں آواز کی رہنمائی۔',
  },
  kok: {
    brandSub: 'थेट शेतकरी-बाजार लाईव्ह लिलाव व्यासपीठ',
    navBidding: 'लाईव्ह बोली',
    navIntel: 'AI बाजारभाव',
    navScams: 'फटवणूक सुरक्षा',
    navStore: 'अवजारां आनी रिवॉर्ड्स',
    navWallet: 'प्रीपेड वॉलेट',
    navAdmin: 'अ‍ॅडमिन केंद्र',
    simpleModeBtn: 'सोपो शेतकरी मोड',
    proModeBtn: 'पूर्ण प्रो व्ह्यू',
    callHelplineShort: 'फुकट कॉल',
    freeBadge: 'शेतकऱ्यांक 100% फुकट',
    listCrop: 'पीक नोंद करात',
    askVoice: 'AI आवाज सहाय्यक',
    heroTitle: 'थेट पीक लिलाव व्यासपीठ',
    heroSub: 'मध्यस्थांविना थेट विक्री आनी 22 भारतीय भाशांनी AI मार्गदर्शन.',
  },
  ne: {
    brandSub: 'प्रत्यक्ष किसान-बजार लाइभ बोलकबोल मञ्च',
    navBidding: 'लाइभ बोलकबोल',
    navIntel: 'AI बजार भाउ',
    navScams: 'ठगी सुरक्षा',
    navStore: 'उपकरण र रिवार्ड',
    navWallet: 'प्रिपेड वालेट',
    navAdmin: 'एडमिन केन्द्र',
    simpleModeBtn: 'सरल किसान मोड',
    proModeBtn: 'पूर्ण प्रो भ्यू',
    callHelplineShort: 'निःशुल्क कल',
    freeBadge: 'किसानका लागि १००% निःशुल्क',
    listCrop: 'बाली सूचीबद्ध गर्नुहोस्',
    askVoice: 'AI आवाज सहायक',
    heroTitle: 'स्टक-मार्केट शैलीको लाइभ बाली बोलकबोल',
    heroSub: 'बिचौलिया बिना प्रत्यक्ष व्यापार र २२ भारतीय भाषामा AI आवाज सहायता।',
  },
  mai: {
    brandSub: 'सीधा किसान-सँ-बाजार लाइव बोली मंच',
    navBidding: 'लाइव बोली',
    navIntel: 'AI मंडी भाव',
    navScams: 'ठगी सुरक्षा',
    navStore: 'उपकरण आ रिवॉर्ड',
    navWallet: 'प्रीपेड वॉलेट',
    navAdmin: 'एडमिन केंद्र',
    simpleModeBtn: 'सरल किसान मोड',
    proModeBtn: 'पूरा प्रो व्यू',
    callHelplineShort: 'निःशुल्क कॉल',
    freeBadge: 'किसान लेल 100% निःशुल्क',
    listCrop: 'फसल लिस्ट करू',
    askVoice: 'AI आवाज सहायक',
    heroTitle: 'लाइव फसल बोली मंच',
    heroSub: 'बिना बिचौलिया के सीधा बिक्री आ 22 भारतीय भाषामे AI आवाज सहायता।',
  },
  sa: {
    brandSub: 'प्रत्यक्ष-कृषक-विपणिः सजीव-क्रयविक्रयमञ्चः',
    navBidding: 'सजीव-निविदा',
    navIntel: 'AI विपणिमूल्यम्',
    navScams: 'वञ्चना-सुरक्षा',
    navStore: 'उपकरणानि पुरस्काराश्च',
    navWallet: 'कोशः',
    navAdmin: 'प्रशासनम्',
    simpleModeBtn: 'सरल-कृषक-रूपम्',
    proModeBtn: 'संपूर्ण-दर्शनम्',
    callHelplineShort: 'निःशुल्क-आह्वानम्',
    freeBadge: 'कृषकेभ्यः १००% निःशुल्कम्',
    listCrop: 'सस्यं सूचयतु',
    askVoice: 'AI वाक्-सहायकः',
    heroTitle: 'प्रत्यक्षं सस्य-निविदा-विपणनम्',
    heroSub: 'मध्यस्थं विना प्रत्यक्षविक्रयः तथा २२ भारतीयभाषासु AI वाक्-सहायता।',
  },
  sd: {
    brandSub: 'سڌو هاري-کان-مارڪيٽ لائيو بولي پليٽ فارم',
    navBidding: 'لائيو بولي',
    navIntel: 'AI منڊي اگهه',
    navScams: 'فراڊ تحفظ',
    navStore: 'اوزار ۽ انعام',
    navWallet: 'پري پيڊ واليٽ',
    navAdmin: 'ايڊمن سينٽر',
    simpleModeBtn: 'آسان هاري موڊ',
    proModeBtn: 'مڪمل پرو ويو',
    callHelplineShort: 'مفت ڪال',
    freeBadge: 'هارين لاءِ 100% مفت',
    listCrop: 'فصل لسٽ ڪريو',
    askVoice: 'AI آواز مددگار',
    heroTitle: 'اسٽاڪ مارڪيٽ طرز لائيو فصل بولي',
    heroSub: 'وچولي کان سواءِ سڌي وڪري ۽ 22 ڀارتي ٻولين ۾ AI مدد.',
  },
  ks: {
    brandSub: 'براہِ راست کسان-منڈی لائیو بولی پلیٹ فارم',
    navBidding: 'لائیو بولی',
    navIntel: 'AI منڈی قیمت',
    navScams: 'دھوکہ تحفظ',
    navStore: 'اوزار تہٕ انعام',
    navWallet: 'پری پیڈ والٹ',
    navAdmin: 'ایڈمن مرکز',
    simpleModeBtn: 'آسان کسان موڈ',
    proModeBtn: 'مکمل پرو ویو',
    callHelplineShort: 'مُفت کال',
    freeBadge: 'کسانن خٲطرٕ 100% مُفت',
    listCrop: 'فصل لسٹ کرِو',
    askVoice: 'AI آواز مددگار',
    heroTitle: 'لائیو فصل بولی منڈی',
    heroSub: 'دلال بغیر براہِ راست فروخت تہٕ 22 زبانن منز AI آواز مدد۔',
  },
  doi: {
    brandSub: 'सिद्धा किसान-बाज़ार लाइव बोली मंच',
    navBidding: 'लाइव बोली',
    navIntel: 'AI मंडी भाव',
    navScams: 'धोखा सुरक्षा',
    navStore: 'औजार ते रिवॉर्ड',
    navWallet: 'प्रीपेड वॉलेट',
    navAdmin: 'एडमिन केंद्र',
    simpleModeBtn: 'आसान किसान मोड',
    proModeBtn: 'पूरा प्रो व्यू',
    callHelplineShort: 'मुफ़्त कॉल',
    freeBadge: 'किसानें लेई 100% मुफ़्त',
    listCrop: 'फसल लिस्ट करो',
    askVoice: 'AI आवाज़ सहायक',
    heroTitle: 'लाइव फसल बोली मंच',
    heroSub: 'बिना बिचौलिये सिद्धी बिक्री ते 22 भाशाएं च AI आवाज़ मदद।',
  },
  brx: {
    brandSub: 'थोंजों आबादारि-बाजार लाइभ बिदिं प्लेटफर्म',
    navBidding: 'लाइभ बिदिं',
    navIntel: 'AI बाजार बेसेन',
    navScams: 'ठगायनाय रैखाथि',
    navStore: 'हाथियार आरो बान्था',
    navWallet: 'प्रिपेइड वालेट',
    navAdmin: 'एदमिन मिरु',
    simpleModeBtn: 'गोरलै आबादारि मड',
    proModeBtn: 'गासैबो प्र भिउ',
    callHelplineShort: 'बेंखोब फन',
    freeBadge: 'आबादारिफोरनि थाखाय 100% बेंखोब',
    listCrop: 'आबाद लिस्ट खालाम',
    askVoice: 'AI गारां मददगिरि',
    heroTitle: 'थोंजों आबाद लाइभ बिदिं',
    heroSub: 'गेजेरनि मानसि गैयालासे थोंजों फान्नाय आरो 22 रावआव AI मदद।',
  },
  mni: {
    brandSub: 'হকথেংনবা লৌমী-কৈথেল লাইভ বিদিং প্লেৎফোর্ম',
    navBidding: 'লাইভ বিদিং',
    navIntel: 'AI কৈথেল মমল',
    navScams: 'নমথাক ঙাকথোকপা',
    navStore: 'খুৎলাই অমসুং মনা',
    navWallet: 'প্রিপেদ ৱালেৎ',
    navAdmin: 'এদমিন সেন্তর',
    simpleModeBtn: 'অরাইবা লৌমী মোদ',
    proModeBtn: 'মপুং ফাবা প্রো ভ্যু',
    callHelplineShort: 'লেম্না কোল',
    freeBadge: 'লৌমীশিংগীদমক ১০০% লেম্না',
    listCrop: 'মহৈ-মরোং লিস্ত তৌবীয়ু',
    askVoice: 'AI খোঞ্জেল মতেং',
    heroTitle: 'লাইভ মহৈ-মরোং বিদিং',
    heroSub: 'মরক্কী মীওই য়াওদনা হকথেংননা য়োনবা অমসুং লোন ২২ দা AI মতেং।',
  },
  sat: {
    brandSub: 'ᱥᱚᱡᱷᱮ ᱪᱟᱹᱥᱤ-ᱵᱟᱡᱟᱨ ᱞᱟᱭᱤᱵᱷ ᱵᱤᱰᱤᱝ ᱯᱞᱮᱴᱯᱷᱚᱨᱢ',
    navBidding: 'ᱞᱟᱭᱤᱵᱷ ᱵᱤᱰᱤᱝ',
    navIntel: 'AI ᱵᱟᱡᱟᱨ ᱫᱚᱨ',
    navScams: 'ᱴᱷᱚᱠᱟᱣ ᱵᱟᱧᱪᱟᱣ',
    navStore: 'ᱥᱟᱯᱟᱵ ᱟᱨ ᱥᱤᱨᱯᱷᱟᱹ',
    navWallet: 'ᱯᱨᱤᱯᱮᱰ ᱣᱟᱞᱮᱴ',
    navAdmin: 'ᱮᱰᱢᱤᱱ ᱛᱟᱞᱢᱟ',
    simpleModeBtn: 'ᱟᱞᱜᱟ ᱪᱟᱹᱥᱤ ᱢᱳᱰ',
    proModeBtn: 'ᱯᱩᱨᱟᱹ ᱯᱨᱳ ᱧᱮᱞ',
    callHelplineShort: 'ᱯᱷᱨᱤ ᱠᱚᱞ',
    freeBadge: 'ᱪᱟᱹᱥᱤ ᱞᱟᱹᱜᱤᱫ 100% ᱯᱷᱨᱤ',
    listCrop: 'ᱪᱟᱥ ᱞᱤᱥᱴ ᱢᱮ',
    askVoice: 'AI ᱟᱲᱟᱝ ᱜᱚᱲᱚᱭᱤᱡ',
    heroTitle: 'ᱞᱟᱭᱤᱵᱷ ᱪᱟᱥ ᱵᱤᱰᱤᱝ',
    heroSub: 'ᱫᱟᱞᱟᱞ ᱵᱮᱜᱚᱨ ᱥᱚᱡᱷᱮ ᱟᱹᱠᱷᱨᱤᱧ ᱟᱨ 22 ᱯᱟᱹᱨᱥᱤ ᱛᱮ AI ᱜᱚᱲᱚ।',
  },
};

// Simple Farmer Mode text in ALL 22 Scheduled Indian Languages + English
const SIMPLE_TEXT = {
  en: {
    hello: 'Namaste',
    subtitle: 'Sell your crop directly to buyers for the highest price — 100% Free, No Middlemen!',
    callBtn: 'Call Free Helper (Speak in Your Language)',
    listenBtn: 'Listen',
    backHome: 'Back to Home',
    tileSell: 'Sell My Crop (Free)',
    tileSellSub: 'Pick crop picture & post in 10 seconds',
    tileOffers: 'See Buyer Offers',
    tileOffersSub: 'Compare prices & tap Sell Now',
    tileRates: 'Today & Next Week Rate',
    tileRatesSub: 'Know if price will go up or down',
    tileScam: 'Check If Cheating',
    tileScamSub: 'Check if buyer price is fair or fake',
    tileTools: 'Cheap Tools & Seeds',
    tileToolsSub: 'Use your free points for extra discount',
    freePoints: 'Free Discount Points',
    cropsOnSale: 'Your Crops on Sale',
    acceptNow: 'Accept & Get Money Now',
    allLangsBtn: 'All 22 Languages',
    tollFreeBanner: 'Free 24x7 Toll-Free Kisan Helpline (All 22 Languages)',
    callbackBtn: 'Get Free Callback',
  },
  kn: {
    hello: 'ನಮಸ್ಕಾರ',
    subtitle: 'ಮಧ್ಯವರ್ತಿಗಳಿಲ್ಲದೆ ನಿಮ್ಮ ಬೆಳೆಯನ್ನು ನೇರವಾಗಿ ಹೆಚ್ಚಿನ ಬೆಲೆಗೆ ಮಾರಾಟ ಮಾಡಿ — 100% ಉಚಿತ!',
    callBtn: 'ಉಚಿತ ಸಹಾಯಕರಿಗೆ ಕರೆ ಮಾಡಿ (ಕನ್ನಡದಲ್ಲಿ ಮಾತನಾಡಿ)',
    listenBtn: 'ಕೇಳಿ',
    backHome: 'ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ',
    tileSell: 'ನನ್ನ ಬೆಳೆ ಮಾರಿ (ಉಚಿತ)',
    tileSellSub: 'ಬೆಳೆ ಚಿತ್ರ ಒತ್ತಿ, 10 ಸೆಕೆಂಡ್‌ನಲ್ಲಿ ಪಟ್ಟಿ ಮಾಡಿ',
    tileOffers: 'ಖರೀದಿದಾರರ ಬೆಲೆ ನೋಡಿ',
    tileOffersSub: 'ಹೆಚ್ಚಿನ ಬೆಲೆ ಒಪ್ಪಿ ಹಣ ಪಡೆಯಿರಿ',
    tileRates: 'ಇಂದಿನ & ಮುಂದಿನ ವಾರದ ದರ',
    tileRatesSub: 'ಬೆಲೆ ಹೆಚ್ಚಾಗುತ್ತದೆಯೇ ಅಥವಾ ಕಡಿಮೆಯಾಗುತ್ತದೆಯೇ ತಿಳಿಯಿರಿ',
    tileScam: 'ಮೋಸ ಪರೀಕ್ಷಿಸಿ',
    tileScamSub: 'ವ್ಯಾಪಾರಿ ಹೇಳಿದ ಬೆಲೆ ಸರಿಯೇ ಅಥವಾ ಮೋಸವೇ ನೋಡಿ',
    tileTools: 'ಕಡಿಮೆ ದರದ ಉಪಕರಣ & ಬೀಜ',
    tileToolsSub: 'ನಿಮ್ಮ ಉಚಿತ ಪಾಯಿಂಟ್ಸ್ ಬಳಸಿ ರಿಯಾಯಿತಿ ಪಡೆಯಿರಿ',
    freePoints: 'ಉಚಿತ ರಿಯಾಯಿತಿ ಪಾಯಿಂಟ್ಸ್',
    cropsOnSale: 'ಮಾರಾಟದಲ್ಲಿರುವ ಬೆಳೆಗಳು',
    acceptNow: 'ಈ ಬೆಲೆ ಒಪ್ಪಿ ಮಾರಾಟ ಮಾಡಿ',
    allLangsBtn: 'ಎಲ್ಲಾ 22 ಭಾಷೆಗಳು',
    tollFreeBanner: 'ಉಚಿತ 24x7 ಟೋಲ್-ಫ್ರೀ ಕಿಸಾನ್ ಸಹಾಯವಾಣಿ (ಎಲ್ಲಾ 22 ಭಾಷೆಗಳು)',
    callbackBtn: 'ಉಚಿತ ಕಾಲ್‌ಬ್ಯಾಕ್ ಪಡೆಯಿರಿ',
  },
  hi: {
    hello: 'नमस्ते',
    subtitle: 'बिना बिचौलियों के अपनी फसल सीधे सबसे अच्छे दाम पर बेचें — 100% मुफ़्त!',
    callBtn: 'मुफ़्त मदद के लिए कॉल करें (हिन्दी में बोलें)',
    listenBtn: 'सुनें',
    backHome: 'होम पर वापस जाएँ',
    tileSell: 'मेरी फसल बेचें (मुफ़्त)',
    tileSellSub: 'फसल की तस्वीर चुनें और तुरंत लिस्ट करें',
    tileOffers: 'खरीदारों के दाम देखें',
    tileOffersSub: 'सबसे अच्छा दाम चुनें और बेचें',
    tileRates: 'आज और अगले हफ्ते का भाव',
    tileRatesSub: 'जानें भाव बढ़ेगा या घटेगा',
    tileScam: 'धोखाधड़ी जाँचें',
    tileScamSub: 'जाँचें व्यापारी का दाम सही है या धोखा',
    tileTools: 'सस्ते उपकरण और बीज',
    tileToolsSub: 'अपने मुफ़्त पॉइंट्स से अतिरिक्त छूट पाएँ',
    freePoints: 'मुफ़्त छूट पॉइंट्स',
    cropsOnSale: 'आपकी बिक्री वाली फसलें',
    acceptNow: 'यह दाम स्वीकार करें',
    allLangsBtn: 'सभी 22 भाषाएँ',
    tollFreeBanner: 'मुफ़्त 24x7 टोल-फ्री किसान हेल्पलाइन (सभी 22 भाषाएँ)',
    callbackBtn: 'मुफ़्त कॉलबैक पाएँ',
  },
  ta: {
    hello: 'வணக்கம்',
    subtitle: 'இடைத்தரகர்கள் இன்றி உங்கள் பயிரை அதிக விலைக்கு நேரடியாக விற்கவும் — 100% இலவசம்!',
    callBtn: 'இலவச உதவியாளரை அழைக்கவும் (தமிழில் பேசவும்)',
    listenBtn: 'கேளுங்கள்',
    backHome: 'முகப்புக்கு திரும்பு',
    tileSell: 'என் பயிரை விற்கவும் (இலவசம்)',
    tileSellSub: 'பயிர் படத்தைத் தொட்டு எளிதாகப் பதிவிடவும்',
    tileOffers: 'வாங்குபவர் விலைகளைப் பார்',
    tileOffersSub: 'சிறந்த விலையைத் தேர்ந்தெடுத்து விற்கவும்',
    tileRates: 'இன்றைய & அடுத்த வார விலை',
    tileRatesSub: 'விலை உயருமா குறையுமா என அறியவும்',
    tileScam: 'மோசடியை சரிபார்',
    tileScamSub: 'வியாபாரி விலை சரியா மோசடியா என சரிபார்',
    tileTools: 'குறைந்த விலை கருவிகள் & விதைகள்',
    tileToolsSub: 'இலவச புள்ளிகளைப் பயன்படுத்தி தள்ளுபடி பெறுங்கள்',
    freePoints: 'இலவச தள்ளுபடி புள்ளிகள்',
    cropsOnSale: 'விற்பனையில் உள்ள பயிர்கள்',
    acceptNow: 'இந்த விலையை ஏற்று விற்கவும்',
    allLangsBtn: 'அனைத்து 22 மொழிகள்',
    tollFreeBanner: 'இலவச 24x7 டோல்-ஃப்ரீ விவசாயி உதவி எண் (22 மொழிகள்)',
    callbackBtn: 'இலவச அழைப்பு பெறுக',
  },
  te: {
    hello: 'నమస్కారం',
    subtitle: 'దళారులు లేకుండా మీ పంటను నేరుగా మంచి ధరకు అమ్మండి — 100% ఉచితం!',
    callBtn: 'ఉచిత సహాయకుడికి కాల్ చేయండి (తెలుగులో మాట్లాడండి)',
    listenBtn: 'వినండి',
    backHome: 'హోమ్‌కు తిరిగి వెళ్ళండి',
    tileSell: 'నా పంట అమ్మండి (ఉచితం)',
    tileSellSub: 'పంట బొమ్మను ఎంచుకుని సులభంగా నమోదు చేయండి',
    tileOffers: 'కొనుగోలుదారుల ధరలు చూడండి',
    tileOffersSub: 'మంచి ధరను ఎంచుకుని వెంటనే అమ్మండి',
    tileRates: 'నేటి & వచ్చే వారం ధర',
    tileRatesSub: 'ధర పెరుగుతుందో తగ్గుతుందో తెలుసుకోండి',
    tileScam: 'మోసాన్ని తనిఖీ చేయండి',
    tileScamSub: 'వ్యాపారి చెప్పిన ధర సరైనదో కాదో చూడండి',
    tileTools: 'తక్కువ ధర పరికరాలు & విత్తనాలు',
    tileToolsSub: 'మీ ఉచిత పాయింట్లతో అదనపు తగ్గింపు పొందండి',
    freePoints: 'ఉచిత తగ్గింపు పాయింట్లు',
    cropsOnSale: 'అమ్మకంలో ఉన్న పంటలు',
    acceptNow: 'ఈ ధరను అంగీకరించి అమ్మండి',
    allLangsBtn: 'అన్ని 22 భాషలు',
    tollFreeBanner: 'ఉచిత 24x7 టోల్-ఫ్రీ కిసాన్ హెల్ప్‌లైన్ (22 భాషలు)',
    callbackBtn: 'ఉచిత కాల్‌బ్యాక్ పొందండి',
  },
  mr: {
    hello: 'नमस्कार',
    subtitle: 'मध्यस्थांशिवाय तुमचे पीक थेट चांगल्या दराने विका — 100% मोफत!',
    callBtn: 'मोफत मदतनीसाला कॉल करा (मराठीत बोला)',
    listenBtn: 'ऐका',
    backHome: 'मुख्य पानावर जा',
    tileSell: 'माझे पीक विका (मोफत)',
    tileSellSub: 'पिकाचे चित्र निवडा आणि लगेच नोंदवा',
    tileOffers: 'खरेदीदारांचे दर पहा',
    tileOffersSub: 'सर्वोत्तम दर निवडा आणि विका',
    tileRates: 'आजचा आणि पुढच्या आठवड्याचा भाव',
    tileRatesSub: 'भाव वाढणार की कमी होणार ते जाणून घ्या',
    tileScam: 'फसवणूक तपासा',
    tileScamSub: 'व्यापाऱ्याचा दर योग्य आहे की फसवणूक ते पहा',
    tileTools: 'स्वस्त अवजारे व बियाणे',
    tileToolsSub: 'तुमच्या मोफत पॉइंट्सने अतिरिक्त सूट मिळवा',
    freePoints: 'मोफत सूट पॉइंट्स',
    cropsOnSale: 'विक्रीसाठी असलेली पिके',
    acceptNow: 'हा दर मान्य करून विका',
    allLangsBtn: 'सर्व 22 भाषा',
    tollFreeBanner: 'मोफत 24x7 टोल-फ्री किसान हेल्पलाइन (22 भाषा)',
    callbackBtn: 'मोफत कॉलबॅक मिळवा',
  },
  ml: {
    hello: 'നമസ്കാരം',
    subtitle: 'ഇടനിലക്കാരില്ലാതെ നിങ്ങളുടെ വിള നേരിട്ട് ഉയർന്ന വിലയ്ക്ക് വിൽക്കൂ — 100% സൗജന്യം!',
    callBtn: 'സൗജന്യ സഹായിയെ വിളിക്കൂ (മലയാളത്തിൽ സംസാരിക്കൂ)',
    listenBtn: 'കേൾക്കൂ',
    backHome: 'ഹോമിലേക്ക് മടങ്ങൂ',
    tileSell: 'എന്റെ വിള വിൽക്കുക (സൗജന്യം)',
    tileSellSub: 'വിളയുടെ ചിത്രം തിരഞ്ഞെടുത്ത് 10 സെക്കൻഡിൽ പോസ്റ്റ് ചെയ്യൂ',
    tileOffers: 'വാങ്ങുന്നവരുടെ വില കാണുക',
    tileOffersSub: 'മികച്ച വില തിരഞ്ഞെടുത്ത് ഉടൻ വിൽക്കൂ',
    tileRates: 'ഇന്നത്തെ & അടുത്ത ആഴ്ചത്തെ വില',
    tileRatesSub: 'വില കൂടുമോ കുറയുമോ എന്ന് അറിയൂ',
    tileScam: 'തട്ടിപ്പ് പരിശോധിക്കുക',
    tileScamSub: 'വ്യാപാരിയുടെ വില ശരിയാണോ എന്ന് പരിശോധിക്കൂ',
    tileTools: 'കുറഞ്ഞ വിലയ്ക്ക് ഉപകരണങ്ങളും വിത്തുകളും',
    tileToolsSub: 'സൗജന്യ പോയിന്റുകൾ ഉപയോഗിച്ച് കിഴിവ് നേടൂ',
    freePoints: 'സൗജന്യ കിഴിവ് പോയിന്റുകൾ',
    cropsOnSale: 'വിൽപ്പനയിലുള്ള വിളകൾ',
    acceptNow: 'ഈ വില സ്വീകരിച്ച് വിൽക്കൂ',
    allLangsBtn: 'എല്ലാ 22 ഭാഷകളും',
    tollFreeBanner: 'സൗജന്യ 24x7 ടോൾ-ഫ്രീ കിസാൻ ഹെൽപ്പ്‌ലൈൻ (22 ഭാഷകൾ)',
    callbackBtn: 'സൗജന്യ കോൾബാക്ക് നേടൂ',
  },
  bn: {
    hello: 'নমস্কার',
    subtitle: 'মধ্যস্থতাকারী ছাড়া সরাসরি সর্বোচ্চ দামে ফসল বিক্রি করুন — ১০০% বিনামূল্যে!',
    callBtn: 'বিনামূল্যে সহায়ককে কল করুন (বাংলায় বলুন)',
    listenBtn: 'শুনুন',
    backHome: 'হোমে ফিরে যান',
    tileSell: 'আমার ফসল বিক্রি করুন (বিনামূল্যে)',
    tileSellSub: 'ফসলের ছবি বেছে নিন এবং ১০ সেকেন্ডে পোস্ট করুন',
    tileOffers: 'ক্রেতাদের দাম দেখুন',
    tileOffersSub: 'সেরা দাম বেছে নিন এবং বিক্রি করুন',
    tileRates: 'আজ এবং পরের সপ্তাহের দর',
    tileRatesSub: 'জানুন দাম বাড়বে নাকি কমবে',
    tileScam: 'প্রতারণা যাচাই করুন',
    tileScamSub: 'ব্যবসায়ীর দাম সঠিক কিনা যাচাই করুন',
    tileTools: 'সস্তা যন্ত্রপাতি ও বীজ',
    tileToolsSub: 'আপনার ফ্রি পয়েন্ট দিয়ে অতিরিক্ত ছাড় পান',
    freePoints: 'ফ্রি ডিসকাউন্ট পয়েন্ট',
    cropsOnSale: 'বিক্রির জন্য আপনার ফসল',
    acceptNow: 'এই দাম গ্রহণ করুন',
    allLangsBtn: 'সব ২২টি ভাষা',
    tollFreeBanner: 'বিনামূল্যে 24x7 টোল-ফ্রি কৃষক হেল্পলাইন (২২টি ভাষা)',
    callbackBtn: 'ফ্রি কলব্যাক পান',
  },
  gu: {
    hello: 'નમસ્તે',
    subtitle: 'દલાલો વિના તમારો પાક સીધો શ્રેષ્ઠ ભાવે વેચો — 100% મફત!',
    callBtn: 'મફત સહાયકને કોલ કરો (ગુજરાતીમાં બોલો)',
    listenBtn: 'સાંભળો',
    backHome: 'હોમ પર પાછા જાઓ',
    tileSell: 'મારો પાક વેચો (મફત)',
    tileSellSub: 'પાકનું ચિત્ર પસંદ કરો અને 10 સેકન્ડમાં પોસ્ટ કરો',
    tileOffers: 'ખરીદદારોના ભાવ જુઓ',
    tileOffersSub: 'શ્રેષ્ઠ ભાવ પસંદ કરો અને વેચો',
    tileRates: 'આજનો અને આવતા અઠવાડિયાનો ભાવ',
    tileRatesSub: 'જાણો ભાવ વધશે કે ઘટશે',
    tileScam: 'છેતરપિંડી તપાસો',
    tileScamSub: 'વેપારીનો ભાવ સાચો છે કે ખોટો તે તપાસો',
    tileTools: 'સસ્તા સાધનો અને બિયારણ',
    tileToolsSub: 'તમારા મફત પોઇન્ટ્સથી વધારાનું ડિસ્કાઉન્ટ મેળવો',
    freePoints: 'મફત ડિસ્કાઉન્ટ પોઇન્ટ્સ',
    cropsOnSale: 'વેચાણ માટેના પાકો',
    acceptNow: 'આ ભાવ સ્વીકારી વેચો',
    allLangsBtn: 'બધી 22 ભાષાઓ',
    tollFreeBanner: 'મફત 24x7 ટોલ-ફ્રી કિસાન હેલ્પલાઇન (22 ભાષાઓ)',
    callbackBtn: 'મફત કોલબેક મેળવો',
  },
  pa: {
    hello: 'ਸਤ ਸ੍ਰੀ ਅਕਾਲ',
    subtitle: 'ਵਿਚੋਲਿਆਂ ਤੋਂ ਬਿਨਾਂ ਆਪਣੀ ਫ਼ਸਲ ਸਿੱਧੀ ਸਭ ਤੋਂ ਵਧੀਆ ਭਾਅ ’ਤੇ ਵੇਚੋ — 100% ਮੁਫ਼ਤ!',
    callBtn: 'ਮੁਫ਼ਤ ਸਹਾਇਕ ਨੂੰ ਕਾਲ ਕਰੋ (ਪੰਜਾਬੀ ਵਿੱਚ ਬੋਲੋ)',
    listenBtn: 'ਸੁਣੋ',
    backHome: 'ਹੋਮ ’ਤੇ ਵਾਪਸ ਜਾਓ',
    tileSell: 'ਮੇਰੀ ਫ਼ਸਲ ਵੇਚੋ (ਮੁਫ਼ਤ)',
    tileSellSub: 'ਫ਼ਸਲ ਦੀ ਤਸਵੀਰ ਚੁਣੋ ਅਤੇ 10 ਸਕਿੰਟਾਂ ਵਿੱਚ ਪੋਸਟ ਕਰੋ',
    tileOffers: 'ਖ਼ਰੀਦਦਾਰਾਂ ਦੇ ਭਾਅ ਵੇਖੋ',
    tileOffersSub: 'ਸਭ ਤੋਂ ਵਧੀਆ ਭਾਅ ਚੁਣੋ ਅਤੇ ਵੇਚੋ',
    tileRates: 'ਅੱਜ ਅਤੇ ਅਗਲੇ ਹਫ਼ਤੇ ਦਾ ਭਾਅ',
    tileRatesSub: 'ਜਾਣੋ ਭਾਅ ਵਧੇਗਾ ਜਾਂ ਘਟੇਗਾ',
    tileScam: 'ਧੋਖਾਧੜੀ ਦੀ ਜਾਂਚ ਕਰੋ',
    tileScamSub: 'ਜਾਂਚੋ ਵਪਾਰੀ ਦਾ ਭਾਅ ਸਹੀ ਹੈ ਜਾਂ ਧੋਖਾ',
    tileTools: 'ਸਸਤੇ ਔਜ਼ਾਰ ਅਤੇ ਬੀਜ',
    tileToolsSub: 'ਆਪਣੇ ਮੁਫ਼ਤ ਪੁਆਇੰਟਾਂ ਨਾਲ ਵਾਧੂ ਛੋਟ ਪਾਓ',
    freePoints: 'ਮੁਫ਼ਤ ਛੋਟ ਪੁਆਇੰਟ',
    cropsOnSale: 'ਵਿਕਰੀ ਲਈ ਤੁਹਾਡੀਆਂ ਫ਼ਸਲਾਂ',
    acceptNow: 'ਇਹ ਭਾਅ ਮਨਜ਼ੂਰ ਕਰੋ',
    allLangsBtn: 'ਸਾਰੀਆਂ 22 ਭਾਸ਼ਾਵਾਂ',
    tollFreeBanner: 'ਮੁਫ਼ਤ 24x7 ਟੋਲ-ਫ੍ਰੀ ਕਿਸਾਨ ਹੈਲਪਲਾਈਨ (22 ਭਾਸ਼ਾਵਾਂ)',
    callbackBtn: 'ਮੁਫ਼ਤ ਕਾਲਬੈਕ ਲਓ',
  },
  or: {
    hello: 'ନମସ୍କାର',
    subtitle: 'ଦଲାଲ ବିନା ସିଧାସଳଖ ସର୍ବୋତ୍ତମ ଦରରେ ଆପଣଙ୍କ ଫସଲ ବିକ୍ରି କରନ୍ତୁ — 100% ମାଗଣା!',
    callBtn: 'ମାଗଣା ସହାୟକଙ୍କୁ କଲ୍ କରନ୍ତୁ (ଓଡ଼ିଆରେ କୁହନ୍ତୁ)',
    listenBtn: 'ଶୁଣନ୍ତୁ',
    backHome: 'ହୋମ୍ କୁ ଫେରନ୍ତୁ',
    tileSell: 'ମୋ ଫସଲ ବିକ୍ରି କରନ୍ତୁ (ମାଗଣା)',
    tileSellSub: 'ଫସଲର ଛବି ବାଛନ୍ତୁ ଏବଂ 10 ସେକେଣ୍ଡରେ ପୋଷ୍ଟ କରନ୍ତୁ',
    tileOffers: 'କ୍ରେତାଙ୍କ ଦର ଦେଖନ୍ତୁ',
    tileOffersSub: 'ସର୍ବୋତ୍ତମ ଦର ବାଛନ୍ତୁ ଏବଂ ବିକ୍ରି କରନ୍ତୁ',
    tileRates: 'ଆଜି ଓ ଆସନ୍ତା ସପ୍ତାହର ଦର',
    tileRatesSub: 'ଦର ବଢ଼ିବ ନା କମିବ ଜାଣନ୍ତୁ',
    tileScam: 'ଠକେଇ ଯାଞ୍ଚ କରନ୍ତୁ',
    tileScamSub: 'ବ୍ୟବସାୟୀଙ୍କ ଦର ଠିକ୍ କି ଠକେଇ ଯାଞ୍ଚ କରନ୍ତୁ',
    tileTools: 'ଶସ୍ତା ଯନ୍ତ୍ରପାତି ଓ ବିହନ',
    tileToolsSub: 'ଆପଣଙ୍କ ମାଗଣା ପଏଣ୍ଟରେ ଅତିରିକ୍ତ ରିହାତି ପାଆନ୍ତୁ',
    freePoints: 'ମାଗଣା ରିହାତି ପଏଣ୍ଟ',
    cropsOnSale: 'ବିକ୍ରି ପାଇଁ ଥିବା ଫସଲ',
    acceptNow: 'ଏହି ଦର ଗ୍ରହଣ କରନ୍ତୁ',
    allLangsBtn: 'ସମସ୍ତ 22 ଭାଷା',
    tollFreeBanner: 'ମାଗଣା 24x7 ଟୋଲ୍-ଫ୍ରି କିଷାନ ହେଲ୍ପଲାଇନ୍ (22 ଭାଷା)',
    callbackBtn: 'ମାଗଣା କଲବ୍ୟାକ୍ ପାଆନ୍ତୁ',
  },
  as: {
    hello: 'নমস্কাৰ',
    subtitle: 'মধ্যভোগী নোহোৱাকৈ আপোনাৰ শস্য পোনপটীয়াকৈ সৰ্বোচ্চ দামত বিক্ৰী কৰক — ১০০% বিনামূলীয়া!',
    callBtn: 'বিনামূলীয়া সহায়কক কল কৰক (অসমীয়াত কওক)',
    listenBtn: 'শুনক',
    backHome: 'হোমলৈ ঘূৰি যাওক',
    tileSell: 'মোৰ শস্য বিক্ৰী কৰক (বিনামূলীয়া)',
    tileSellSub: 'শস্যৰ ছবি বাছনি কৰক আৰু ১০ ছেকেণ্ডত প’ষ্ট কৰক',
    tileOffers: 'ক্ৰেতাৰ দৰ চাওক',
    tileOffersSub: 'শ্ৰেষ্ঠ দাম বাছনি কৰি বিক্ৰী কৰক',
    tileRates: 'আজি আৰু অহা সপ্তাহৰ দৰ',
    tileRatesSub: 'দাম বাঢ়িব নে কমিব জানক',
    tileScam: 'প্ৰতাৰণা পৰীক্ষা কৰক',
    tileScamSub: 'বেপাৰীৰ দাম সঠিক নে প্ৰতাৰণা চাওক',
    tileTools: 'সস্তীয়া সঁজুলি আৰু বীজ',
    tileToolsSub: 'আপোনাৰ বিনামূলীয়া পইণ্টেৰে অতিৰিক্ত ৰেহাই পাওক',
    freePoints: 'বিনামূলীয়া ৰেহাই পইণ্ট',
    cropsOnSale: 'বিক্ৰীৰ বাবে থকা শস্য',
    acceptNow: 'এই দাম গ্ৰহণ কৰক',
    allLangsBtn: 'সকলো ২২ টা ভাষা',
    tollFreeBanner: 'বিনামূলীয়া 24x7 টোল-ফ্ৰী কৃষক হেল্পলাইন (২২ ভাষা)',
    callbackBtn: 'বিনামূলীয়া কলবেক পাওক',
  },
  ur: {
    hello: 'السلام علیکم',
    subtitle: 'بچولیوں کے بغیر اپنی فصل براہِ راست بہترین قیمت پر بیچیں — 100% مفت!',
    callBtn: 'مفت مددگار کو کال کریں (اردو میں بولیں)',
    listenBtn: 'سنیں',
    backHome: 'ہوم پر واپس جائیں',
    tileSell: 'میری فصل بیچیں (مفت)',
    tileSellSub: 'فصل کی تصویر چنیں اور 10 سیکنڈ میں لسٹ کریں',
    tileOffers: 'خریداروں کی قیمتیں دیکھیں',
    tileOffersSub: 'بہترین قیمت چنیں اور فوراً بیچیں',
    tileRates: 'آج اور اگلے ہفتے کا نرخ',
    tileRatesSub: 'جانیں قیمت بڑھے گی یا کم ہوگی',
    tileScam: 'دھوکہ دہی چیک کریں',
    tileScamSub: 'چیک کریں بیوپاری کی قیمت درست ہے یا دھوکہ',
    tileTools: 'سستے آلات اور بیج',
    tileToolsSub: 'اپنے مفت پوائنٹس سے اضافی رعایت پائیں',
    freePoints: 'مفت رعایتی پوائنٹس',
    cropsOnSale: 'فروخت کے لیے آپ کی فصلیں',
    acceptNow: 'یہ قیمت قبول کریں',
    allLangsBtn: 'تمام 22 زبانیں',
    tollFreeBanner: 'مفت 24x7 ٹول فری کسان ہیلپ لائن (22 زبانیں)',
    callbackBtn: 'مفت کال بیک حاصل کریں',
  },
  kok: {
    hello: 'नमस्कार',
    subtitle: 'मध्यस्थांविना तुमचें पीक थेट चड दरांत विकात — 100% फुकट!',
    callBtn: 'फुकट सहाय्यकाक कॉल करात (कोंकणींत उलय)',
    listenBtn: 'आयकात',
    backHome: 'मुखेल पानाचेर वचात',
    tileSell: 'म्हजें पीक विकात (फुकट)',
    tileSellSub: 'पिकाचें चित्र निवडात आनी 10 सेकंदांत नोंद करात',
    tileOffers: 'खरेदीदारांचे दर पळयात',
    tileOffersSub: 'सगळ्यांत चड दर निवडात आनी विकात',
    tileRates: 'आयचो आनी फुडल्या सप्तकाचो दर',
    tileRatesSub: 'दर वाडटलो काय उणो जातलो तें जाणायात',
    tileScam: 'फटवणूक तपासात',
    tileScamSub: 'वेपाऱ्याचो दर बरोबर आसा काय फटवणूक पळयात',
    tileTools: 'सवस्त अवजारां आनी बियाणें',
    tileToolsSub: 'तुमच्या फुकट पॉइंट्सांचो वापर करून सूट मेळयात',
    freePoints: 'फुकट सूट पॉइंट्स',
    cropsOnSale: 'विकपाक आशिल्लीं पिकां',
    acceptNow: 'हो दर मान्य करात',
    allLangsBtn: 'सगळ्यो 22 भाशो',
    tollFreeBanner: 'फुकट 24x7 टोल-फ्री किसान हेल्पलाइन (22 भाशो)',
    callbackBtn: 'फुकट कॉलबॅक मेळयात',
  },
  ne: {
    hello: 'नमस्ते',
    subtitle: 'बिचौलिया बिना आफ्नो बाली सिधै उच्च मूल्यमा बेच्नुहोस् — १००% निःशुल्क!',
    callBtn: 'निःशुल्क सहयोगीलाई कल गर्नुहोस् (नेपालीमा बोल्नुहोस्)',
    listenBtn: 'सुन्नुहोस्',
    backHome: 'होममा फर्कनुहोस्',
    tileSell: 'मेरो बाली बेच्नुहोस् (निःशुल्क)',
    tileSellSub: 'बालीको तस्बिर छान्नुहोस् र १० सेकेन्डमा पोस्ट गर्नुहोस्',
    tileOffers: 'खरिदकर्ताको मूल्य हेर्नुहोस्',
    tileOffersSub: 'उत्तम मूल्य छान्नुहोस् र बेच्नुहोस्',
    tileRates: 'आज र अर्को हप्ताको भाउ',
    tileRatesSub: 'भाउ बढ्छ वा घट्छ थाहा पाउनुहोस्',
    tileScam: 'ठगी जाँच गर्नुहोस्',
    tileScamSub: 'व्यापारीको मूल्य सही छ वा ठगी जाँच गर्नुहोस्',
    tileTools: 'सस्तो उपकरण र बीउ',
    tileToolsSub: 'आफ्नो निःशुल्क पोइन्ट प्रयोग गरी छुट पाउनुहोस्',
    freePoints: 'निःशुल्क छुट पोइन्ट',
    cropsOnSale: 'बिक्रीमा रहेका बालीहरू',
    acceptNow: 'यो मूल्य स्वीकार गर्नुहोस्',
    allLangsBtn: 'सबै २२ भाषाहरू',
    tollFreeBanner: 'निःशुल्क 24x7 टोल-फ्री किसान हेल्पलाइन (२२ भाषा)',
    callbackBtn: 'निःशुल्क कलब्याक पाउनुहोस्',
  },
  mai: {
    hello: 'प्रणाम',
    subtitle: 'बिना बिचौलिया के अपन फसल सीधा सबसँ बढ़िया दाम पर बेचू — 100% निःशुल्क!',
    callBtn: 'निःशुल्क सहायक केँ कॉल करू (मैथिलीमे बाजू)',
    listenBtn: 'सुनू',
    backHome: 'होम पर वापस जाउ',
    tileSell: 'हमर फसल बेचू (निःशुल्क)',
    tileSellSub: 'फसल के चित्र चुनू आ 10 सेकंडमे लिस्ट करू',
    tileOffers: 'खरीदारक दाम देखू',
    tileOffersSub: 'सबसँ नीक दाम चुनू आ बेचू',
    tileRates: 'आइ आ अगला सप्ताहक भाव',
    tileRatesSub: 'जानू भाव बढ़त वा घटत',
    tileScam: 'ठगी जाँच करू',
    tileScamSub: 'जाँचू व्यापारीक दाम सही अछि वा ठगी',
    tileTools: 'सस्ता उपकरण आ बीया',
    tileToolsSub: 'अपन मुफ्त पॉइंट सँ अतिरिक्त छूट पाउ',
    freePoints: 'मुफ्त छूट पॉइंट्स',
    cropsOnSale: 'बिक्री लेल फसल',
    acceptNow: 'ई दाम स्वीकार करू',
    allLangsBtn: 'सभ 22 भाषा',
    tollFreeBanner: 'निःशुल्क 24x7 टोल-फ्री किसान हेल्पलाइन (22 भाषा)',
    callbackBtn: 'मुफ्त कॉलबैक पाउ',
  },
  sa: {
    hello: 'नमस्ते',
    subtitle: 'मध्यस्थं विना स्वसस्यं प्रत्यक्षम् उत्तममूल्येन विक्रीणीताम् — १००% निःशुल्कम्!',
    callBtn: 'निःशुल्क-सहायकम् आह्वयतु (संस्कृतेन वदतु)',
    listenBtn: 'शृणुत',
    backHome: 'मुख्यपृष्ठं गच्छतु',
    tileSell: 'मम सस्यं विक्रीणीताम्',
    tileSellSub: 'सस्यचित्रं चित्वा शीघ्रं सूचयतु',
    tileOffers: 'क्रेतृमूल्यानि पश्यतु',
    tileOffersSub: 'उत्तममूल्यं स्वीकृत्य विक्रीणीताम्',
    tileRates: 'अद्यतनं भावि च मूल्यम्',
    tileRatesSub: 'मूल्यवृद्धिं ह्रासं वा जानातु',
    tileScam: 'वञ्चनां परीक्षताम्',
    tileScamSub: 'वणिक्-मूल्यं सत्यं वा वञ्चना इति परीक्षताम्',
    tileTools: 'सुलभानि उपकरणानि बीजानि च',
    tileToolsSub: 'पुरस्काराङ्कैः अतिरिक्तं छूटं प्राप्नुयात्',
    freePoints: 'निःशुल्क-पुरस्काराङ्काः',
    cropsOnSale: 'विक्रयार्थं सस्यानि',
    acceptNow: 'इदं मूल्यं स्वीकरोतु',
    allLangsBtn: 'सर्वाः २२ भाषाः',
    tollFreeBanner: 'निःशुल्क-२४x७ कृषक-सहायवाणी (२२ भाषाः)',
    callbackBtn: 'निःशुल्क-प्रत्याह्वानम्',
  },
  sd: {
    hello: 'اسلام عليڪم',
    subtitle: 'وچولي کان سواءِ پنهنجو فصل سڌو سنئون وڌيڪ اگهه تي وڪڻو — 100% مفت!',
    callBtn: 'مفت مددگار کي ڪال ڪريو (سنڌي ۾ ڳالهايو)',
    listenBtn: 'ٻڌو',
    backHome: 'هوم تي واپس وڃو',
    tileSell: 'منهنجو فصل وڪڻو (مفت)',
    tileSellSub: 'فصل جي تصوير چونڊيو ۽ 10 سيڪنڊن ۾ لسٽ ڪريو',
    tileOffers: 'خريدارن جا اگهه ڏسو',
    tileOffersSub: 'بهترين اگهه چونڊيو ۽ وڪڻو',
    tileRates: 'اڄ ۽ ايندڙ هفتي جو اگهه',
    tileRatesSub: 'ڄاڻو اگهه وڌندو يا گهٽبو',
    tileScam: 'فراڊ چيڪ ڪريو',
    tileScamSub: 'چيڪ ڪريو واپاري جو اگهه صحيح آهي يا دوکو',
    tileTools: 'سستا اوزار ۽ ٻج',
    tileToolsSub: 'پنهنجي مفت پوائنٽن سان وڌيڪ رعايت حاصل ڪريو',
    freePoints: 'مفت رعايتي پوائنٽس',
    cropsOnSale: 'وڪري لاءِ فصل',
    acceptNow: 'هي اگهه قبول ڪريو',
    allLangsBtn: 'سڀ 22 ٻوليون',
    tollFreeBanner: 'مفت 24x7 ٽول فري ڪسان هيلپ لائين (22 ٻوليون)',
    callbackBtn: 'مفت ڪال بيڪ حاصل ڪريو',
  },
  ks: {
    hello: 'آداب',
    subtitle: 'دلال بغیر پنُن فصل براہِ راست زیٛادٕ قیمتس پیٹھ بیچِو — 100% مُفت!',
    callBtn: 'مُفت مددگارس کال کرِو (کٲشُر منز وَنِو)',
    listenBtn: 'بوزِو',
    backHome: 'ہومس پیٹھ واپس گژھِو',
    tileSell: 'میون فصل بیچِو (مُفت)',
    tileSellSub: 'فصلُک تصویر ژٲرِو تہٕ جلدی لسٹ کرِو',
    tileOffers: 'خریداران ہُند قیمت وُچھِو',
    tileOffersSub: 'بہترین قیمت ژٲرِو تہٕ بیچِو',
    tileRates: 'آزُک تہٕ یِنہٕ والہِ ہفتُک قیمت',
    tileRatesSub: 'زانِو قیمت بڈِ یا کم گژھِ',
    tileScam: 'دھوکہ چیک کرِو',
    tileScamSub: 'چیک کرِو تاجرُک قیمت ٹھیک چھُ یا دھوکہ',
    tileTools: 'سستہٕ اوزار تہٕ بیج',
    tileToolsSub: 'پننین مُفت پوائنٹس سٟتؠ رعایت حٲصل کرِو',
    freePoints: 'مُفت رعایت پوائنٹس',
    cropsOnSale: 'فروخت خٲطرٕ فصل',
    acceptNow: 'یہٕ قیمت قبول کرِو',
    allLangsBtn: 'سٲری 22 زبانہٕ',
    tollFreeBanner: 'مُفت 24x7 ٹول فری کسان ہیلپ لائن (22 زبانہٕ)',
    callbackBtn: 'مُفت کال بیک حٲصل کرِو',
  },
  doi: {
    hello: 'नमस्ते',
    subtitle: 'बिना बिचौलिये अपनी फसल सिद्धी सबतों अच्छे दाम पर बेचो — 100% मुफ़्त!',
    callBtn: 'मुफ़्त मददगार गी कॉल करो (डोगरी च बोलो)',
    listenBtn: 'सुनो',
    backHome: 'होम पर वापस जाओ',
    tileSell: 'मेरी फसल बेचो (मुफ़्त)',
    tileSellSub: 'फसल दी तस्वीर चुनो ते 10 सेकंड च पोस्ट करो',
    tileOffers: 'खरीदारें दे दाम देखो',
    tileOffersSub: 'सबतों अच्छा दाम चुनो ते बेचो',
    tileRates: 'अज्ज ते अगले हफ्ते दा भाव',
    tileRatesSub: 'जानो भाव वधोग जां घटोग',
    tileScam: 'धोखा जाँचो',
    tileScamSub: 'जाँचो व्यापारी दा दाम सही ऐ जां धोखा',
    tileTools: 'सस्ते औजार ते बीज',
    tileToolsSub: 'अपने मुफ़्त पॉइंट्स कन्नै ज्यादा छूट पाओ',
    freePoints: 'मुफ़्त छूट पॉइंट्स',
    cropsOnSale: 'बिक्री आलियां फसलां',
    acceptNow: 'एह दाम मंजूर करो',
    allLangsBtn: 'सारियां 22 भाशाएं',
    tollFreeBanner: 'मुफ़्त 24x7 टोल-फ्री किसान हेल्पलाइन (22 भाशाएं)',
    callbackBtn: 'मुफ़्त कॉलबैक पाओ',
  },
  brx: {
    hello: 'खुलुमबाय',
    subtitle: 'गेजेरनि मानसि गैयालासे नोंथांनि आबादखौ थोंजों बारा बेसेनाव फान — 100% बेंखोब!',
    callBtn: 'बेंखोब मददगिरिनाव फन हर (बर\'आव बुं)',
    listenBtn: 'खोनासं',
    backHome: 'हमआव गिदिंफिन',
    tileSell: 'आंनि आबाद फान (बेंखोब)',
    tileSellSub: 'आबादनि सावगारि सायख आरो 10 सेकेन्डाव पस्ट खालाम',
    tileOffers: 'बायग्राफोरनि बेसेन नाय',
    tileOffersSub: 'सबतों मोजां बेसेन सायख आरो फान',
    tileRates: 'दिनै आरो उननि सप्तानि बेसेन',
    tileRatesSub: 'बेसेन बारायगोन ना खमायगोन मिथि',
    tileScam: 'ठगायनाय आनजाद नाय',
    tileScamSub: 'बेपारिनि बेसेन थार ना नंखाय नाय',
    tileTools: 'खम बेसेननि हाथियार आरो बिगोमा',
    tileToolsSub: 'नोंथांनि बेंखोब पइन्टजों उफ्रा रेहाय मोन',
    freePoints: 'बेंखोब रेहाय पइन्ट',
    cropsOnSale: 'फान्नायाव थानाय आबाद',
    acceptNow: 'बे बेसेनखौ आजाव',
    allLangsBtn: 'गासैबो 22 राव',
    tollFreeBanner: 'बेंखोब 24x7 टोल-फ्रि आबादारि हेल्पलाइन (22 राव)',
    callbackBtn: 'बेंखोब कलबेक मोन',
  },
  mni: {
    hello: 'খুরুমজরি',
    subtitle: 'মরক্কী মীওই য়াওদনা নহাক্কী মহৈ-মরোং হকথেংননা খ্বাইদগী ৱাংবা মমলদা য়োনবীয়ু — ১০০% লেম্না!',
    callBtn: 'লেম্না মতেং পাংবদা কোল তৌবীয়ু (মণিপুরীদা ঙাংবীয়ু)',
    listenBtn: 'তাবীয়ু',
    backHome: 'হোমদা হল্লকউ',
    tileSell: 'ঐগী মহৈ-মরোং য়োনবা (লেম্না)',
    tileSellSub: 'মহৈ-মরোংগী ফোতো খনবীয়ু অমসুং লিস্ত তৌবীয়ু',
    tileOffers: 'লৈবশিংগী মমল য়েংবীয়ু',
    tileOffersSub: 'খ্বাইদগী ফবা মমল খনবীয়ু অমসুং য়োনবীয়ু',
    tileRates: 'ঙসি অমসুং মথংগী চয়োলগী মমল',
    tileRatesSub: 'মমল হেনগৎকদরা হন্থগদরা খঙবীয়ু',
    tileScam: 'নমথাক চেক তৌবীয়ু',
    tileScamSub: 'লল্লোনবগী মমল চুম্বরা নত্রগা নমথাকরা য়েংবীয়ু',
    tileTools: 'অহোংবা খুৎলাই অমসুং মরু',
    tileToolsSub: 'নহাক্কী লেম্না ফংবা পইন্ত শিজিন্নদুনা দিসকাউন্ত লৌবীয়ু',
    freePoints: 'লেম্না দিসকাউন্ত পইন্ত',
    cropsOnSale: 'য়োনবদা লৈরিবা মহৈ-মরোং',
    acceptNow: 'মমল অসি য়াবীয়ু',
    allLangsBtn: 'পুম্নমক লোন ২২',
    tollFreeBanner: 'লেম্না 24x7 তোল-ফ্রি লৌমী হেল্পলাইন (লোন ২২)',
    callbackBtn: 'লেম্না কোলবেক ফংবীয়ু',
  },
  sat: {
    hello: 'ᱡᱚᱦᱟᱨ',
    subtitle: 'ᱫᱟᱞᱟᱞ ᱵᱮᱜᱚᱨ ᱟᱢᱟᱜ ᱪᱟᱥ ᱥᱚᱡᱷᱮ ᱡᱟᱹᱥᱛᱤ ᱫᱟᱢ ᱛᱮ ᱟᱹᱠᱷᱨᱤᱧ ᱢᱮ — 100% ᱯᱷᱨᱤ!',
    callBtn: 'ᱯᱷᱨᱤ ᱜᱚᱲᱚᱭᱤᱡ ᱴᱷᱮᱱ ᱠᱚᱞ ᱢᱮ (ᱥᱟᱱᱛᱟᱲᱤ ᱛᱮ ᱨᱚᱲ ᱢᱮ)',
    listenBtn: 'ᱟᱸᱡᱚᱢ ᱢᱮ',
    backHome: 'ᱚᱲᱟᱜ ᱛᱮ ᱨᱩᱣᱟᱹᱲ ᱢᱮ',
    tileSell: 'ᱤᱧᱟᱜ ᱪᱟᱥ ᱟᱹᱠᱷᱨᱤᱧ ᱢᱮ (ᱯᱷᱨᱤ)',
    tileSellSub: 'ᱪᱟᱥ ᱪᱤᱛᱟᱹᱨ ᱵᱟᱪᱷᱟᱣ ᱢᱮ ᱟᱨ 10 ᱥᱮᱠᱮᱱᱰ ᱨᱮ ᱯᱳᱥᱴ ᱢᱮ',
    tileOffers: 'ᱠᱤᱨᱤᱧᱤᱡ ᱠᱚᱣᱟᱜ ᱫᱟᱢ ᱧᱮᱞ ᱢᱮ',
    tileOffersSub: 'ᱡᱚᱛᱚ ᱠᱷᱚᱱ ᱱᱟᱯᱟᱭ ᱫᱟᱢ ᱵᱟᱪᱷᱟᱣ ᱠᱟᱛᱮ ᱟᱹᱠᱷᱨᱤᱧ ᱢᱮ',
    tileRates: 'ᱛᱮᱦᱮᱧ ᱟᱨ ᱫᱟᱨᱟᱭ ᱦᱟᱯᱛᱟ ᱫᱚᱨ',
    tileRatesSub: 'ᱫᱟᱢ ᱵᱟᱲᱦᱟᱜᱼᱟ ᱥᱮ ᱠᱚᱢᱚᱜᱼᱟ ᱵᱟᱰᱟᱭ ᱢᱮ',
    tileScam: 'ᱴᱷᱚᱠᱟᱣ ᱛᱚᱞᱟᱥ ᱢᱮ',
    tileScamSub: 'ᱵᱮᱯᱟᱨᱤ ᱫᱟᱢ ᱴᱷᱤᱠ ᱜᱮᱭᱟ ᱥᱮ ᱴᱷᱚᱠᱟᱣ ᱧᱮᱞ ᱢᱮ',
    tileTools: 'ᱥᱚᱥᱛᱟ ᱥᱟᱯᱟᱵ ᱟᱨ ᱤᱛᱟᱹ',
    tileToolsSub: 'ᱟᱢᱟᱜ ᱯᱷᱨᱤ ᱯᱚᱭᱮᱱᱴ ᱛᱮ ᱵᱟᱹᱲᱛᱤ ᱪᱷᱩᱴ ᱧᱟᱢ ᱢᱮ',
    freePoints: 'ᱯᱷᱨᱤ ᱪᱷᱩᱴ ᱯᱚᱭᱮᱱᱴ',
    cropsOnSale: 'ᱟᱹᱠᱷᱨᱤᱧ ᱞᱟᱹᱜᱤᱫ ᱪᱟᱥ',
    acceptNow: 'ᱱᱚᱣᱟ ᱫᱟᱢ ᱢᱟᱱᱟᱣ ᱢᱮ',
    allLangsBtn: 'ᱡᱚᱛᱚ 22 ᱯᱟᱹᱨᱥᱤ',
    tollFreeBanner: 'ᱯᱷᱨᱤ 24x7 ᱴᱳᱞ-ᱯᱷᱨᱤ ᱪᱟᱹᱥᱤ ᱦᱮᱞᱯᱞᱟᱭᱤᱱ (22 ᱯᱟᱹᱨᱥᱤ)',
    callbackBtn: 'ᱯᱷᱨᱤ ᱠᱚᱞᱵᱮᱠ ᱧᱟᱢ ᱢᱮ',
  },
};

// Crop names across ALL 22 Scheduled Indian Languages + English
const CROP_PICTURES_22 = [
  {
    name: 'Tomato', emoji: '🍅', defaultPrice: 25,
    kn: 'ಟೊಮೆಟೊ', hi: 'टमाटर', ta: 'தக்காளி', te: 'టమాటా', mr: 'टोमॅटो', ml: 'തക്കാളി',
    bn: 'টমেটো', gu: 'ટામેટા', pa: 'ਟਮਾਟਰ', or: 'ଟମାଟୋ', as: 'বিলাহী', ur: 'ٹماٹر',
    kok: 'टमाटर', ne: 'गोलभेडा', mai: 'टमाटर', sa: 'रक्तवृन्ताकम्', sd: 'ٽماٽو', ks: 'رُووانٛگَن',
    doi: 'टमाटर', brx: 'बिलाति', mni: 'খামেন অসিনবা', sat: 'ᱵᱤᱞᱟᱹᱛᱤ',
  },
  {
    name: 'Arecanut', emoji: '🌴', defaultPrice: 480,
    kn: 'ಅಡಿಕೆ', hi: 'सुपारी', ta: 'பாக்கு', te: 'వక్క', mr: 'सुपारी', ml: 'അടയ്ക്ക',
    bn: 'সুপারি', gu: 'સોપારી', pa: 'ਸੁਪਾਰੀ', or: 'ଗୁଆ', as: 'তামোল', ur: 'سپاری',
    kok: 'फोपळ', ne: 'सुपारी', mai: 'सुपारी', sa: 'पूगफलम्', sd: 'سوپاري', ks: 'سپاری',
    doi: 'सुपारी', brx: 'गोइ', mni: 'ক্বা', sat: 'ᱜᱩᱣᱟᱹ',
  },
  {
    name: 'Onion', emoji: '🧅', defaultPrice: 30,
    kn: 'ಈರುಳ್ಳಿ', hi: 'प्याज', ta: 'வெங்காயம்', te: 'ఉల్లిపాయ', mr: 'कांदा', ml: 'ഉള്ളി',
    bn: 'পেঁয়াজ', gu: 'ડુંગળી', pa: 'ਪਿਆਜ਼', or: 'ପିଆଜ', as: 'পিয়াজ', ur: 'پیاز',
    kok: 'कांदो', ne: 'प्याज', mai: 'प्याज', sa: 'पलाण्डुः', sd: 'بصر', ks: 'گَنٛڈٕ',
    doi: 'गंडा', brx: 'फियाज', mni: 'তিলহৌ', sat: 'ᱯᱤᱭᱟᱹᱡᱽ',
  },
  {
    name: 'Byadgi Chilli', emoji: '🌶️', defaultPrice: 240,
    kn: 'ಬ್ಯಾಡಗಿ ಮೆಣಸಿನಕಾಯಿ', hi: 'ब्याडगी मिर्च', ta: 'மிளகாய்', te: 'మిరప', mr: 'मिरची', ml: 'മുളക്',
    bn: 'মরিচ', gu: 'મરચા', pa: 'ਮਿਰਚ', or: 'ଲଙ୍କା', as: 'জলকীয়া', ur: 'مرچ',
    kok: 'मिरसांग', ne: 'खुर्सानी', mai: 'मिरचाइ', sa: 'मरीचिका', sd: 'مرچ', ks: 'مَرژٕوانٛگَن',
    doi: 'मिर्च', brx: 'बानलु', mni: 'মোরোক', sat: 'ᱢᱟᱹᱨᱤᱪ',
  },
  {
    name: 'Rice (Paddy)', emoji: '🌾', defaultPrice: 28,
    kn: 'ಭತ್ತ / ಅಕ್ಕಿ', hi: 'धान / चावल', ta: 'நெல்', te: 'వరి', mr: 'भात', ml: 'നെല്ല്',
    bn: 'ধান / চাল', gu: 'ડાંગર / ચોખા', pa: 'ਝੋਨਾ / ਚਾਵਲ', or: 'ଧାନ / ଚାଉଳ', as: 'ধান / চাউল', ur: 'دھان / چاول',
    kok: 'भात', ne: 'धान / चामल', mai: 'धान / चाउर', sa: 'धान्यम्', sd: 'چانور', ks: 'تومُل',
    doi: 'धान', brx: 'माइ', mni: 'ফৌ / চেং', sat: 'ᱦᱩᱲᱩ',
  },
  {
    name: 'Wheat', emoji: '🌿', defaultPrice: 27,
    kn: 'ಗೋಧಿ', hi: 'गेहूं', ta: 'கோதுமை', te: 'గోధుమ', mr: 'गहू', ml: 'ഗോതമ്പ്',
    bn: 'গম', gu: 'ઘઉં', pa: 'ਕਣਕ', or: 'ଗହମ', as: 'ঘেঁহু', ur: 'گندم',
    kok: 'गंव', ne: 'गहुँ', mai: 'गहूम', sa: 'गोधूमः', sd: 'ڪڻڪ', ks: 'کٔنک',
    doi: 'कणक', brx: 'गम', mni: 'গেহু', sat: 'ᱜᱚᱦᱚᱢ',
  },
  {
    name: 'Cotton', emoji: '☁️', defaultPrice: 70,
    kn: 'ಹತ್ತಿ', hi: 'कपास', ta: 'பருத்தி', te: 'పత్తి', mr: 'कापूस', ml: 'പരുത്തി',
    bn: 'তুলা', gu: 'કપાસ', pa: 'ਕਪਾਹ', or: 'କପା', as: 'কপাহ', ur: 'کپاس',
    kok: 'कापूस', ne: 'कपास', mai: 'कपास', sa: 'कार्पासः', sd: 'ڪپهه', ks: 'کپاس',
    doi: 'कपास', brx: 'खुन', mni: 'লসিং', sat: 'ᱛᱩᱞᱟᱹᱢ',
  },
  {
    name: 'Sugarcane', emoji: '🎋', defaultPrice: 4,
    kn: 'ಕಬ್ಬು', hi: 'गन्ना', ta: 'கரும்பு', te: 'చెరకు', mr: 'ऊस', ml: 'കരിമ്പ്',
    bn: 'আখ', gu: 'શેરડી', pa: 'ਗੰਨਾ', or: 'ଆଖୁ', as: 'কুঁহিয়াৰ', ur: 'گنا',
    kok: 'ऊस', ne: 'उखु', mai: 'कुसियार', sa: 'इक्षुः', sd: 'ڪمند', ks: 'گنا',
    doi: 'गन्ना', brx: 'कुसियार', mni: 'চু', sat: 'ᱟᱹᱠᱷ',
  },
];

// Toll-Free Call Modal UI Strings & IVR Button Labels in ALL 22 Languages + English
const CALL_UI = {
  en: {
    badge: 'FREE TOLL-FREE VOICE CALL',
    title: 'Kisan AI Toll-Free Helpline (All 22 Languages)',
    sub: 'Speak in ANY of the 22 Indian languages — AI understands & answers in the EXACT SAME language!',
    step1: 'Step 1: Tap Your Language (All 22 Scheduled Indian Languages)',
    connectBtn: 'Connect Free Voice Call Now',
    callbackTitle: 'Or Request Free Instant Callback to Your Phone',
    callbackBtn: 'Call My Phone FREE',
    directDial: 'Direct Phone Dial',
    govtHelpline: 'Govt. Kisan Call Centre',
    tapSpeak: 'Tap & Speak in',
    listening: 'Listening in',
    hearVoice: 'Hear Voice',
    endCall: 'End Call',
    ivr: {
      '1': 'Sell Now or Wait?',
      '2': 'Check My Offers',
      '3': 'Guide Me to Sell',
      '4': 'Scam Alerts',
      '5': 'Accept Best Bid',
      '6': 'Order Tool w/ Pts',
    },
  },
  kn: {
    badge: 'ಉಚಿತ ಟೋಲ್-ಫ್ರೀ ಧ್ವನಿ ಕರೆ',
    title: 'ಕಿಸಾನ್ AI ಟೋಲ್-ಫ್ರೀ ಸಹಾಯವಾಣಿ (ಎಲ್ಲಾ 22 ಭಾಷೆಗಳು)',
    sub: 'ಯಾವುದೇ 22 ಭಾಷೆಯಲ್ಲಿ ಮಾತನಾಡಿ — AI ಅದೇ ಭಾಷೆಯಲ್ಲಿ ಉತ್ತರಿಸುತ್ತದೆ!',
    step1: 'ಹಂತ 1: ನಿಮ್ಮ ಭಾಷೆ ಆಯ್ಕೆಮಾಡಿ (ಎಲ್ಲಾ 22 ಭಾರತೀಯ ಭಾಷೆಗಳು)',
    connectBtn: 'ಈಗಲೇ ಉಚಿತ ಧ್ವನಿ ಕರೆ ಸಂಪರ್ಕಿಸಿ',
    callbackTitle: 'ಅಥವಾ ನಿಮ್ಮ ಫೋನ್‌ಗೆ ಉಚಿತ ಕಾಲ್‌ಬ್ಯಾಕ್ ಪಡೆಯಿರಿ',
    callbackBtn: 'ನನಗೆ ಉಚಿತ ಕರೆ ಮಾಡಿ',
    directDial: 'ನೇರ ಫೋನ್ ಡಯಲ್',
    govtHelpline: 'ಸರ್ಕಾರಿ ಕಿಸಾನ್ ಕಾಲ್ ಸೆಂಟರ್',
    tapSpeak: 'ಒತ್ತಿ ಮಾತನಾಡಿ:',
    listening: 'ಕೇಳಿಸಿಕೊಳ್ಳುತ್ತಿದೆ:',
    hearVoice: 'ಧ್ವನಿ ಕೇಳಿ',
    endCall: 'ಕರೆ ಮುಗಿಸಿ',
    ivr: {
      '1': 'ಈಗ ಮಾರಬೇಕೇ/ಕಾಯಬೇಕೇ?',
      '2': 'ನನ್ನ ಬಿಡ್‌ಗಳನ್ನು ನೋಡಿ',
      '3': 'ಬೆಳೆ ಮಾರಲು ಮಾರ್ಗದರ್ಶನ',
      '4': 'ವಂಚನೆ ಎಚ್ಚರಿಕೆಗಳು',
      '5': 'ಅತ್ಯುತ್ತಮ ಬಿಡ್ ಒಪ್ಪಿ',
      '6': 'ಪಾಯಿಂಟ್ಸ್‌ನಿಂದ ಉಪಕರಣ',
    },
  },
  hi: {
    badge: 'मुफ़्त टोल-फ्री वॉइस कॉल',
    title: 'किसान AI टोल-फ्री हेल्पलाइन (सभी 22 भाषाएँ)',
    sub: 'किसी भी 22 भारतीय भाषा में बोलें — AI उसी भाषा में जवाब देगा!',
    step1: 'कदम 1: अपनी भाषा चुनें (सभी 22 भारतीय भाषाएँ)',
    connectBtn: 'अभी मुफ़्त वॉइस कॉल जोड़ें',
    callbackTitle: 'या अपने फ़ोन पर मुफ़्त कॉलबैक पाएँ',
    callbackBtn: 'मेरे फ़ोन पर मुफ़्त कॉल करें',
    directDial: 'सीधा फ़ोन डायल',
    govtHelpline: 'सरकारी किसान कॉल सेंटर',
    tapSpeak: 'दबाएँ और बोलें:',
    listening: 'सुन रहा हूँ:',
    hearVoice: 'आवाज़ सुनें',
    endCall: 'कॉल काटें',
    ivr: {
      '1': 'अभी बेचें या रुकें?',
      '2': 'मेरी बोलियाँ देखें',
      '3': 'फसल बेचने में मदद',
      '4': 'धोखाधड़ी अलर्ट',
      '5': 'सबसे अच्छी बोली मंजूर',
      '6': 'पॉइंट्स से उपकरण',
    },
  },
  ta: {
    badge: 'இலவச டோல்-ஃப்ரீ குரல் அழைப்பு',
    title: 'கிசான் AI டோல்-ஃப்ரீ உதவி எண் (22 மொழிகள்)',
    sub: 'எந்த 22 இந்திய மொழியிலும் பேசுங்கள் — அதே மொழியில் பதில் கிடைக்கும்!',
    step1: 'படி 1: உங்கள் மொழியைத் தேர்ந்தெடுக்கவும் (22 மொழிகள்)',
    connectBtn: 'இப்போதே இலவச அழைப்பை இணைக்கவும்',
    callbackTitle: 'அல்லது உங்கள் தொலைபேசிக்கு இலவச அழைப்பு பெறுங்கள்',
    callbackBtn: 'இலவசமாக அழைக்கவும்',
    directDial: 'நேரடி அழைப்பு',
    govtHelpline: 'அரசு கிசான் கால் சென்டர்',
    tapSpeak: 'தொட்டு பேசுங்கள்:',
    listening: 'கேட்கிறது:',
    hearVoice: 'குரலைக் கேள்',
    endCall: 'அழைப்பை முடி',
    ivr: {
      '1': 'இப்போது விற்கலாமா?',
      '2': 'எனது ஏலங்களைப் பார்',
      '3': 'விற்க வழிகாட்டு',
      '4': 'மோசடி எச்சரிக்கை',
      '5': 'சிறந்த ஏலம் ஏற்று',
      '6': 'புள்ளிகளில் கருவி',
    },
  },
  te: {
    badge: 'ఉచిత టోల్-ఫ్రీ వాయిస్ కాల్',
    title: 'కిసాన్ AI టోల్-ఫ్రీ హెల్ప్‌లైన్ (22 భాషలు)',
    sub: 'ఏ 22 భారతీయ భాషలోనైనా మాట్లాడండి — అదే భాషలో సమాధానం వస్తుంది!',
    step1: 'దశ 1: మీ భాషను ఎంచుకోండి (22 భారతీయ భాషలు)',
    connectBtn: 'ఇప్పుడే ఉచిత వాయిస్ కాల్ కలపండి',
    callbackTitle: 'లేదా మీ ఫోన్‌కు ఉచిత కాల్‌బ్యాక్ పొందండి',
    callbackBtn: 'నాకు ఉచిత కాల్ చేయండి',
    directDial: 'నేరుగా డయల్ చేయండి',
    govtHelpline: 'ప్రభుత్వ కిసాన్ కాల్ సెంటర్',
    tapSpeak: 'నొక్కి మాట్లాడండి:',
    listening: 'వింటోంది:',
    hearVoice: 'వాయిస్ వినండి',
    endCall: 'కాల్ ముగించు',
    ivr: {
      '1': 'ఇప్పుడు అమ్మాలా ఆగాలా?',
      '2': 'నా ఆఫర్లు చూడు',
      '3': 'అమ్మకానికి మార్గదర్శనం',
      '4': 'మోసం హెచ్చరికలు',
      '5': 'ఉత్తమ బిడ్ అంగీకరించు',
      '6': 'పాయింట్లతో పరికరం',
    },
  },
  mr: {
    badge: 'मोफत टोल-फ्री व्हॉइस कॉल',
    title: 'किसान AI टोल-फ्री हेल्पलाइन (सर्व 22 भाषा)',
    sub: 'कोणत्याही 22 भारतीय भाषेत बोला — AI त्याच भाषेत उत्तर देईल!',
    step1: 'पायरी 1: तुमची भाषा निवडा (सर्व 22 भारतीय भाषा)',
    connectBtn: 'आताच मोफत व्हॉइस कॉल जोडा',
    callbackTitle: 'किंवा तुमच्या फोनवर मोफत कॉलबॅक मिळवा',
    callbackBtn: 'मला मोफत कॉल करा',
    directDial: 'थेट फोन डायल',
    govtHelpline: 'सरकारी किसान कॉल सेंटर',
    tapSpeak: 'दाबा आणि बोला:',
    listening: 'ऐकत आहे:',
    hearVoice: 'आवाज ऐका',
    endCall: 'कॉल बंद करा',
    ivr: {
      '1': 'आता विकावे की थांबावे?',
      '2': 'माझ्या बोली पहा',
      '3': 'विक्रीसाठी मार्गदर्शन',
      '4': 'फसवणूक इशारे',
      '5': 'सर्वोत्तम बोली स्वीकारा',
      '6': 'पॉइंट्सने अवजारे',
    },
  },
  ml: {
    badge: 'സൗജന്യ ടോൾ-ഫ്രീ വോയ്സ് കോൾ',
    title: 'കിസാൻ AI ടോൾ-ഫ്രീ ഹെൽപ്പ്‌ലൈൻ (22 ഭാഷകൾ)',
    sub: 'ഏത് 22 ഭാഷയിലും സംസാരിക്കൂ — അതേ ഭാഷയിൽ മറുപടി ലഭിക്കും!',
    step1: 'ഘട്ടം 1: നിങ്ങളുടെ ഭാഷ തിരഞ്ഞെടുക്കൂ (22 ഭാഷകൾ)',
    connectBtn: 'ഇപ്പോൾ സൗജന്യ വോയ്സ് കോൾ കണക്റ്റ് ചെയ്യൂ',
    callbackTitle: 'അല്ലെങ്കിൽ ഫോണിലേക്ക് സൗജന്യ കോൾബാക്ക് നേടൂ',
    callbackBtn: 'സൗജന്യമായി വിളിക്കൂ',
    directDial: 'നേരിട്ട് ഡയൽ ചെയ്യൂ',
    govtHelpline: 'ഗവ. കിസാൻ കോൾ സെന്റർ',
    tapSpeak: 'അമർത്തി സംസാരിക്കൂ:',
    listening: 'കേൾക്കുന്നു:',
    hearVoice: 'ശബ്ദം കേൾക്കൂ',
    endCall: 'കോൾ അവസാനിപ്പിക്കൂ',
    ivr: {
      '1': 'ഇപ്പോൾ വിൽക്കണോ?',
      '2': 'എന്റെ ഓഫറുകൾ',
      '3': 'വിൽക്കാൻ സഹായം',
      '4': 'തട്ടിപ്പ് മുന്നറിയിപ്പ്',
      '5': 'മികച്ച ബിഡ് സ്വീകരിക്കൂ',
      '6': 'പോയിന്റിൽ ഉപകരണം',
    },
  },
  bn: {
    badge: 'বিনামূল্যে টোল-ফ্রি ভয়েস কল',
    title: 'কিষান AI টোল-ফ্রি হেল্পলাইন (২২টি ভাষা)',
    sub: 'যেকোনো ২২টি ভারতীয় ভাষায় বলুন — AI সেই ভাষাতেই উত্তর দেবে!',
    step1: 'ধাপ ১: আপনার ভাষা বেছে নিন (সব ২২টি ভাষা)',
    connectBtn: 'এখনই ফ্রি ভয়েস কল সংযোগ করুন',
    callbackTitle: 'অথবা আপনার ফোনে ফ্রি কলব্যাক পান',
    callbackBtn: 'আমাকে ফ্রি কল করুন',
    directDial: 'সরাসরি ডায়াল',
    govtHelpline: 'সরকারি কিষান কল সেন্টার',
    tapSpeak: 'ট্যাপ করে বলুন:',
    listening: 'শুনছে:',
    hearVoice: 'ভয়েস শুনুন',
    endCall: 'কল শেষ করুন',
    ivr: {
      '1': 'এখন বিক্রি না অপেক্ষা?',
      '2': 'আমার অফার দেখুন',
      '3': 'বিক্রির গাইড',
      '4': 'প্রতারণা সতর্কতা',
      '5': 'সেরা বিড গ্রহণ',
      '6': 'পয়েন্টে যন্ত্রপাতি',
    },
  },
  gu: {
    badge: 'મફત ટોલ-ફ્રી વોઇસ કોલ',
    title: 'કિસાન AI ટોલ-ફ્રી હેલ્પલાઇન (22 ભાષાઓ)',
    sub: 'કોઈપણ 22 ભારતીય ભાષામાં બોલો — AI તે જ ભાષામાં જવાબ આપશે!',
    step1: 'પગલું 1: તમારી ભાષા પસંદ કરો (બધી 22 ભાષાઓ)',
    connectBtn: 'હમણાં મફત વોઇસ કોલ જોડો',
    callbackTitle: 'અથવા તમારા ફોન પર મફત કોલબેક મેળવો',
    callbackBtn: 'મને મફત કોલ કરો',
    directDial: 'સીધો ડાયલ',
    govtHelpline: 'સરકારી કિસાન કોલ સેન્ટર',
    tapSpeak: 'દબાવીને બોલો:',
    listening: 'સાંભળી રહ્યું છે:',
    hearVoice: 'અવાજ સાંભળો',
    endCall: 'કોલ બંધ કરો',
    ivr: {
      '1': 'અત્યારે વેચવું કે રાહ જોવી?',
      '2': 'મારી બોલી જુઓ',
      '3': 'વેચાણ માર્ગદર્શન',
      '4': 'છેતરપિંડી એલર્ટ',
      '5': 'શ્રેષ્ઠ બોલી સ્વીકારો',
      '6': 'પોઇન્ટ્સથી સાધનો',
    },
  },
  pa: {
    badge: 'ਮੁਫ਼ਤ ਟੋਲ-ਫ੍ਰੀ ਵੌਇਸ ਕਾਲ',
    title: 'ਕਿਸਾਨ AI ਟੋਲ-ਫ੍ਰੀ ਹੈਲਪਲਾਈਨ (22 ਭਾਸ਼ਾਵਾਂ)',
    sub: 'ਕਿਸੇ ਵੀ 22 ਭਾਰਤੀ ਭਾਸ਼ਾ ਵਿੱਚ ਬੋਲੋ — AI ਉਸੇ ਭਾਸ਼ਾ ਵਿੱਚ ਜਵਾਬ ਦੇਵੇਗਾ!',
    step1: 'ਕਦਮ 1: ਆਪਣੀ ਭਾਸ਼ਾ ਚੁਣੋ (ਸਾਰੀਆਂ 22 ਭਾਸ਼ਾਵਾਂ)',
    connectBtn: 'ਹੁਣੇ ਮੁਫ਼ਤ ਵੌਇਸ ਕਾਲ ਜੋੜੋ',
    callbackTitle: 'ਜਾਂ ਆਪਣੇ ਫ਼ੋਨ ’ਤੇ ਮੁਫ਼ਤ ਕਾਲਬੈਕ ਲਓ',
    callbackBtn: 'ਮੈਨੂੰ ਮੁਫ਼ਤ ਕਾਲ ਕਰੋ',
    directDial: 'ਸਿੱਧਾ ਡਾਇਲ',
    govtHelpline: 'ਸਰਕਾਰੀ ਕਿਸਾਨ ਕਾਲ ਸੈਂਟਰ',
    tapSpeak: 'ਦਬਾਓ ਅਤੇ ਬੋਲੋ:',
    listening: 'ਸੁਣ ਰਿਹਾ ਹੈ:',
    hearVoice: 'ਆਵਾਜ਼ ਸੁਣੋ',
    endCall: 'ਕਾਲ ਕੱਟੋ',
    ivr: {
      '1': 'ਹੁਣ ਵੇਚਾਂ ਜਾਂ ਉਡੀਕ?',
      '2': 'ਮੇਰੀਆਂ ਬੋਲੀਆਂ',
      '3': 'ਵੇਚਣ ਲਈ ਮਦਦ',
      '4': 'ਧੋਖਾਧੜੀ ਅਲਰਟ',
      '5': 'ਸਭ ਤੋਂ ਵਧੀਆ ਬੋਲੀ',
      '6': 'ਪੁਆਇੰਟਾਂ ਨਾਲ ਔਜ਼ਾਰ',
    },
  },
  or: {
    badge: 'ମାଗଣା ଟୋଲ୍-ଫ୍ରି ଭଏସ୍ କଲ୍',
    title: 'କିଷାନ AI ଟୋଲ୍-ଫ୍ରି ହେଲ୍ପଲାଇନ୍ (22 ଭାଷା)',
    sub: 'ଯେକୌଣସି 22 ଭାରତୀୟ ଭାଷାରେ କୁହନ୍ତୁ — AI ସେହି ଭାଷାରେ ଉତ୍ତର ଦେବ!',
    step1: 'ପଦକ୍ଷେପ 1: ଆପଣଙ୍କ ଭାଷା ବାଛନ୍ତୁ (22 ଭାଷା)',
    connectBtn: 'ଏବେ ମାଗଣା ଭଏସ୍ କଲ୍ ସଂଯୋଗ କରନ୍ତୁ',
    callbackTitle: 'କିମ୍ବା ଆପଣଙ୍କ ଫୋନକୁ ମାଗଣା କଲବ୍ୟାକ୍ ପାଆନ୍ତୁ',
    callbackBtn: 'ମୋତେ ମାଗଣା କଲ୍ କରନ୍ତୁ',
    directDial: 'ସିଧା ଡାୟାଲ୍',
    govtHelpline: 'ସରକାରୀ କିଷାନ କଲ୍ ସେଣ୍ଟର',
    tapSpeak: 'ଟ୍ୟାପ୍ କରି କୁହନ୍ତୁ:',
    listening: 'ଶୁଣୁଛି:',
    hearVoice: 'ଭଏସ୍ ଶୁଣନ୍ତୁ',
    endCall: 'କଲ୍ କାଟନ୍ତୁ',
    ivr: {
      '1': 'ଏବେ ବିକିବି ନା ଅପେକ୍ଷା?',
      '2': 'ମୋ ଅଫର ଦେଖନ୍ତୁ',
      '3': 'ବିକ୍ରି ମାର୍ଗଦର୍ଶନ',
      '4': 'ଠକେଇ ସତର୍କତା',
      '5': 'ଶ୍ରେଷ୍ଠ ବିଡ୍ ଗ୍ରହଣ',
      '6': 'ପଏଣ୍ଟରେ ଯନ୍ତ୍ରପାତି',
    },
  },
  as: {
    badge: 'বিনামূলীয়া টোল-ফ্ৰী ভয়েচ কল',
    title: 'কিষান AI টোল-ফ্ৰী হেল্পলাইন (২২ ভাষা)',
    sub: 'যিকোনো ২২ টা ভাষাত কওক — AI একেটা ভাষাতেই উত্তৰ দিব!',
    step1: 'পদক্ষেপ ১: আপোনাৰ ভাষা বাছনি কৰক (২২ ভাষা)',
    connectBtn: 'এতিয়াই বিনামূলীয়া ভয়েচ কল কৰক',
    callbackTitle: 'বা আপোনাৰ ফোনত বিনামূলীয়া কলবেক পাওক',
    callbackBtn: 'মোক বিনামূলীয়া কল কৰক',
    directDial: 'পোনপটীয়া ডায়েল',
    govtHelpline: 'চৰকাৰী কিষান কল চেণ্টাৰ',
    tapSpeak: 'টিপি কওক:',
    listening: 'শুনি আছে:',
    hearVoice: 'ভয়েচ শুনক',
    endCall: 'কল শেষ কৰক',
    ivr: {
      '1': 'এতিয়া বিক্ৰী নে অপেক্ষা?',
      '2': 'মোৰ অফাৰ চাওক',
      '3': 'বিক্ৰী সহায়',
      '4': 'প্ৰতাৰণা সতৰ্কবাণী',
      '5': 'শ্ৰেষ্ঠ বিড গ্ৰহণ',
      '6': 'পইণ্টেৰে সঁজুলি',
    },
  },
  ur: {
    badge: 'مفت ٹول فری وائس کال',
    title: 'کسان AI ٹول فری ہیلپ لائن (تمام 22 زبانیں)',
    sub: 'کسی بھی 22 ہندوستانی زبان میں بولیں — AI اسی زبان میں جواب دے گا!',
    step1: 'مرحلہ 1: اپنی زبان منتخب کریں (22 زبانیں)',
    connectBtn: 'ابھی مفت وائس کال جوڑیں',
    callbackTitle: 'یا اپنے فون پر مفت کال بیک حاصل کریں',
    callbackBtn: 'مجھے مفت کال کریں',
    directDial: 'براہِ راست ڈائل',
    govtHelpline: 'سرکاری کسان کال سینٹر',
    tapSpeak: 'دبائیں اور بولیں:',
    listening: 'سن رہا ہے:',
    hearVoice: 'آواز سنیں',
    endCall: 'کال بند کریں',
    ivr: {
      '1': 'ابھی بیچیں یا انتظار؟',
      '2': 'میری بولیاں دیکھیں',
      '3': 'بیچنے کی رہنمائی',
      '4': 'دھوکہ دہی الرٹ',
      '5': 'بہترین بولی قبول',
      '6': 'پوائنٹس سے آلات',
    },
  },
};

function t(lang, key) {
  return (UI_STRINGS[lang] && UI_STRINGS[lang][key]) || UI_STRINGS.en[key] || key;
}

function getS(lang, key) {
  return (SIMPLE_TEXT[lang] && SIMPLE_TEXT[lang][key]) || SIMPLE_TEXT.en[key] || key;
}

function getCropLocalName(cropObj, lang) {
  return cropObj[lang] || cropObj.name;
}

function getCallT(lang, key) {
  const dict = CALL_UI[lang] || CALL_UI.en;
  if (key.startsWith('ivr.')) {
    const k = key.split('.')[1];
    return (dict.ivr && dict.ivr[k]) || CALL_UI.en.ivr[k] || k;
  }
  return dict[key] || CALL_UI.en[key] || key;
}

// ==============================================================================
// SECTION: api.js
// ==============================================================================
const isViteDev = typeof window !== 'undefined' && (window.location.port === '5173' || window.location.protocol === 'file:' || window.location.origin === 'null');
const API_BASE =
  import.meta.env.VITE_API_URL ||
  (isViteDev ? 'http://localhost:8000' : (typeof window !== 'undefined' ? window.location.origin : 'http://localhost:8000'));

const socket = io(API_BASE, {
  transports: ['websocket', 'polling'],
  autoConnect: true,
});

function getStoredToken() {
  return localStorage.getItem('agriconnect_token') || '';
}

function setStoredToken(token) {
  if (token) localStorage.setItem('agriconnect_token', token);
  else localStorage.removeItem('agriconnect_token');
}

async function apiFetch(path, options = {}) {
  const token = getStoredToken();
  const headers = {
    ...(options.body instanceof FormData ? {} : { 'Content-Type': 'application/json' }),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {}),
  };

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    let errText = data.message || `Request failed (${res.status})`;
    if (typeof data.detail === 'string') {
      errText = data.detail;
    } else if (Array.isArray(data.detail)) {
      errText = data.detail.map((d) => d.msg || JSON.stringify(d)).join(', ');
    }
    throw new Error(errText);
  }
  return data;
}

function formatINR(val) {
  const num = Number(val || 0);
  return '₹' + num.toLocaleString('en-IN', { maximumFractionDigits: 2 });
}

// Persistent shared HTML5 Audio player unlocked synchronously on mobile tap for natural Indian neural TTS
let _sharedAudio = null;
let _activeAudioUrl = null;

function getSharedAudio() {
  if (typeof window === 'undefined') return null;
  if (!_sharedAudio) {
    _sharedAudio = new Audio();
    _sharedAudio.preload = 'auto';
  }
  return _sharedAudio;
}

// Tiny silent WAV to unlock iOS Safari & Android Chrome media playback inside user gesture
const SILENT_WAV =
  'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';

function unlockMobileTtsAudio() {
  try {
    const audio = getSharedAudio();
    if (audio) {
      audio.src = SILENT_WAV;
      audio.play().catch(() => {});
    }
  } catch {
    // ignore
  }
}

function stopNeuralSpeech() {
  try {
    if (_sharedAudio) {
      _sharedAudio.pause();
      _sharedAudio.currentTime = 0;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  } catch {
    // ignore
  }
}

async function speakNeuralLanguage(text, langCode = 'kn', { onStart, onEnd, speechCode } = {}) {
  if (!text) return;
  stopNeuralSpeech();

  try {
    const res = await fetch(`${API_BASE}/api/voice-call/tts`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, language: langCode }),
    });
    if (res.ok) {
      const blob = await res.blob();
      if (blob.size > 200) {
        const audio = getSharedAudio();
        if (_activeAudioUrl) URL.revokeObjectURL(_activeAudioUrl);
        _activeAudioUrl = URL.createObjectURL(blob);
        audio.src = _activeAudioUrl;
        audio.onplay = () => onStart && onStart();
        audio.onended = () => onEnd && onEnd();
        audio.onerror = () => onEnd && onEnd();
        await audio.play();
        return;
      }
    }
  } catch {
    // Fallback below if network TTS fails
  }

  // Fallback to browser SpeechSynthesis
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      const utter = new SpeechSynthesisUtterance(text.replace(/[*#•✅📊📈🎁💡🚨🌱]/g, ''));
      utter.lang = speechCode || `${langCode}-IN`;
      utter.rate = 0.95;
      utter.onstart = () => onStart && onStart();
      utter.onend = () => onEnd && onEnd();
      utter.onerror = () => onEnd && onEnd();
      window.speechSynthesis.speak(utter);
    } catch {
      if (onEnd) onEnd();
    }
  } else if (onEnd) {
    onEnd();
  }
}

// ==============================================================================
// SECTION: components/AuthModal.jsx
// ==============================================================================
function AuthModal({ languages, demoAccounts, onSuccess, onClose, closable = true }) {
  const [mode, setMode] = useState('demo'); // demo | register | login
  const [role, setRole] = useState('farmer');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [sentOtpHint, setSentOtpHint] = useState('');
  const [name, setName] = useState('');
  const [location, setLocation] = useState('Shivamogga');
  const [district, setDistrict] = useState('Shivamogga');
  const [cropsGrown, setCropsGrown] = useState('Tomato, Arecanut, Rice (Paddy)');
  const [farmSize, setFarmSize] = useState('4.5');
  const [businessName, setBusinessName] = useState('');
  const [preferredLanguage, setPreferredLanguage] = useState('kn');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [infoMsg, setInfoMsg] = useState('');

  async function handleRequestOtp() {
    setError('');
    setInfoMsg('');
    if (!phone || phone.trim().length < 8) {
      setError('Enter a valid 10-digit mobile number.');
      return;
    }
    setLoading(true);
    try {
      const res = await apiFetch('/api/auth/request-otp', {
        method: 'POST',
        body: JSON.stringify({ phone: phone.trim() }),
      });
      setSentOtpHint(res.demo_otp);
      setOtp(res.demo_otp);
      setInfoMsg(`Sandbox OTP sent to ${phone.trim()}: ${res.demo_otp} (auto-filled for quick testing)`);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleRegister(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await apiFetch('/api/auth/register', {
        method: 'POST',
        body: JSON.stringify({
          name,
          phone: phone.trim(),
          otp: otp || '123456',
          role,
          location,
          district,
          state: 'Karnataka',
          crops_grown: cropsGrown,
          farm_size_acres: parseFloat(farmSize) || 2.0,
          business_name: businessName,
          preferred_language: preferredLanguage,
        }),
      });
      setStoredToken(res.token);
      onSuccess(res.user, res.message);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleLogin(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await apiFetch('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({
          phone: phone.trim(),
          otp: (otp || '123456').trim(),
          name: name.trim() || undefined,
          role,
          district,
          preferred_language: preferredLanguage,
        }),
      });
      setStoredToken(res.token);
      onSuccess(res.user, res.message || `Welcome, ${res.user.name}!`);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleDemoLogin(accountPhone) {
    setError('');
    setLoading(true);
    try {
      const res = await apiFetch('/api/auth/demo-login', {
        method: 'POST',
        body: JSON.stringify({ phone: accountPhone }),
      });
      setStoredToken(res.token);
      onSuccess(res.user, `Signed in as ${res.user.name} (${res.user.role.toUpperCase()})`);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm">
      <div className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl border border-slate-200">
        {closable && (
          <button
            onClick={onClose}
            className="absolute right-4 top-4 rounded-full p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-5 w-5" />
          </button>
        )}

        <div className="bg-gradient-to-r from-emerald-700 via-emerald-600 to-teal-600 px-6 py-5 text-white">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-100">
            <Sparkles className="h-4 w-4" /> MandiDirect • Direct Agricultural Exchange
          </div>
          <h2 className="mt-1 text-2xl font-bold">Farmer & Buyer Access Portal</h2>
          <p className="mt-1 text-sm text-emerald-50">
            Free forever for Indian farmers (₹0 registration/subscription) • Optional prepaid wallet for buyers • 22 Scheduled Languages
          </p>
        </div>

        {/* Mode Tabs */}
        <div className="flex overflow-x-auto border-b border-slate-200 bg-slate-50 px-3 sm:px-6 pt-3">
          {[
            { id: 'demo', label: 'Demo Accounts' },
            { id: 'login', label: 'Mobile OTP Login' },
            { id: 'register', label: 'New Registration (Free)' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => { setMode(tab.id); setError(''); }}
              className={`mr-1.5 shrink-0 rounded-t-lg px-3 sm:px-4 py-2.5 text-xs sm:text-sm font-semibold transition ${
                mode === tab.id
                  ? 'bg-white text-emerald-700 border-x border-t border-slate-200 -mb-px'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="p-4 sm:p-6">
          {error && (
            <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          )}
          {infoMsg && (
            <div className="mb-4 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
              {infoMsg}
            </div>
          )}

          {mode === 'demo' && (
            <div>
              <p className="mb-4 text-sm text-slate-600">
                Instantly explore any role for judging or split-screen live bidding demos (Farmer vs. multiple Buyers vs. Admin):
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                {demoAccounts.map((acc) => (
                  <button
                    key={acc.id}
                    disabled={loading}
                    onClick={() => handleDemoLogin(acc.phone)}
                    className="flex items-start gap-3 rounded-xl border border-slate-200 p-3.5 text-left transition hover:border-emerald-500 hover:bg-emerald-50/40"
                  >
                    <div
                      className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
                        acc.role === 'farmer'
                          ? 'bg-emerald-100 text-emerald-700'
                          : acc.role === 'buyer'
                          ? 'bg-blue-100 text-blue-700'
                          : 'bg-purple-100 text-purple-700'
                      }`}
                    >
                      {acc.role === 'farmer' ? (
                        <Sprout className="h-5 w-5" />
                      ) : acc.role === 'buyer' ? (
                        <ShoppingBag className="h-5 w-5" />
                      ) : (
                        <ShieldCheck className="h-5 w-5" />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate font-semibold text-slate-900">{acc.name}</span>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[11px] font-bold uppercase ${
                            acc.role === 'farmer'
                              ? 'bg-emerald-100 text-emerald-800'
                              : acc.role === 'buyer'
                              ? 'bg-blue-100 text-blue-800'
                              : 'bg-purple-100 text-purple-800'
                          }`}
                        >
                          {acc.role}
                        </span>
                      </div>
                      <div className="truncate text-xs text-slate-500">
                        {acc.business_name || acc.location}
                      </div>
                      <div className="mt-1 flex items-center justify-between text-xs text-slate-600">
                        <span>📱 {acc.phone}</span>
                        {acc.role === 'farmer' && (
                          <span className="font-semibold text-amber-700">⭐ {acc.reward_points} pts</span>
                        )}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {mode === 'register' && (
            <form onSubmit={handleRegister} className="space-y-4">
              {/* Role Toggle */}
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setRole('farmer')}
                  className={`flex items-center justify-center gap-2 rounded-xl border-2 p-3 text-sm font-bold transition ${
                    role === 'farmer'
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <Sprout className="h-5 w-5" /> Farmer (₹0 Free Forever + 100 Pts)
                </button>
                <button
                  type="button"
                  onClick={() => setRole('buyer')}
                  className={`flex items-center justify-center gap-2 rounded-xl border-2 p-3 text-sm font-bold transition ${
                    role === 'buyer'
                      ? 'border-blue-600 bg-blue-50 text-blue-800'
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <ShoppingBag className="h-5 w-5" /> Buyer (Verified + Prepaid Wallet)
                </button>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">Full Name *</label>
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={role === 'farmer' ? 'e.g., Basavaraj Naik' : 'e.g., Kiran Enterprises'}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Preferred Language (22 Scheduled Languages) *
                  </label>
                  <div className="relative">
                    <Globe className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                    <select
                      value={preferredLanguage}
                      onChange={(e) => setPreferredLanguage(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 py-2 pl-9 pr-3 text-sm focus:border-emerald-500 focus:outline-none"
                    >
                      {languages.map((l) => (
                        <option key={l.code} value={l.code}>
                          {l.name} ({l.native})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Mobile + OTP */}
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-semibold text-slate-700">Mobile Number *</label>
                  <div className="flex gap-2">
                    <input
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="10-digit mobile number"
                      className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleRequestOtp}
                      disabled={loading}
                      className="rounded-lg bg-slate-800 px-3 py-2 text-xs font-semibold text-white hover:bg-slate-700"
                    >
                      Send OTP
                    </button>
                  </div>
                </div>
                <div>
                  <div className="mb-1 flex items-center justify-between">
                    <label className="block text-xs font-semibold text-slate-700">OTP Code *</label>
                    <button
                      type="button"
                      onClick={() => setOtp('123456')}
                      className="text-[10px] font-bold text-emerald-700 underline"
                    >
                      Use 123456
                    </button>
                  </div>
                  <input
                    required
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    placeholder={sentOtpHint || '123456'}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono font-bold focus:border-emerald-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">District</label>
                  <select
                    value={district}
                    onChange={(e) => { setDistrict(e.target.value); setLocation(e.target.value); }}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
                  >
                    {['Shivamogga', 'Bengaluru', 'Mandya', 'Haveri', 'Davangere', 'Dharwad', 'Mysuru', 'Belagavi'].map(
                      (d) => (
                        <option key={d} value={d}>{d}</option>
                      )
                    )}
                  </select>
                </div>
                {role === 'farmer' ? (
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">Farm Size (Acres)</label>
                    <input
                      type="number"
                      step="0.5"
                      value={farmSize}
                      onChange={(e) => setFarmSize(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
                    />
                  </div>
                ) : (
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">Business / Firm Name</label>
                    <input
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      placeholder="e.g., Malnad Fresh Traders"
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
                    />
                  </div>
                )}
              </div>

              {role === 'farmer' && (
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">Primary Crops Grown</label>
                  <input
                    value={cropsGrown}
                    onChange={(e) => setCropsGrown(e.target.value)}
                    placeholder="Tomato, Arecanut, Onion, Rice (Paddy)"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
                  />
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3 text-sm font-bold text-white shadow-md hover:bg-emerald-700 disabled:opacity-50"
              >
                <UserCheck className="h-4 w-4" />
                {role === 'farmer'
                  ? 'Register Farmer Account — ₹0 FREE (+100 Reward Points)'
                  : 'Create Buyer Account (Optional Prepaid Wallet)'}
              </button>
            </form>
          )}

          {mode === 'login' && (
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-semibold text-emerald-900">
                🌾 Works for BOTH <strong>New Farmers</strong> (instant ₹0 Free Account + 100 Points!) &amp; <strong>Returning Users</strong>!
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Your Name (Optional for New Farmers)</label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Manjunath Gowda"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Mobile Number (Any 10-digit Indian Number)</label>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Phone className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                    <input
                      required
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g., 9876543210 or +91 98765 43210"
                      className="w-full rounded-lg border border-slate-300 py-2 pl-9 pr-3 text-sm focus:border-emerald-500 focus:outline-none"
                    />
                  </div>
                  <button
                    type="button"
                    disabled={loading}
                    onClick={handleRequestOtp}
                    className="rounded-lg bg-slate-800 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-700"
                  >
                    Send OTP
                  </button>
                </div>
              </div>

              <div>
                <div className="mb-1 flex items-center justify-between">
                  <label className="block text-xs font-semibold text-slate-700">Enter 6-Digit OTP</label>
                  <button
                    type="button"
                    onClick={() => setOtp('123456')}
                    className="text-[11px] font-bold text-emerald-700 underline hover:text-emerald-900"
                  >
                    Auto-fill Demo OTP (123456)
                  </button>
                </div>
                <div className="relative">
                  <KeyRound className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                  <input
                    required
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    placeholder={sentOtpHint || '123456'}
                    className="w-full rounded-lg border border-slate-300 py-2 pl-9 pr-3 text-sm font-mono font-bold tracking-widest focus:border-emerald-500 focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-emerald-600 py-3 text-sm font-bold text-white shadow hover:bg-emerald-700 disabled:opacity-50"
              >
                {loading ? 'Verifying OTP...' : 'Verify OTP & Sign In (₹0 Free)'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

// ==============================================================================
// SECTION: components/TraceabilityModal.jsx
// ==============================================================================
function TraceabilityModal({
  receiptNumber,
  standalone = false,
  onClose,
  onToast,
}) {
  const [passport, setPassport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!receiptNumber) return;
    let active = true;
    setLoading(true);
    setError('');
    const origin = encodeURIComponent(window.location.origin);
    apiFetch(`/api/traceability/${encodeURIComponent(receiptNumber)}?origin=${origin}`)
      .then((res) => {
        if (active) setPassport(res);
      })
      .catch((err) => {
        if (active) setError(err.message || 'Could not load traceability passport.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [receiptNumber]);

  function handleCopyLink() {
    if (!passport?.verify_url) return;
    navigator.clipboard?.writeText(passport.verify_url);
    setCopied(true);
    onToast?.('Traceability QR verification link copied!', 'success');
    setTimeout(() => setCopied(false), 2000);
  }

  function handlePrint() {
    window.print();
  }

  const content = (
    <div
      className={`w-full overflow-hidden rounded-2xl border border-amber-200 bg-white shadow-2xl ${
        standalone ? 'mx-auto max-w-3xl my-6' : 'max-w-3xl max-h-[92vh] overflow-y-auto'
      }`}
    >
      {/* Top Harvest Header */}
      <div className="bg-gradient-to-r from-[#3b2109] via-[#146c2e] to-[#1a5228] px-6 py-5 text-white">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#e0a422]/25 border border-[#e0a422]/60 px-3 py-0.5 text-[11px] font-bold text-[#f4cf72]">
              <QrCode className="h-3.5 w-3.5" /> MANDIDIRECT FARM-TO-FORK TRACEABILITY PASSPORT
            </div>
            <h2 className="mt-2 font-display text-xl sm:text-2xl font-bold tracking-wide">
              Verified Direct-from-Farmer Digital Invoice
            </h2>
            <p className="mt-0.5 text-xs text-emerald-100">
              Receipt #{receiptNumber} • Zero Middlemen • Cryptographically Signed (HMAC-SHA256)
            </p>
          </div>
          {!standalone && onClose && (
            <button
              onClick={onClose}
              className="rounded-lg bg-white/15 p-2 text-white hover:bg-white/25 print:hidden"
              aria-label="Close passport"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>
      </div>

      <div className="p-5 sm:p-6">
        {loading ? (
          <div className="py-12 text-center text-sm font-semibold text-slate-500">
            Generating cryptographic QR Traceability Passport...
          </div>
        ) : error ? (
          <div className="rounded-xl border border-rose-200 bg-rose-50 p-6 text-center text-sm text-rose-800">
            {error}
          </div>
        ) : passport ? (
          <div className="space-y-5">
            {/* Verification Banner + Scannable QR Code */}
            <div className="grid gap-5 sm:grid-cols-12 items-center rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4">
              <div className="sm:col-span-4 flex flex-col items-center">
                <div className="rounded-xl border-2 border-[#146c2e] bg-white p-2.5 shadow-md">
                  <img
                    src={passport.qr_svg_data_uri}
                    alt={`QR Passport ${passport.receipt_number}`}
                    className="h-36 w-36"
                  />
                </div>
                <span className="mt-2 text-[10px] font-extrabold uppercase tracking-wider text-[#146c2e]">
                  Scan with Phone Camera
                </span>
              </div>

              <div className="sm:col-span-8 space-y-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#146c2e] px-3 py-1 text-xs font-extrabold text-white">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    {passport.signature_valid ? 'HMAC-SHA256 AUTHENTIC' : 'RECORDED'}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#d48f08] px-3 py-1 text-xs font-extrabold text-white">
                    <CheckCircle2 className="h-3.5 w-3.5" /> ZERO MIDDLEMAN VERIFIED
                  </span>
                </div>

                <div className="text-lg font-extrabold text-slate-900">
                  {passport.produce.crop_name} ({passport.produce.variety}) — {passport.produce.quantity_kg} kg
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="rounded-lg bg-white border border-emerald-200 p-2.5">
                    <div className="text-[10px] uppercase text-slate-500">Direct Trade Rate</div>
                    <div className="text-base font-extrabold text-[#146c2e]">
                      {formatINR(passport.pricing.price_per_kg)}/kg
                    </div>
                  </div>
                  <div className="rounded-lg bg-white border border-emerald-200 p-2.5">
                    <div className="text-[10px] uppercase text-slate-500">Total Settled</div>
                    <div className="text-base font-extrabold text-slate-900">
                      {formatINR(passport.pricing.total_amount_inr)}
                    </div>
                  </div>
                </div>

                {passport.pricing?.msp_comparison && (
                  <div className="rounded-lg bg-white/90 border border-amber-200 px-3 py-1.5 text-[11px] font-semibold text-amber-900">
                    {passport.pricing.msp_comparison.guardrail_message}
                  </div>
                )}
              </div>
            </div>

            {/* Farm Origin vs Verified Buyer Cards */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 p-4 space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#146c2e]">
                  <Sprout className="h-4 w-4" /> Verified Farm Origin
                </div>
                <div className="text-sm font-extrabold text-slate-900">{passport.origin.farmer_name}</div>
                <div className="flex items-center gap-1 text-xs text-slate-600">
                  <MapPin className="h-3.5 w-3.5 text-[#d48f08]" />
                  {passport.origin.village_location}, {passport.origin.district}, {passport.origin.state}
                </div>
                <div className="text-xs text-slate-600">
                  Harvest Date: <strong>{passport.produce.harvest_date}</strong>
                </div>
                <div className="flex items-center gap-1 text-[11px] text-emerald-700 pt-1">
                  <Lock className="h-3 w-3" /> {passport.origin.privacy_note}
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 p-4 space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-blue-800">
                  <Building2 className="h-4 w-4" /> Verified Buyer &amp; Quality
                </div>
                <div className="text-sm font-extrabold text-slate-900">{passport.buyer.business_name}</div>
                <div className="text-xs text-slate-600">
                  Payment: <strong>{passport.buyer.payment_method}</strong> ({passport.status.toUpperCase()})
                </div>
                <div className="flex items-center gap-1 text-xs text-slate-700">
                  <Award className="h-3.5 w-3.5 text-[#d48f08]" />
                  AI Grade: <strong>{passport.produce.quality_grade}</strong> ({passport.produce.ai_quality_score}/100)
                </div>
                <div className="text-[11px] text-slate-500">
                  Settled: {passport.settled_at ? new Date(passport.settled_at).toLocaleString() : 'Verified'}
                </div>
              </div>
            </div>

            {/* 4-Step Farm-to-Fork Timeline */}
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
              <div className="text-xs font-extrabold uppercase tracking-wider text-slate-700 mb-3">
                Farm-to-Fork Audit Trail
              </div>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {(passport.journey_timeline || []).map((item, idx) => (
                  <div key={idx} className="rounded-lg bg-white border border-slate-200 p-2.5 text-xs">
                    <div className="font-bold text-[#146c2e]">{item.step}</div>
                    <div className="text-slate-600 mt-0.5">{item.detail}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Cryptographic Hash Box */}
            <div className="rounded-xl bg-slate-900 px-4 py-3 text-[11px] font-mono text-emerald-300 break-all">
              <span className="text-slate-400">HMAC-SHA256 RECEIPT HASH: </span>
              {passport.verification_hash}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 print:hidden">
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={handlePrint}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#146c2e] px-4 py-2.5 text-xs font-extrabold text-white shadow hover:bg-[#198238]"
                >
                  <Printer className="h-4 w-4" /> Print / Save PDF Receipt
                </button>
                <button
                  onClick={handleCopyLink}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-4 py-2.5 text-xs font-extrabold text-amber-900 hover:bg-amber-100"
                >
                  <Copy className="h-4 w-4" /> {copied ? 'Link Copied!' : 'Copy Public Verify Link'}
                </button>
                {!standalone && (
                  <a
                    href={passport.verify_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
                  >
                    <ExternalLink className="h-3.5 w-3.5" /> Open Public Page
                  </a>
                )}
              </div>
              {standalone && onClose && (
                <button
                  onClick={onClose}
                  className="rounded-xl bg-[#3b2109] px-4 py-2.5 text-xs font-extrabold text-[#f4cf72]"
                >
                  Enter MandiDirect App →
                </button>
              )}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );

  if (standalone) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-amber-50 via-white to-emerald-50 px-4 py-6">
        {content}
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-3 backdrop-blur-sm">
      {content}
    </div>
  );
}

// ==============================================================================
// SECTION: components/KisanSmartHub.jsx
// ==============================================================================
const DOCTOR_CROPS = ['Tomato', 'Paddy', 'Arecanut', 'Onion', 'Green Chilli', 'Potato', 'Maize', 'Coffee'];

// Generate tiny in-browser demo leaf canvas blobs so judges/farmers can test Crop Doctor in 1 click even without uploading a file!
function createSampleCropBlob(kind) {
  return new Promise((resolve) => {
    const canvas = document.createElement('canvas');
    canvas.width = 160;
    canvas.height = 160;
    const ctx = canvas.getContext('2d');
    if (kind === 'blight') {
      ctx.fillStyle = '#3b7a2a';
      ctx.fillRect(0, 0, 160, 160);
      ctx.fillStyle = '#6b3e1e';
      for (let i = 0; i < 18; i++) {
        ctx.beginPath();
        ctx.arc(20 + (i * 23) % 130, 20 + (i * 31) % 130, 14, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = '#d4b43a';
      ctx.fillRect(10, 10, 40, 35);
    } else if (kind === 'chlorosis') {
      ctx.fillStyle = '#d9c441';
      ctx.fillRect(0, 0, 160, 160);
      ctx.fillStyle = '#4e8a35';
      ctx.fillRect(0, 0, 60, 160);
    } else {
      ctx.fillStyle = '#2d8a3e';
      ctx.fillRect(0, 0, 160, 160);
    }
    canvas.toBlob((blob) => resolve(blob), 'image/jpeg', 0.9);
  });
}

function KisanSmartHub({ user, lang, languages, onToast, onUserUpdated }) {
  const [subTab, setSubTab] = useState('doctor'); // 'doctor' | 'msp'
  const [crop, setCrop] = useState('Tomato');
  const [previewUrl, setPreviewUrl] = useState('');
  const [scanning, setScanning] = useState(false);
  const [diagnosis, setDiagnosis] = useState(null);
  const [speaking, setSpeaking] = useState(false);
  const [orderingProduct, setOrderingProduct] = useState(false);

  // Feature #5 MSP & Schemes state
  const [mspData, setMspData] = useState(null);
  const [mspLoading, setMspLoading] = useState(false);
  const [checkCrop, setCheckCrop] = useState('Paddy');
  const [checkPrice, setCheckPrice] = useState('21');
  const [quickMspRes, setQuickMspRes] = useState(null);

  useEffect(() => {
    if (user?.role === 'farmer' || user?.role === 'admin') {
      loadMspSchemes();
    }
    return () => stopNeuralSpeech();
  }, [user?.id, user?.role]);

  async function loadMspSchemes() {
    setMspLoading(true);
    try {
      const res = await apiFetch('/api/smart/msp-schemes');
      setMspData(res);
    } catch (err) {
      onToast?.(err.message, 'error');
    } finally {
      setMspLoading(false);
    }
  }

  async function runQuickMspCheck(e) {
    e.preventDefault();
    try {
      const res = await apiFetch(
        `/api/smart/msp-rates?crop=${encodeURIComponent(checkCrop)}&offered_price=${encodeURIComponent(checkPrice)}`
      );
      setQuickMspRes(res.msp);
    } catch (err) {
      onToast?.(err.message, 'error');
    }
  }

  async function analyzeBlob(blob, filename = 'crop_leaf.jpg') {
    unlockMobileTtsAudio();
    setScanning(true);
    setDiagnosis(null);
    stopNeuralSpeech();
    setSpeaking(false);
    try {
      const fd = new FormData();
      fd.append('file', blob, filename);
      fd.append('crop_name', crop);
      fd.append('language', lang || 'kn');
      const res = await apiFetch('/api/smart/crop-doctor', {
        method: 'POST',
        body: fd,
      });
      setDiagnosis(res);
      if (res.points_awarded > 0) {
        onToast?.(`AI Crop Doctor complete! +${res.points_awarded} Free Reward Points earned.`, 'success');
        onUserUpdated?.();
      } else {
        onToast?.('AI Crop Doctor scan complete!', 'success');
      }
      // Auto-speak localized remedy in the farmer's chosen language
      const spoken = res.localized?.voice_script || res.voice_summary_en;
      if (spoken) {
        setSpeaking(true);
        speakNeuralLanguage(spoken, lang || 'kn', {
          onEnd: () => setSpeaking(false),
        });
      }
    } catch (err) {
      onToast?.(err.message, 'error');
    } finally {
      setScanning(false);
    }
  }

  async function handleFileChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setPreviewUrl(URL.createObjectURL(file));
    await analyzeBlob(file, file.name);
  }

  async function handleQuickDemoScan(kind) {
    const blob = await createSampleCropBlob(kind);
    setPreviewUrl(URL.createObjectURL(blob));
    await analyzeBlob(blob, `sample_${kind}.jpg`);
  }

  function handleSpeakToggle() {
    if (speaking) {
      stopNeuralSpeech();
      setSpeaking(false);
      return;
    }
    const spoken = diagnosis?.localized?.voice_script || diagnosis?.voice_summary_en;
    if (!spoken) return;
    unlockMobileTtsAudio();
    setSpeaking(true);
    speakNeuralLanguage(spoken, lang || 'kn', {
      onEnd: () => setSpeaking(false),
    });
  }

  async function handleOrderRecommended(product) {
    if (!product) return;
    setOrderingProduct(true);
    try {
      const ptsToUse = Math.min(user?.reward_points || 0, product.max_points_redeemable || 0);
      const res = await apiFetch('/api/equipment/order', {
        method: 'POST',
        body: JSON.stringify({
          equipment_id: product.id,
          quantity: 1,
          points_to_redeem: ptsToUse,
        }),
      });
      onToast?.(res.message, 'success');
      onUserUpdated?.();
    } catch (err) {
      onToast?.(err.message, 'error');
    } finally {
      setOrderingProduct(false);
    }
  }

  if (user?.role !== 'farmer' && user?.role !== 'admin') {
    return (
      <div className="rounded-2xl border border-rose-200 bg-rose-50 p-8 text-center">
        <Stethoscope className="mx-auto h-10 w-10 text-rose-700" />
        <h3 className="mt-2 text-lg font-extrabold text-rose-900">Private Farmer Section — Access Denied</h3>
        <p className="mt-1 text-sm text-rose-800">
          The AI Crop Disease Doctor and Government Subsidy &amp; MSP Matcher are strictly private to verified Farmers and Admin.
        </p>
      </div>
    );
  }

  const activeLangMeta = (languages || []).find((l) => l.code === lang) || { native: 'ಕನ್ನಡ', name: 'Kannada' };

  return (
    <div className="space-y-6">
      {/* Dual Sub-Tab Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-200 bg-gradient-to-r from-[#3b2109] via-[#146c2e] to-[#1a592b] p-4 text-white shadow-lg">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#f4cf72]">
            KISAN SMART AGRI SUITE • PRIVATE FARMER &amp; ADMIN HUB
          </div>
          <h3 className="mt-0.5 font-display text-lg sm:text-xl font-bold">
            AI Crop Disease Doctor (22 Languages) &amp; Govt MSP + Scheme Matcher
          </h3>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSubTab('doctor')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-extrabold transition ${
              subTab === 'doctor'
                ? 'bg-[#e0a422] text-slate-950 shadow'
                : 'bg-white/15 text-white hover:bg-white/25'
            }`}
          >
            <Stethoscope className="h-4 w-4" /> AI Crop Disease Doctor
          </button>
          <button
            onClick={() => setSubTab('msp')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-extrabold transition ${
              subTab === 'msp'
                ? 'bg-[#e0a422] text-slate-950 shadow'
                : 'bg-white/15 text-white hover:bg-white/25'
            }`}
          >
            <Landmark className="h-4 w-4" /> Govt MSP &amp; Schemes ({mspData?.eligible_schemes?.length || 6})
          </button>
        </div>
      </div>

      {/* ==================== FEATURE #3: AI CROP DISEASE PHOTO DOCTOR ==================== */}
      {subTab === 'doctor' && (
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Upload & Camera Card */}
          <div className="lg:col-span-5 rounded-2xl border border-amber-200 bg-white p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-base font-extrabold text-slate-900">1. Snap or Upload Leaf Photo</h4>
                <p className="text-xs text-slate-500">
                  Voice remedy auto-speaks in <strong>{activeLangMeta.native} ({activeLangMeta.name})</strong>
                </p>
              </div>
              <Leaf className="h-6 w-6 text-[#146c2e]" />
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-slate-700">Select Crop</label>
              <select
                value={crop}
                onChange={(e) => setCrop(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-amber-50/40 px-3 py-2.5 text-sm font-bold text-slate-900"
              >
                {DOCTOR_CROPS.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#146c2e]/50 bg-emerald-50/60 p-6 text-center transition hover:bg-emerald-50">
              <Camera className="h-9 w-9 text-[#146c2e]" />
              <span className="mt-2 text-sm font-extrabold text-[#146c2e]">
                {scanning ? 'Analyzing Crop Leaf with AI Vision...' : 'Take Photo / Upload Crop Leaf'}
              </span>
              <span className="mt-1 text-[11px] text-slate-600">
                Detects Blight, Leaf Blast, Kole Roga, Chlorosis &amp; Pests • Earns +15 Reward Points
              </span>
              <input
                type="file"
                accept="image/*"
                capture="environment"
                onChange={handleFileChange}
                className="hidden"
                disabled={scanning}
              />
            </label>

            {previewUrl && (
              <div className="overflow-hidden rounded-xl border border-slate-200">
                <img src={previewUrl} alt="Scanned Crop" className="h-40 w-full object-cover" />
              </div>
            )}

            {/* Quick 1-Tap Demo Scans for Laptop / Stage Judging */}
            <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-3 space-y-2">
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-amber-900">
                Quick Demo Samples (1-Tap Test):
              </div>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  disabled={scanning}
                  onClick={() => handleQuickDemoScan('blight')}
                  className="rounded-lg bg-rose-700 px-2 py-2 text-[11px] font-bold text-white hover:bg-rose-800"
                >
                  🍂 Blight Spot
                </button>
                <button
                  type="button"
                  disabled={scanning}
                  onClick={() => handleQuickDemoScan('chlorosis')}
                  className="rounded-lg bg-[#d48f08] px-2 py-2 text-[11px] font-bold text-white hover:bg-[#b57906]"
                >
                  🌾 Yellow Leaf
                </button>
                <button
                  type="button"
                  disabled={scanning}
                  onClick={() => handleQuickDemoScan('healthy')}
                  className="rounded-lg bg-[#146c2e] px-2 py-2 text-[11px] font-bold text-white hover:bg-[#198238]"
                >
                  🌿 Healthy Leaf
                </button>
              </div>
            </div>
          </div>

          {/* Diagnosis + Voice Remedy + 1-Tap Store Remedy Card */}
          <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            {scanning ? (
              <div className="flex h-full min-h-[300px] flex-col items-center justify-center text-center">
                <Loader2 className="h-10 w-10 animate-spin text-[#146c2e]" />
                <div className="mt-3 text-sm font-extrabold text-slate-900">
                  Scanning {crop} chlorophyll &amp; lesion patterns...
                </div>
                <p className="mt-1 text-xs text-slate-500">
                  Translating agronomy remedy into {activeLangMeta.native} ({activeLangMeta.name})
                </p>
              </div>
            ) : !diagnosis ? (
              <div className="flex h-full min-h-[300px] flex-col items-center justify-center text-center px-4">
                <Stethoscope className="h-12 w-12 text-[#146c2e]/40" />
                <h4 className="mt-3 text-base font-extrabold text-slate-800">
                  Ready to Inspect Your {crop} Crop
                </h4>
                <p className="mt-1 max-w-md text-xs text-slate-500">
                  Upload a leaf photo (or tap a Quick Demo Sample on the left). MandiDirect diagnoses Karnataka crop diseases, speaks the remedy in your chosen Indian language, and lets you redeem free Reward Points on matching agri-inputs!
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {/* Diagnosis Header + Voice Button */}
                <div className={`rounded-xl border p-4 ${
                  diagnosis.is_healthy
                    ? 'border-emerald-200 bg-emerald-50'
                    : 'border-rose-200 bg-rose-50'
                }`}>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-extrabold text-white ${
                        diagnosis.is_healthy ? 'bg-[#146c2e]' : 'bg-rose-700'
                      }`}>
                        {diagnosis.is_healthy ? <CheckCircle2 className="h-3.5 w-3.5" /> : <AlertTriangle className="h-3.5 w-3.5" />}
                        {diagnosis.severity} • {diagnosis.confidence_pct}% Confidence
                      </span>
                      <h4 className="mt-1.5 text-lg font-extrabold text-slate-900">
                        {diagnosis.localized?.disease_name || diagnosis.disease_name}
                      </h4>
                      {lang !== 'en' && (
                        <div className="text-xs font-semibold text-slate-600">{diagnosis.disease_name}</div>
                      )}
                    </div>

                    <button
                      onClick={handleSpeakToggle}
                      className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-extrabold text-white shadow transition ${
                        speaking ? 'bg-rose-600 animate-pulse' : 'bg-[#146c2e] hover:bg-[#198238]'
                      }`}
                    >
                      {speaking ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                      {speaking ? 'Stop Voice' : `Hear in ${activeLangMeta.native}`}
                    </button>
                  </div>

                  {/* Vision Pigment Metrics */}
                  {diagnosis.vision_metrics && (
                    <div className="mt-3 grid grid-cols-3 gap-2 text-center text-[11px]">
                      <div className="rounded-lg bg-white/80 p-2 border border-emerald-200">
                        <div className="text-slate-500">Healthy Green</div>
                        <div className="font-extrabold text-emerald-700">{diagnosis.vision_metrics.healthy_green_pct}%</div>
                      </div>
                      <div className="rounded-lg bg-white/80 p-2 border border-amber-200">
                        <div className="text-slate-500">Yellow Chlorosis</div>
                        <div className="font-extrabold text-amber-700">{diagnosis.vision_metrics.yellow_chlorosis_pct}%</div>
                      </div>
                      <div className="rounded-lg bg-white/80 p-2 border border-rose-200">
                        <div className="text-slate-500">Necrotic Spots</div>
                        <div className="font-extrabold text-rose-700">{diagnosis.vision_metrics.brown_lesion_pct}%</div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Localized Spoken Script Preview */}
                {diagnosis.localized?.voice_script && (
                  <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3 text-xs text-amber-950">
                    <div className="font-extrabold text-[#b57906] mb-1">
                      🔊 Voice Advisory ({activeLangMeta.native} — {activeLangMeta.name}):
                    </div>
                    {diagnosis.localized.voice_script}
                  </div>
                )}

                {/* Organic & Treatment Remedies */}
                <div className="grid gap-3 sm:grid-cols-2 text-xs">
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-3.5">
                    <div className="font-extrabold text-[#146c2e]">🌿 Organic / Bio-Remedy</div>
                    <p className="mt-1 text-slate-800">{diagnosis.localized?.organic_remedy || diagnosis.organic_remedy}</p>
                  </div>
                  <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-3.5">
                    <div className="font-extrabold text-blue-900">🧪 Recommended Treatment</div>
                    <p className="mt-1 text-slate-800">{diagnosis.localized?.chemical_remedy || diagnosis.chemical_remedy}</p>
                  </div>
                </div>

                {/* 1-Tap Store Remedy Redemption */}
                {diagnosis.recommended_product && (
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#e0a422]/60 bg-gradient-to-r from-amber-50 to-emerald-50 p-4">
                    <div>
                      <div className="inline-flex items-center gap-1 text-[11px] font-extrabold text-[#146c2e]">
                        <Sparkles className="h-3.5 w-3.5" /> MATCHED INPUT FROM FARMER TOOLS STORE
                      </div>
                      <div className="text-sm font-extrabold text-slate-900 mt-0.5">
                        {diagnosis.recommended_product.name}
                      </div>
                      <div className="text-xs text-slate-600">
                        Price: {formatINR(diagnosis.recommended_product.price_inr)} • Redeem up to{' '}
                        <strong className="text-[#146c2e]">{diagnosis.recommended_product.max_points_redeemable} pts</strong>{' '}
                        (You have {user?.reward_points || 0} free pts)
                      </div>
                    </div>
                    <button
                      onClick={() => handleOrderRecommended(diagnosis.recommended_product)}
                      disabled={orderingProduct}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#d48f08] px-4 py-2.5 text-xs font-extrabold text-white shadow hover:bg-[#b57906]"
                    >
                      <ShoppingBag className="h-4 w-4" />
                      {orderingProduct ? 'Ordering...' : '1-Tap Order with Points'}
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ==================== FEATURE #5: GOVT MSP GUARDRAIL & SUBSIDY MATCHER ==================== */}
      {subTab === 'msp' && (
        <div className="space-y-6">
          {/* Interactive Quick MSP Offer Guardrail Checker + Live Listing Checks */}
          <div className="grid gap-6 lg:grid-cols-12">
            <form
              onSubmit={runQuickMspCheck}
              className="lg:col-span-5 rounded-2xl border border-amber-200 bg-white p-5 shadow-sm space-y-3.5"
            >
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-[#146c2e]" />
                <div>
                  <h4 className="text-sm font-extrabold text-slate-900">Instant Govt MSP Offer Checker</h4>
                  <p className="text-[11px] text-slate-500">Check if any trader offer beats 2025-26 Govt MSP / State Floor</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">Crop</label>
                  <select
                    value={checkCrop}
                    onChange={(e) => setCheckCrop(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-2.5 py-2 text-xs font-bold"
                  >
                    {(mspData?.msp_rates || [{ crop_name: 'Paddy' }, { crop_name: 'Tomato' }, { crop_name: 'Maize' }]).map((m) => (
                      <option key={m.crop_name} value={m.crop_name}>{m.crop_name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">Offered Rate (₹/kg)</label>
                  <input
                    type="number"
                    step="0.5"
                    min="1"
                    value={checkPrice}
                    onChange={(e) => setCheckPrice(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-2.5 py-2 text-xs font-bold"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="w-full rounded-xl bg-[#146c2e] py-2.5 text-xs font-extrabold text-white hover:bg-[#198238]"
              >
                Verify Against Official Government MSP
              </button>

              {quickMspRes && (
                <div className={`rounded-xl border p-3 text-xs font-bold ${
                  quickMspRes.status === 'below_msp'
                    ? 'border-rose-300 bg-rose-50 text-rose-900'
                    : 'border-emerald-300 bg-emerald-50 text-emerald-900'
                }`}>
                  {quickMspRes.guardrail_message}
                </div>
              )}
            </form>

            {/* Farmer's Active Listings MSP Audit */}
            <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h4 className="text-sm font-extrabold text-slate-900">
                Live MSP Guardrail on {user?.role === 'admin' ? 'All Open Platform Lots' : 'Your Open Crop Listings'}
              </h4>
              {mspLoading ? (
                <div className="py-6 text-center text-xs text-slate-500">Checking live lots against Govt MSP...</div>
              ) : (mspData?.listing_guardrails || []).length === 0 ? (
                <div className="py-6 text-center text-xs text-slate-500">No open crop listings right now.</div>
              ) : (
                <div className="mt-3 space-y-2.5 max-h-64 overflow-y-auto pr-1">
                  {mspData.listing_guardrails.map((item) => (
                    <div
                      key={item.listing_id}
                      className={`rounded-xl border p-3 text-xs flex flex-wrap items-center justify-between gap-2 ${
                        item.status === 'below_msp'
                          ? 'border-rose-200 bg-rose-50/70'
                          : 'border-emerald-200 bg-emerald-50/60'
                      }`}
                    >
                      <div>
                        <div className="font-extrabold text-slate-900">
                          Lot #{item.listing_id} • {item.crop_name} ({item.quantity_kg} kg • {item.district})
                        </div>
                        <div className="text-[11px] text-slate-700 mt-0.5">{item.guardrail_message}</div>
                      </div>
                      <div className="text-right">
                        <div className="font-extrabold text-[#146c2e]">Active: ₹{item.active_price_per_kg}/kg</div>
                        <div className="text-[11px] text-slate-500">Govt Floor: ₹{item.msp_per_kg}/kg</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Personalized Government Schemes & Subsidies Matcher */}
          <div className="rounded-2xl border border-amber-200 bg-white p-5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div>
                <h4 className="text-base font-extrabold text-slate-900">
                  Eligible Central &amp; Karnataka Farmer Subsidies Matched to Your Profile
                </h4>
                <p className="text-xs text-slate-500">
                  Personalized for <strong>{mspData?.farmer_profile?.district || 'Shivamogga'}, {mspData?.farmer_profile?.state || 'Karnataka'}</strong>
                  {' • '}{mspData?.farmer_profile?.farm_size_acres || 3.5} acres
                </p>
              </div>
              <span className="rounded-full bg-[#146c2e] px-3 py-1 text-xs font-extrabold text-white">
                FRUITS / PM-KISAN Ready
              </span>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {(mspData?.eligible_schemes || []).map((s) => (
                <div key={s.id} className="flex flex-col justify-between rounded-xl border border-slate-200 bg-amber-50/30 p-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-[#d48f08] px-2.5 py-0.5 text-[10px] font-extrabold text-white">
                        {s.badge}
                      </span>
                      <span className="text-[11px] font-extrabold text-[#146c2e]">{s.eligibility_match}</span>
                    </div>
                    <h5 className="text-sm font-extrabold text-slate-900">{s.name}</h5>
                    <div className="text-[11px] font-semibold text-slate-500">{s.scope}</div>
                    <div className="rounded-lg bg-emerald-50 border border-emerald-200 px-2.5 py-1.5 text-xs font-extrabold text-[#146c2e]">
                      {s.benefit}
                    </div>
                    <p className="text-xs text-slate-600">{s.reason}</p>
                    <div className="flex flex-wrap gap-1 pt-1">
                      {s.documents.map((doc) => (
                        <span key={doc} className="rounded bg-white border border-slate-200 px-2 py-0.5 text-[10px] font-semibold text-slate-600">
                          📄 {doc}
                        </span>
                      ))}
                    </div>
                  </div>
                  <a
                    href={s.portal}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#3b2109] py-2 text-xs font-bold text-[#f4cf72] hover:bg-[#523010]"
                  >
                    Official Portal <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Official 2025-26 Govt MSP Reference Table */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h4 className="text-sm font-extrabold text-slate-900 mb-3">
              Official 2025-26 Govt MSP &amp; Karnataka Horticulture Floor Benchmarks
            </h4>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-[11px] uppercase text-slate-500">
                    <th className="py-2 pr-3">Crop</th>
                    <th className="py-2 pr-3">MSP / Floor (₹/kg)</th>
                    <th className="py-2 pr-3">Per Quintal (100kg)</th>
                    <th className="py-2 pr-3">Benchmark Type</th>
                    <th className="py-2">Authority</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {(mspData?.msp_rates || []).map((r) => (
                    <tr key={r.crop_name} className="hover:bg-amber-50/40">
                      <td className="py-2 pr-3 font-extrabold text-slate-900">{r.crop_name}</td>
                      <td className="py-2 pr-3 font-extrabold text-[#146c2e]">₹{r.msp_per_kg.toFixed(2)}/kg</td>
                      <td className="py-2 pr-3 font-semibold text-slate-700">₹{r.quintal_rate.toLocaleString()}</td>
                      <td className="py-2 pr-3 text-slate-600">{r.type}</td>
                      <td className="py-2 text-slate-500">{r.authority}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ==============================================================================
// SECTION: components/SimpleFarmerHome.jsx
// ==============================================================================
function SimpleFarmerHome({
  user,
  lang,
  languages,
  onLangChange,
  listings,
  onRefresh,
  onUserUpdated,
  onToast,
  onOpenCall,
  onSwitchToPro,
}) {
  const [screen, setScreen] = useState('home'); // home | sell | offers | rates | scam | tools
  const [showAll22Langs, setShowAll22Langs] = useState(false);
  const [selectedCrop, setSelectedCrop] = useState(CROP_PICTURES[0]);
  const [qtyKg, setQtyKg] = useState(500);
  const [priceKg, setPriceKg] = useState(25);
  const [photoPreview, setPhotoPreview] = useState(null);
  const [busy, setBusy] = useState(false);

  // Rates state
  const [rateCrop, setRateCrop] = useState(CROP_PICTURES[0]);
  const [rateData, setRateData] = useState(null);

  // Simple Scam Check state
  const [scamCrop, setScamCrop] = useState(CROP_PICTURES[0]);
  const [traderPrice, setTraderPrice] = useState('16');
  const [askedMoneyOrOtp, setAskedMoneyOrOtp] = useState(false);
  const [scamResult, setScamResult] = useState(null);

  // Simple Tools state
  const [tools, setTools] = useState([]);

  const langMeta = languages.find((l) => l.code === lang) || { speech_code: 'en-IN', native: 'English', name: 'English' };

  async function speakAloud(text) {
    unlockMobileTtsAudio();
    let finalText = text;
    if (lang !== 'en' && /^[A-Za-z0-9\s.,!?:₹%/()+'-]+$/.test(text.replace(/[^\x00-\x7F₹]/g, ''))) {
      try {
        const tr = await apiFetch('/api/multilingual/translate', {
          method: 'POST',
          body: JSON.stringify({ text, target_language: lang, source_language: 'en' }),
        });
        if (tr?.text) finalText = tr.text;
      } catch {
        // speak original if offline
      }
    }
    speakNeuralLanguage(finalText, lang, { speechCode: langMeta.speech_code || 'en-IN' });
  }

  useEffect(() => {
    if (screen === 'rates') {
      apiFetch(`/api/market-intelligence?crop=${encodeURIComponent(rateCrop.name)}&district=${encodeURIComponent(user?.district || 'Shivamogga')}&days=14`)
        .then((res) => setRateData(res))
        .catch(() => {});
    }
    if (screen === 'tools') {
      apiFetch('/api/equipment')
        .then((res) => setTools(res.equipment || []))
        .catch(() => {});
    }
  }, [screen, rateCrop, user?.district]);

  async function handlePhotoUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy(true);
    try {
      const fd = new FormData();
      fd.append('file', file);
      const res = await apiFetch(`/api/listings/grade-image?crop_name=${encodeURIComponent(selectedCrop.name)}`, {
        method: 'POST',
        body: fd,
      });
      setPhotoPreview(res);
      onToast(`Great photo! Quality: ${res.quality_grade} (+25 Bonus Points!)`, 'success');
      speakAloud(`Good crop photo! Quality is ${res.quality_grade}. You will get 25 extra reward points.`);
    } catch (err) {
      onToast(err.message, 'error');
    } finally {
      setBusy(false);
    }
  }

  async function handleSimpleSell() {
    setBusy(true);
    try {
      const res = await apiFetch('/api/listings', {
        method: 'POST',
        body: JSON.stringify({
          crop_name: selectedCrop.name,
          variety: 'Farm Fresh',
          quantity_kg: qtyKg,
          quality_grade: photoPreview?.quality_grade || 'Grade A',
          ai_quality_score: photoPreview?.ai_quality_score || 92,
          ai_quality_notes: photoPreview?.ai_quality_notes || 'Fresh harvest from farmer.',
          harvest_date: new Date().toISOString().slice(0, 10),
          min_price_per_kg: priceKg,
          expected_price_per_kg: Math.round(priceKg * 1.15),
          location: user?.district || 'Shivamogga',
          district: user?.district || 'Shivamogga',
          state: 'Karnataka',
          image_url: photoPreview?.image_url || '',
          ai_verified: Boolean(photoPreview),
        }),
      });
      onToast(`Done! Your ${selectedCrop.name} is now open for buyer offers (+${res.points_awarded} points)!`, 'success');
      speakAloud(`Success! Your ${qtyKg} kg ${selectedCrop.name} is now for sale. Buyers will send their best prices soon.`);
      setPhotoPreview(null);
      onRefresh();
      onUserUpdated();
      setScreen('offers');
    } catch (err) {
      onToast(err.message, 'error');
    } finally {
      setBusy(false);
    }
  }

  async function handleAcceptOffer(bidId, cropName, totalAmt) {
    setBusy(true);
    try {
      const res = await apiFetch(`/api/bids/${bidId}/accept`, { method: 'POST' });
      onToast(`Sold ${cropName} for ${formatINR(totalAmt)}! +${res.points_awarded} bonus points added!`, 'success');
      speakAloud(`Congratulations! You sold your ${cropName} for ${Math.round(totalAmt)} rupees and earned ${res.points_awarded} free points!`);
      onRefresh();
      onUserUpdated();
    } catch (err) {
      onToast(err.message, 'error');
    } finally {
      setBusy(false);
    }
  }

  async function handleSimpleScamCheck() {
    setBusy(true);
    try {
      const res = await apiFetch('/api/scams/analyze', {
        method: 'POST',
        body: JSON.stringify({
          crop_name: scamCrop.name,
          district: user?.district || 'Shivamogga',
          offered_price_per_kg: parseFloat(traderPrice) || 1,
          quantity_kg: 500,
          asked_upfront_fee: askedMoneyOrOtp,
          asked_off_platform: askedMoneyOrOtp,
          payment_terms: askedMoneyOrOtp ? 'post_dated_cheque' : 'cash_on_delivery',
          buyer_message: askedMoneyOrOtp ? 'Pay registration fee or UPI PIN' : '',
        }),
      });
      setScamResult(res);
      if (res.risk_score >= 60) {
        speakAloud(`Warning! High cheating risk! Today's real market rate for ${scamCrop.name} is ${res.mandi_benchmark_per_kg} rupees per kg. Do not accept this offer.`);
      } else if (res.risk_score >= 30) {
        speakAloud(`Be careful! Today's market rate for ${scamCrop.name} is ${res.mandi_benchmark_per_kg} rupees per kg. Sell on MandiDirect for a better price.`);
      } else {
        speakAloud(`This price looks fair compared to today's market rate of ${res.mandi_benchmark_per_kg} rupees per kg.`);
      }
    } catch (err) {
      onToast(err.message, 'error');
    } finally {
      setBusy(false);
    }
  }

  async function handleSimpleBuyTool(tool) {
    setBusy(true);
    try {
      const pts = Math.min(tool.max_points_redeemable, user?.reward_points || 0);
      const res = await apiFetch('/api/equipment/order', {
        method: 'POST',
        body: JSON.stringify({ equipment_id: tool.id, quantity: 1, points_to_redeem: pts }),
      });
      onToast(`Ordered ${tool.name} for ${formatINR(res.order.final_amount)} (Used ${pts} free points)!`, 'success');
      speakAloud(`Order confirmed! You saved ${Math.round(res.order.farmer_discount + res.order.points_discount)} rupees.`);
      onUserUpdated();
    } catch (err) {
      onToast(err.message, 'error');
    } finally {
      setBusy(false);
    }
  }

  const myListings = listings.filter((l) => l.farmer_id === user?.id);
  const myOpenCount = myListings.filter((l) => l.status === 'open').length;

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {/* Warm Harvest Forest-Green & Gold Greeting Card */}
      <div className="rounded-xl bg-gradient-to-br from-[#146c2e] via-[#135c2a] to-[#3b2109] p-5 sm:p-6 text-white shadow-xl border border-[#e0a422]/40">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-2 rounded bg-[#d48f08] px-3 py-1 text-[11px] font-extrabold tracking-wider uppercase text-white">
              🌾 100% FREE FOR FARMERS • ZERO FEES
            </div>
            <h1 className="mt-2 font-display text-2xl font-bold tracking-wide sm:text-3xl">
              {getS(lang, 'hello')}, {user?.name || 'Farmer'}! 🙏
            </h1>
            <p className="mt-1 text-sm text-amber-50/90 font-medium">{getS(lang, 'subtitle')}</p>
          </div>
          <button
            onClick={() => speakAloud(`${getS(lang, 'hello')} ${user?.name || ''}. ${getS(lang, 'subtitle')}`)}
            className="flex items-center gap-2 rounded-lg border border-[#e0a422]/60 bg-black/25 px-4 py-2.5 text-sm font-extrabold text-[#f4cf72] hover:bg-black/40"
          >
            <Volume2 className="h-5 w-5" /> {getS(lang, 'listenBtn')}
          </button>
        </div>

        {/* Big All-22-Indian-Languages Selector right on Farmer Home */}
        <div className="mt-4 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="flex items-center gap-1 text-xs font-bold text-emerald-100">
              <Globe className="h-4 w-4" /> 22 Languages:
            </span>
            {[
              { c: 'kn', n: 'ಕನ್ನಡ' },
              { c: 'hi', n: 'हिन्दी' },
              { c: 'ta', n: 'தமிழ்' },
              { c: 'te', n: 'తెలుగు' },
              { c: 'mr', n: 'मराठी' },
              { c: 'bn', n: 'বাংলা' },
              { c: 'gu', n: 'ગુજરાતી' },
              { c: 'pa', n: 'ਪੰਜਾਬੀ' },
              { c: 'en', n: 'English' },
            ].map((item) => (
              <button
                key={item.c}
                onClick={() => onLangChange(item.c)}
                className={`rounded-xl px-3 py-1.5 text-xs font-extrabold transition ${
                  lang === item.c ? 'bg-amber-400 text-slate-950 shadow' : 'bg-white/15 text-white hover:bg-white/25'
                }`}
              >
                {item.n}
              </button>
            ))}
            <button
              onClick={() => setShowAll22Langs((v) => !v)}
              className="rounded-xl border border-amber-300/70 bg-amber-400/20 px-3 py-1.5 text-xs font-extrabold text-amber-200 hover:bg-amber-400/30"
            >
              {showAll22Langs ? '▲ Hide' : `🌐 ${getS(lang, 'allLangsBtn')} (22)`}
            </button>
          </div>

          {showAll22Langs && (
            <div className="grid grid-cols-3 gap-1.5 rounded-2xl bg-slate-950/35 p-3 sm:grid-cols-4 md:grid-cols-6">
              {(languages && languages.length ? languages : ALL_22_LANGUAGES_FALLBACK).map((l) => (
                <button
                  key={l.code}
                  onClick={() => {
                    onLangChange(l.code);
                    setShowAll22Langs(false);
                    speakAloud(getS(l.code, 'hello'));
                  }}
                  className={`rounded-xl px-2 py-2 text-center transition ${
                    lang === l.code
                      ? 'bg-amber-400 text-slate-950 shadow font-black'
                      : 'bg-white/15 text-white hover:bg-white/25'
                  }`}
                >
                  <div className="text-xs font-extrabold leading-tight">{l.native}</div>
                  <div className="text-[10px] opacity-80">{l.name}</div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Giant One-Tap Toll-Free Call Helper Button + Direct Dial & Callback Bar */}
        <div className="mt-5 space-y-2">
          <button
            onClick={onOpenCall}
            className="flex w-full flex-col items-center justify-center gap-0.5 rounded-lg bg-[#d48f08] border border-[#f4cf72]/60 py-4 text-white shadow-lg transition hover:bg-[#c58206] active:scale-[0.99]"
          >
            <span className="flex items-center gap-2.5 text-base font-black tracking-wide">
              <PhoneCall className="h-5 w-5 animate-bounce" />
              {getS(lang, 'callBtn')}
            </span>
            <span className="text-xs font-bold text-amber-50">
              📞 {getS(lang, 'tollFreeBanner')}: {TOLL_FREE_NUMBER} • ₹0 Free!
            </span>
          </button>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            <button
              onClick={onOpenCall}
              className="flex items-center justify-center gap-1.5 rounded-xl bg-white/15 px-3 py-2 text-xs font-extrabold text-white hover:bg-white/25"
            >
              📞 {getS(lang, 'callbackBtn')} ({TOLL_FREE_NUMBER})
            </button>
            <a
              href={`tel:${TOLL_FREE_NUMBER.replace(/-/g, '')}`}
              className="flex items-center justify-center gap-1.5 rounded-xl bg-white/15 px-3 py-2 text-xs font-extrabold text-amber-200 hover:bg-white/25"
            >
              ☎️ Dial Toll-Free: {TOLL_FREE_NUMBER}
            </a>
            <a
              href={`tel:${GOVT_KISAN_NUMBER.replace(/-/g, '')}`}
              className="flex items-center justify-center gap-1.5 rounded-xl bg-white/15 px-3 py-2 text-xs font-extrabold text-emerald-100 hover:bg-white/25"
            >
              🇮🇳 Govt Kisan Call: {GOVT_KISAN_NUMBER}
            </a>
          </div>
        </div>

        {/* Simple 2-Box Summary */}
        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="rounded-2xl bg-white/15 p-3.5 text-center">
            <div className="text-xs font-bold text-emerald-100">{getS(lang, 'cropsOnSale')}</div>
            <div className="mt-0.5 text-2xl font-black">{myOpenCount}</div>
          </div>
          <div className="rounded-2xl bg-white/15 p-3.5 text-center">
            <div className="text-xs font-bold text-emerald-100">{getS(lang, 'freePoints')}</div>
            <div className="mt-0.5 text-2xl font-black text-amber-300">
              ⭐ {user?.reward_points || 0} (={formatINR(user?.reward_points || 0)})
            </div>
          </div>
        </div>
      </div>

      {/* Back Button when inside a sub-screen */}
      {screen !== 'home' && (
        <button
          onClick={() => setScreen('home')}
          className="flex items-center gap-2 rounded-2xl border-2 border-slate-300 bg-white px-5 py-3 text-sm font-extrabold text-slate-800 shadow-sm hover:bg-slate-100"
        >
          <ArrowLeft className="h-5 w-5" /> {getS(lang, 'backHome')}
        </button>
      )}

      {/* ==================== HOME: 5 GIANT PICTURE TILES ==================== */}
      {screen === 'home' && (
        <div className="grid gap-4 sm:grid-cols-2">
          <button
            onClick={() => setScreen('sell')}
            className="flex items-center gap-4 rounded-3xl border-2 border-emerald-200 bg-white p-6 text-left shadow-sm transition hover:border-emerald-500 hover:shadow-md"
          >
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-emerald-100 text-4xl">
              🍅
            </div>
            <div>
              <div className="text-lg font-black text-slate-900">{getS(lang, 'tileSell')}</div>
              <div className="mt-0.5 text-xs font-medium text-slate-600">{getS(lang, 'tileSellSub')}</div>
            </div>
          </button>

          <button
            onClick={() => setScreen('offers')}
            className="flex items-center gap-4 rounded-3xl border-2 border-blue-200 bg-white p-6 text-left shadow-sm transition hover:border-blue-500 hover:shadow-md"
          >
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-blue-100 text-4xl">
              💰
            </div>
            <div>
              <div className="text-lg font-black text-slate-900">{getS(lang, 'tileOffers')}</div>
              <div className="mt-0.5 text-xs font-medium text-slate-600">{getS(lang, 'tileOffersSub')}</div>
            </div>
          </button>

          <button
            onClick={() => setScreen('rates')}
            className="flex items-center gap-4 rounded-3xl border-2 border-teal-200 bg-white p-6 text-left shadow-sm transition hover:border-teal-500 hover:shadow-md"
          >
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-teal-100 text-4xl">
              📈
            </div>
            <div>
              <div className="text-lg font-black text-slate-900">{getS(lang, 'tileRates')}</div>
              <div className="mt-0.5 text-xs font-medium text-slate-600">{getS(lang, 'tileRatesSub')}</div>
            </div>
          </button>

          <button
            onClick={() => setScreen('scam')}
            className="flex items-center gap-4 rounded-3xl border-2 border-rose-200 bg-white p-6 text-left shadow-sm transition hover:border-rose-500 hover:shadow-md"
          >
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-rose-100 text-4xl">
              🛡️
            </div>
            <div>
              <div className="text-lg font-black text-slate-900">{getS(lang, 'tileScam')}</div>
              <div className="mt-0.5 text-xs font-medium text-slate-600">{getS(lang, 'tileScamSub')}</div>
            </div>
          </button>

          <button
            onClick={() => setScreen('tools')}
            className="flex items-center gap-4 rounded-3xl border-2 border-amber-200 bg-white p-6 text-left shadow-sm transition hover:border-amber-500 hover:shadow-md sm:col-span-2"
          >
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-amber-100 text-4xl">
              🚜
            </div>
            <div>
              <div className="text-lg font-black text-slate-900">{getS(lang, 'tileTools')}</div>
              <div className="mt-0.5 text-xs font-medium text-slate-600">{getS(lang, 'tileToolsSub')}</div>
            </div>
          </button>
        </div>
      )}

      {/* ==================== SCREEN 1: SIMPLE 3-STEP SELL MY CROP ==================== */}
      {screen === 'sell' && (
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-md space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-black text-slate-900">1. Tap Your Crop Picture</h2>
            <button
              onClick={() => speakAloud('Step 1: Tap your crop picture. Step 2: Choose weight and price. Step 3: Tap the green Sell button.')}
              className="flex items-center gap-1.5 rounded-xl bg-emerald-100 px-3 py-2 text-xs font-bold text-emerald-800"
            >
              <Volume2 className="h-4 w-4" /> {getS(lang, 'listenBtn')}
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {CROP_PICTURES.map((c) => (
              <button
                key={c.name}
                onClick={() => {
                  setSelectedCrop(c);
                  setPriceKg(c.defaultPrice);
                }}
                className={`rounded-2xl border-2 p-4 text-center transition ${
                  selectedCrop.name === c.name
                    ? 'border-emerald-600 bg-emerald-50 shadow-md scale-[1.02]'
                    : 'border-slate-200 hover:border-emerald-300'
                }`}
              >
                <div className="text-4xl">{c.emoji}</div>
                <div className="mt-1.5 text-sm font-extrabold text-slate-900">{getCropLocalName(c, lang)}</div>
                <div className="text-[11px] text-slate-500">{c.name}</div>
              </button>
            ))}
          </div>

          {/* Step 2: Simple Weight & Price with Big +/- Buttons */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl bg-slate-50 p-4 border border-slate-200">
              <div className="text-sm font-extrabold text-slate-800">2. How Much Weight? (kg)</div>
              <div className="mt-3 flex items-center justify-between gap-2">
                <button
                  onClick={() => setQtyKg((q) => Math.max(50, q - 50))}
                  className="h-12 w-12 rounded-xl bg-slate-200 text-2xl font-black text-slate-800 hover:bg-slate-300"
                >
                  −
                </button>
                <input
                  type="number"
                  value={qtyKg}
                  onChange={(e) => setQtyKg(Math.max(10, Number(e.target.value) || 0))}
                  className="w-28 rounded-xl border-2 border-slate-300 bg-white py-2 text-center text-xl font-black"
                />
                <button
                  onClick={() => setQtyKg((q) => q + 50)}
                  className="h-12 w-12 rounded-xl bg-emerald-600 text-2xl font-black text-white hover:bg-emerald-700"
                >
                  +
                </button>
              </div>
            </div>

            <div className="rounded-2xl bg-slate-50 p-4 border border-slate-200">
              <div className="text-sm font-extrabold text-slate-800">3. Lowest Price You Want (₹ per kg)</div>
              <div className="mt-3 flex items-center justify-between gap-2">
                <button
                  onClick={() => setPriceKg((p) => Math.max(1, p - 2))}
                  className="h-12 w-12 rounded-xl bg-slate-200 text-2xl font-black text-slate-800 hover:bg-slate-300"
                >
                  −
                </button>
                <input
                  type="number"
                  value={priceKg}
                  onChange={(e) => setPriceKg(Math.max(1, Number(e.target.value) || 1))}
                  className="w-28 rounded-xl border-2 border-slate-300 bg-white py-2 text-center text-xl font-black text-emerald-700"
                />
                <button
                  onClick={() => setPriceKg((p) => p + 2)}
                  className="h-12 w-12 rounded-xl bg-emerald-600 text-2xl font-black text-white hover:bg-emerald-700"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          {/* Optional Crop Photo */}
          <label className="flex cursor-pointer items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-emerald-400 bg-emerald-50 p-4 text-sm font-extrabold text-emerald-900 hover:bg-emerald-100">
            <Camera className="h-6 w-6 text-emerald-700" />
            {photoPreview
              ? `✅ Photo Checked: ${photoPreview.quality_grade} (+25 Bonus Points!)`
              : 'Optional: Take / Upload Crop Photo (Get +25 Free Points!)'}
            <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
          </label>

          {/* Big Submit Button */}
          <button
            disabled={busy}
            onClick={handleSimpleSell}
            className="w-full rounded-2xl bg-emerald-600 py-4 text-lg font-black text-white shadow-lg hover:bg-emerald-700 disabled:opacity-50"
          >
            ✅ Put {qtyKg} kg {selectedCrop.emoji} {getCropLocalName(selectedCrop, lang)} for Sale (₹0 Free!)
          </button>
        </div>
      )}

      {/* ==================== SCREEN 2: SIMPLE BUYER OFFERS ==================== */}
      {screen === 'offers' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-black text-slate-900">💰 Buyers Offering Prices for Your Crops</h2>
            <button
              onClick={() => setScreen('sell')}
              className="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-extrabold text-white"
            >
              + Sell Another Crop
            </button>
          </div>

          {myListings.length === 0 ? (
            <div className="rounded-3xl bg-white p-8 text-center shadow-sm">
              <div className="text-5xl">🌱</div>
              <div className="mt-2 text-lg font-bold text-slate-800">You have not put any crop for sale yet.</div>
              <button
                onClick={() => setScreen('sell')}
                className="mt-4 rounded-2xl bg-emerald-600 px-6 py-3 text-sm font-extrabold text-white"
              >
                Sell My Crop Now (Free)
              </button>
            </div>
          ) : (
            myListings.map((lst) => {
              const cropPic = CROP_PICTURES.find((c) => c.name === lst.crop_name) || { emoji: '🌱' };
              const topBid = lst.bids?.find((b) => b.status === 'active') || lst.bids?.[0];
              const isGoodPrice = topBid && topBid.price_per_kg >= lst.mandi_benchmark_price;
              return (
                <div key={lst.id} className="rounded-3xl border-2 border-slate-200 bg-white p-5 shadow-sm space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="text-4xl">{cropPic.emoji}</span>
                      <div>
                        <div className="text-lg font-black text-slate-900">
                          {getCropLocalName(cropPic, lang) || lst.crop_name} ({lst.quantity_kg} kg)
                        </div>
                        <div className="text-xs font-semibold text-slate-500">
                          {lst.status === 'open' ? '🟢 Open for Buyers' : '✅ Sold!'} • Today Market Rate: {formatINR(lst.mandi_benchmark_price)}/kg
                        </div>
                      </div>
                    </div>
                    {topBid && (
                      <button
                        onClick={() =>
                          speakAloud(
                            `For your ${lst.quantity_kg} kg ${lst.crop_name}, ${topBid.buyer_name} is offering ${topBid.price_per_kg} rupees per kg. Total ${Math.round(topBid.total_amount)} rupees.`
                          )
                        }
                        className="flex items-center gap-1.5 rounded-xl bg-blue-100 px-3 py-2 text-xs font-bold text-blue-800"
                      >
                        <Volume2 className="h-4 w-4" /> {getS(lang, 'listenBtn')}
                      </button>
                    )}
                  </div>

                  {topBid ? (
                    <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-200 p-4 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <div className="text-xs font-bold text-emerald-800">Highest Buyer Offer:</div>
                          <div className="text-base font-black text-slate-900">{topBid.buyer_name}</div>
                          <div className="text-xs text-slate-600">🚚 {topBid.delivery_terms}</div>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-black text-emerald-700">{formatINR(topBid.price_per_kg)}/kg</div>
                          <div className="text-sm font-extrabold text-slate-900">
                            Total Money: {formatINR(topBid.total_amount)}
                          </div>
                        </div>
                      </div>

                      {isGoodPrice && (
                        <div className="flex items-center gap-2 rounded-xl bg-emerald-600/10 px-3 py-2 text-xs font-extrabold text-emerald-900">
                          <ThumbsUp className="h-4 w-4 text-emerald-700" /> Good Price! Higher than today's local market rate!
                        </div>
                      )}

                      {lst.status === 'open' && (
                        <button
                          disabled={busy}
                          onClick={() => handleAcceptOffer(topBid.id, lst.crop_name, topBid.total_amount)}
                          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-600 py-3.5 text-base font-black text-white shadow hover:bg-emerald-700"
                        >
                          <CheckCircle2 className="h-5 w-5" /> {getS(lang, 'acceptNow')} ({formatINR(topBid.total_amount)})
                        </button>
                      )}
                    </div>
                  ) : (
                    <div className="rounded-2xl bg-slate-50 p-4 text-center text-sm font-semibold text-slate-500">
                      Waiting for buyers to send offers... Check back in a moment!
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      )}

      {/* ==================== SCREEN 3: SIMPLE PAST / TODAY / NEXT WEEK RATES ==================== */}
      {screen === 'rates' && (
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-md space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xl font-black text-slate-900">📈 Crop Price: Last Month, Today & Next 2 Weeks</h2>
            {rateData?.timeline_summary && (
              <button
                onClick={() =>
                  speakAloud(
                    `${rateCrop.name} price last month was ${Math.round(rateData.timeline_summary.past.avg_30d)} rupees. Today it is ${Math.round(rateData.timeline_summary.present.apmc_modal_price)} rupees. In the next two weeks it may reach ${Math.round(rateData.timeline_summary.future.peak_price)} rupees per kg.`
                  )
                }
                className="flex items-center gap-1.5 rounded-xl bg-teal-100 px-3 py-2 text-xs font-bold text-teal-900"
              >
                <Volume2 className="h-4 w-4" /> {getS(lang, 'listenBtn')}
              </button>
            )}
          </div>

          {/* Crop Picture Selector */}
          <div className="flex gap-2 overflow-x-auto pb-1">
            {CROP_PICTURES.map((c) => (
              <button
                key={c.name}
                onClick={() => setRateCrop(c)}
                className={`flex shrink-0 items-center gap-2 rounded-2xl border-2 px-4 py-2.5 text-sm font-extrabold ${
                  rateCrop.name === c.name
                    ? 'border-teal-600 bg-teal-50 text-teal-900'
                    : 'border-slate-200 text-slate-700'
                }`}
              >
                <span className="text-2xl">{c.emoji}</span> {getCropLocalName(c, lang)}
              </button>
            ))}
          </div>

          {rateData?.timeline_summary ? (
            <>
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl bg-slate-100 p-5 text-center">
                  <div className="text-xs font-extrabold uppercase text-slate-500">⏮️ Last Month Average</div>
                  <div className="mt-2 text-3xl font-black text-slate-800">
                    {formatINR(rateData.timeline_summary.past.avg_30d)}/kg
                  </div>
                </div>
                <div className="rounded-2xl bg-blue-50 border-2 border-blue-400 p-5 text-center">
                  <div className="text-xs font-extrabold uppercase text-blue-700">🔴 Today's Market Rate</div>
                  <div className="mt-2 text-3xl font-black text-blue-800">
                    {formatINR(rateData.timeline_summary.present.apmc_modal_price)}/kg
                  </div>
                </div>
                <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-500 p-5 text-center">
                  <div className="text-xs font-extrabold uppercase text-emerald-700">🔮 Expected Best Rate Soon</div>
                  <div className="mt-2 text-3xl font-black text-emerald-700">
                    {formatINR(rateData.timeline_summary.future.peak_price)}/kg
                  </div>
                  <div className="mt-1 text-xs font-bold text-emerald-800">
                    Around {rateData.timeline_summary.future.peak_date}
                  </div>
                </div>
              </div>

              {/* Simple Traffic-Light Advice */}
              <div className="rounded-2xl bg-emerald-700 p-5 text-white">
                <div className="text-lg font-black">
                  {rateData.expected_change_pct >= 2
                    ? '🟢 Good News! Prices are expected to GO UP!'
                    : rateData.expected_change_pct <= -2
                    ? '🟠 Prices may drop soon — Good time to sell today!'
                    : '🟢 Steady Market! Direct buyers here pay more than local mandi!'}
                </div>
                {rateData.best_market && (
                  <div className="mt-1.5 text-sm text-emerald-100">
                    Best nearby market today: <strong>{rateData.best_market.mandi_name}</strong> (You keep{' '}
                    <strong>{formatINR(rateData.best_market.net_realized_price)}/kg</strong> after transport cost).
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="py-8 text-center text-sm text-slate-500">Loading today's prices...</div>
          )}
        </div>
      )}

      {/* ==================== SCREEN 4: SIMPLE SCAM / CHEATING CHECK ==================== */}
      {screen === 'scam' && (
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-md space-y-5">
          <h2 className="text-xl font-black text-slate-900">🛡️ Check If a Trader Is Cheating You</h2>
          <p className="text-sm text-slate-600">
            Before selling outside, pick your crop and enter the price the trader is offering you:
          </p>

          <div className="flex gap-2 overflow-x-auto pb-1">
            {CROP_PICTURES.map((c) => (
              <button
                key={c.name}
                onClick={() => setScamCrop(c)}
                className={`flex shrink-0 items-center gap-2 rounded-2xl border-2 px-4 py-2 text-sm font-extrabold ${
                  scamCrop.name === c.name ? 'border-rose-600 bg-rose-50 text-rose-900' : 'border-slate-200'
                }`}
              >
                <span className="text-2xl">{c.emoji}</span> {getCropLocalName(c, lang)}
              </button>
            ))}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-extrabold text-slate-800">
                Price trader offered you (₹ per kg):
              </label>
              <input
                type="number"
                value={traderPrice}
                onChange={(e) => setTraderPrice(e.target.value)}
                className="w-full rounded-2xl border-2 border-slate-300 px-4 py-3 text-xl font-black"
              />
            </div>
            <label className="flex cursor-pointer items-center gap-3 rounded-2xl border-2 border-rose-200 bg-rose-50 p-4 text-sm font-extrabold text-rose-900">
              <input
                type="checkbox"
                checked={askedMoneyOrOtp}
                onChange={(e) => setAskedMoneyOrOtp(e.target.checked)}
                className="h-6 w-6 accent-rose-600"
              />
              Did they ask you to pay advance fee, scan QR, or tell OTP / UPI PIN?
            </label>
          </div>

          <button
            disabled={busy}
            onClick={handleSimpleScamCheck}
            className="w-full rounded-2xl bg-rose-600 py-4 text-base font-black text-white shadow-lg hover:bg-rose-700"
          >
            🔍 Check Now — Is This Price Fair or Cheating?
          </button>

          {scamResult && (
            <div
              className={`rounded-3xl border-2 p-5 space-y-3 ${
                scamResult.risk_level === 'CRITICAL'
                  ? 'border-rose-600 bg-rose-50 text-rose-950'
                  : scamResult.risk_level === 'WARNING'
                  ? 'border-amber-500 bg-amber-50 text-amber-950'
                  : 'border-emerald-600 bg-emerald-50 text-emerald-950'
              }`}
            >
              <div className="text-xl font-black">
                {scamResult.risk_level === 'CRITICAL'
                  ? '🚨 STOP! HIGH CHEATING RISK — DO NOT SELL!'
                  : scamResult.risk_level === 'WARNING'
                  ? '⚠️ BE CAREFUL! Price is too low!'
                  : '✅ GOOD! This price looks fair!'}
              </div>
              <div className="text-sm font-bold">
                Today's Real Market Rate for {scamCrop.name}:{' '}
                <span className="underline">{formatINR(scamResult.mandi_benchmark_per_kg)}/kg</span>
              </div>
              {scamResult.potential_loss_vs_direct_inr > 0 && (
                <div className="rounded-xl bg-rose-600 px-4 py-2.5 text-sm font-extrabold text-white">
                  💸 You could lose {formatINR(scamResult.potential_loss_vs_direct_inr)} on 500 kg if you accept!
                </div>
              )}
              <div className="rounded-xl bg-white/80 p-3 text-xs font-bold text-slate-800">
                💡 Rule to Remember: NEVER pay registration fees and NEVER enter UPI PIN or OTP to receive money!
              </div>
            </div>
          )}
        </div>
      )}

      {/* ==================== SCREEN 5: CHEAP TOOLS & SEEDS ==================== */}
      {screen === 'tools' && (
        <div className="space-y-4">
          <div className="rounded-2xl bg-amber-100 border border-amber-300 p-4 text-sm font-extrabold text-amber-950">
            ⭐ You have {user?.reward_points || 0} Free Points (= {formatINR(user?.reward_points || 0)} extra discount on tools & seeds!)
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {tools.slice(0, 6).map((item) => {
              const pts = Math.min(item.max_points_redeemable, user?.reward_points || 0);
              const finalP = Math.max(0, item.farmer_exclusive_price - pts);
              return (
                <div key={item.id} className="rounded-3xl border-2 border-slate-200 bg-white p-5 shadow-sm flex flex-col justify-between gap-3">
                  <div>
                    <span className="rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-extrabold text-emerald-800">
                      {item.brand} Special Offer
                    </span>
                    <h3 className="mt-2 text-base font-black text-slate-900">{item.name}</h3>
                    <div className="mt-2 flex items-baseline gap-2">
                      <span className="text-2xl font-black text-emerald-700">{formatINR(finalP)}</span>
                      <span className="text-xs text-slate-400 line-through">Market: {formatINR(item.mrp)}</span>
                    </div>
                    <div className="text-xs font-bold text-amber-700">
                      Includes {formatINR(pts)} off using your free points!
                    </div>
                  </div>
                  <button
                    disabled={busy}
                    onClick={() => handleSimpleBuyTool(item)}
                    className="w-full rounded-2xl bg-emerald-600 py-3 text-sm font-black text-white hover:bg-emerald-700"
                  >
                    🛒 Order Now ({formatINR(finalP)})
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Switch to Full Pro / Judge Dashboard link at bottom */}
      <div className="pt-2 text-center">
        <button
          onClick={onSwitchToPro}
          className="text-xs font-bold text-slate-500 underline hover:text-emerald-700"
        >
          Need detailed charts, live order book, or Buyer/Admin tools? Switch to Full Pro View →
        </button>
      </div>
    </div>
  );
}

// ==============================================================================
// SECTION: components/LiveBiddingFloor.jsx
// ==============================================================================
const BID_CROPS = ['All', 'Tomato', 'Arecanut', 'Onion', 'Byadgi Chilli', 'Rice (Paddy)', 'Wheat', 'Cotton', 'Sugarcane'];
const BID_DISTRICTS = ['All', 'Shivamogga', 'Bengaluru', 'Mandya', 'Haveri', 'Davangere', 'Dharwad', 'Mysuru'];

const BID_CROP_GRADIENTS = {
  Tomato: 'from-rose-500 to-red-600',
  Arecanut: 'from-amber-600 to-orange-700',
  Onion: 'from-purple-600 to-fuchsia-700',
  'Byadgi Chilli': 'from-red-600 to-rose-800',
  'Rice (Paddy)': 'from-lime-600 to-emerald-700',
  Wheat: 'from-yellow-500 to-amber-600',
  Cotton: 'from-sky-500 to-indigo-600',
  Sugarcane: 'from-emerald-600 to-teal-700',
};

function LiveBiddingFloor({
  user,
  lang,
  listings,
  flashedListingId,
  onRefresh,
  onToast,
  onOpenVoice,
  onOpenCall,
  onUserUpdated,
  onOpenTrace,
}) {
  const [cropFilter, setCropFilter] = useState('All');
  const [districtFilter, setDistrictFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [activeBidInputs, setActiveBidInputs] = useState({});
  const [receiptData, setReceiptData] = useState(null);
  const [chatListing, setChatListing] = useState(null);
  const [chatMessages, setChatMessages] = useState([]);
  const [chatInput, setChatInput] = useState('');
  const [directCallBridge, setDirectCallBridge] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleDirectTraderCall(listing) {
    try {
      const res = await apiFetch('/api/voice-call/connect-trader', {
        method: 'POST',
        body: JSON.stringify({ listing_id: listing.id, language: lang || 'kn' }),
      });
      setDirectCallBridge({ ...res, cropName: listing.crop_name });
      onToast(`Call bridge ready with ${res.target_name} (${res.phone})`, 'success');
    } catch (err) {
      onToast(err.message, 'error');
    }
  }

  // New Listing Form State
  const [newCrop, setNewCrop] = useState('Tomato');
  const [newVariety, setNewVariety] = useState('Arka Rakshak Hybrid');
  const [newQty, setNewQty] = useState('500');
  const [newMinPrice, setNewMinPrice] = useState('25');
  const [newExpPrice, setNewExpPrice] = useState('31');
  const [newHarvest, setNewHarvest] = useState(new Date().toISOString().slice(0, 10));
  const [newDistrict, setNewDistrict] = useState(user?.district || 'Shivamogga');
  const [newGrade, setNewGrade] = useState('Grade A');
  const [aiGradePreview, setAiGradePreview] = useState(null);
  const [uploadingImg, setUploadingImg] = useState(false);

  const filtered = listings.filter((l) => {
    if (cropFilter !== 'All' && l.crop_name !== cropFilter) return false;
    if (districtFilter !== 'All' && l.district !== districtFilter) return false;
    if (statusFilter !== 'All' && l.status !== statusFilter) return false;
    return true;
  });

  useEffect(() => {
    if (!chatListing) return;
    apiFetch(`/api/listings/${chatListing.id}/messages`)
      .then((res) => setChatMessages(res.messages || []))
      .catch(() => {});
  }, [chatListing]);

  async function handleImageUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingImg(true);
    try {
      const fd = new FormData();
      fd.append('file', file);
      const res = await apiFetch(`/api/listings/grade-image?crop_name=${encodeURIComponent(newCrop)}`, {
        method: 'POST',
        body: fd,
      });
      setAiGradePreview(res);
      setNewGrade(res.quality_grade);
      onToast(`AI Vision Graded: ${res.quality_grade} (${res.ai_quality_score}/100) — +25 Bonus Points Eligible!`, 'success');
    } catch (err) {
      onToast(err.message, 'error');
    } finally {
      setUploadingImg(false);
    }
  }

  async function handleCreateListing(e) {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await apiFetch('/api/listings', {
        method: 'POST',
        body: JSON.stringify({
          crop_name: newCrop,
          variety: newVariety,
          quantity_kg: parseFloat(newQty),
          quality_grade: newGrade,
          ai_quality_score: aiGradePreview?.ai_quality_score || 92.0,
          ai_quality_notes: aiGradePreview?.ai_quality_notes || 'Fresh harvest verified by farmer.',
          harvest_date: newHarvest,
          min_price_per_kg: parseFloat(newMinPrice),
          expected_price_per_kg: parseFloat(newExpPrice),
          location: newDistrict,
          district: newDistrict,
          state: 'Karnataka',
          image_url: aiGradePreview?.image_url || '',
          ai_verified: Boolean(aiGradePreview),
        }),
      });
      onToast(`Listing published! +${res.points_awarded} Loyalty Points credited!`, 'success');
      setShowCreateModal(false);
      setAiGradePreview(null);
      onRefresh();
      onUserUpdated();
    } catch (err) {
      onToast(err.message, 'error');
    } finally {
      setSubmitting(false);
    }
  }

  async function handlePlaceBid(listing) {
    const inp = activeBidInputs[listing.id] || {};
    const defaultNext = listing.current_highest_bid
      ? +(listing.current_highest_bid + 1).toFixed(2)
      : listing.min_price_per_kg;
    const price = parseFloat(inp.price || defaultNext);
    const terms = inp.terms || 'Free Farm-gate pickup + instant wallet settlement';

    setSubmitting(true);
    try {
      const res = await apiFetch(`/api/listings/${listing.id}/bids`, {
        method: 'POST',
        body: JSON.stringify({
          price_per_kg: price,
          quantity_kg: listing.quantity_kg,
          delivery_terms: terms,
        }),
      });
      onToast(
        res.wallet_warning
          ? `Bid ₹${price}/kg placed! ${res.wallet_warning}`
          : `Live bid ₹${price}/kg placed on ${listing.crop_name}!`,
        res.wallet_warning ? 'warning' : 'success'
      );
      setActiveBidInputs((prev) => ({ ...prev, [listing.id]: { ...prev[listing.id], price: '' } }));
      onRefresh();
    } catch (err) {
      onToast(err.message, 'error');
    } finally {
      setSubmitting(false);
    }
  }

  async function handleAcceptBid(bidId) {
    setSubmitting(true);
    try {
      const res = await apiFetch(`/api/bids/${bidId}/accept`, { method: 'POST' });
      onToast(res.message, 'success');
      setReceiptData({
        ...res.transaction,
        points_awarded: res.points_awarded,
        new_reward_points: res.new_reward_points,
      });
      onRefresh();
      onUserUpdated();
    } catch (err) {
      onToast(err.message, 'error');
    } finally {
      setSubmitting(false);
    }
  }

  async function handleRejectBid(bidId) {
    try {
      await apiFetch(`/api/bids/${bidId}/reject`, { method: 'POST' });
      onToast('Bid rejected.', 'info');
      onRefresh();
    } catch (err) {
      onToast(err.message, 'error');
    }
  }

  async function handleSendChat(e) {
    e.preventDefault();
    if (!chatInput.trim() || !chatListing) return;
    const receiverId =
      user.id === chatListing.farmer_id
        ? chatListing.bids?.[0]?.buyer_id || chatListing.farmer_id
        : chatListing.farmer_id;
    try {
      const res = await apiFetch(`/api/listings/${chatListing.id}/messages`, {
        method: 'POST',
        body: JSON.stringify({ receiver_id: receiverId, content: chatInput.trim() }),
      });
      setChatMessages((prev) => [...prev, res.message]);
      setChatInput('');
    } catch (err) {
      onToast(err.message, 'error');
    }
  }

  const openCount = listings.filter((l) => l.status === 'open').length;
  const totalBids = listings.reduce((acc, l) => acc + (l.bids_count || 0), 0);

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <div className="rounded-2xl bg-gradient-to-br from-emerald-800 via-emerald-700 to-teal-800 p-6 text-white shadow-lg">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-bold tracking-wide text-emerald-100">
              <span className="h-2 w-2 animate-pulse rounded-full bg-lime-300" />
              LIVE STOCK-MARKET ORDER BOOK • {t(lang, 'freeBadge')}
            </div>
            <h1 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">{t(lang, 'heroTitle')}</h1>
            <p className="mt-1 max-w-2xl text-sm text-emerald-100">{t(lang, 'heroSub')}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            {user?.role === 'farmer' && (
              <button
                onClick={() => setShowCreateModal(true)}
                className="flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-emerald-800 shadow-md transition hover:bg-emerald-50"
              >
                <Plus className="h-4 w-4" /> {t(lang, 'listCrop')}
              </button>
            )}
            {onOpenCall && (
              <button
                onClick={onOpenCall}
                className="flex items-center gap-2 rounded-xl bg-lime-400 px-4 py-3 text-sm font-extrabold text-slate-950 shadow-md transition hover:bg-lime-300"
              >
                <PhoneCall className="h-4 w-4" /> Free AI Call (22 Langs)
              </button>
            )}
            <button
              onClick={onOpenVoice}
              className="flex items-center gap-2 rounded-xl border border-emerald-300/40 bg-emerald-900/40 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-900/70"
            >
              <Sparkles className="h-4 w-4 text-amber-300" /> {t(lang, 'askVoice')}
            </button>
          </div>
        </div>

        {/* Live Floor Stats */}
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-xl bg-white/10 p-3 backdrop-blur-sm">
            <div className="text-xs text-emerald-100">Live Open Auctions</div>
            <div className="mt-0.5 text-2xl font-extrabold">{openCount}</div>
          </div>
          <div className="rounded-xl bg-white/10 p-3 backdrop-blur-sm">
            <div className="text-xs text-emerald-100">Active Competitive Bids</div>
            <div className="mt-0.5 text-2xl font-extrabold">{totalBids}</div>
          </div>
          <div className="rounded-xl bg-white/10 p-3 backdrop-blur-sm">
            <div className="text-xs text-emerald-100">Commission Agent Fee</div>
            <div className="mt-0.5 text-2xl font-extrabold text-lime-300">0% (Direct)</div>
          </div>
          <div className="rounded-xl bg-white/10 p-3 backdrop-blur-sm">
            <div className="text-xs text-emerald-100">
              {user?.role === 'farmer' ? 'Your Reward Points' : 'Verified Supply Hubs'}
            </div>
            <div className="mt-0.5 text-2xl font-extrabold text-amber-300">
              {user?.role === 'farmer' ? `${user.reward_points} pts` : '8 APMCs'}
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex items-center gap-1.5 text-xs font-bold uppercase text-slate-500">
          <Filter className="h-4 w-4" /> Filter Floor:
        </div>
        <select
          value={cropFilter}
          onChange={(e) => setCropFilter(e.target.value)}
          className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium focus:border-emerald-500 focus:outline-none"
        >
          {BID_CROPS.map((c) => (
            <option key={c} value={c}>{c === 'All' ? 'All Crops' : c}</option>
          ))}
        </select>
        <select
          value={districtFilter}
          onChange={(e) => setDistrictFilter(e.target.value)}
          className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium focus:border-emerald-500 focus:outline-none"
        >
          {BID_DISTRICTS.map((d) => (
            <option key={d} value={d}>{d === 'All' ? 'All Districts' : d}</option>
          ))}
        </select>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium focus:border-emerald-500 focus:outline-none"
        >
          <option value="All">All Statuses</option>
          <option value="open">Open Auctions</option>
          <option value="closed">Closed / Sold</option>
        </select>
        <div className="ml-auto text-xs text-slate-500">
          Showing <strong className="text-slate-800">{filtered.length}</strong> lots
        </div>
      </div>

      {/* Live Order Book Cards */}
      <div className="grid gap-6 lg:grid-cols-2">
        {filtered.map((listing) => {
          const isOwner = user?.id === listing.farmer_id;
          const highest = listing.current_highest_bid || 0;
          const vsMandi = highest
            ? (((highest - listing.mandi_benchmark_price) / Math.max(listing.mandi_benchmark_price, 1)) * 100).toFixed(1)
            : null;
          const grad = BID_CROP_GRADIENTS[listing.crop_name] || 'from-emerald-600 to-teal-700';
          const bidDraft = activeBidInputs[listing.id] || {};
          const suggestedBid = highest ? +(highest + 1).toFixed(2) : listing.min_price_per_kg;

          return (
            <div
              key={listing.id}
              className={`overflow-hidden rounded-2xl border bg-white shadow-sm transition hover:shadow-md ${
                flashedListingId === listing.id ? 'bid-flash border-emerald-500 ring-2 ring-emerald-300' : 'border-slate-200'
              }`}
            >
              {/* Card Header */}
              <div className={`relative bg-gradient-to-r ${grad} px-5 py-4 text-white`}>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="rounded-md bg-black/25 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider">
                        LOT #{listing.id}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase ${
                          listing.status === 'open' ? 'bg-lime-400 text-slate-900' : 'bg-slate-900/70 text-white'
                        }`}
                      >
                        {listing.status === 'open' ? '● LIVE BIDDING' : '✓ SOLD / CLOSED'}
                      </span>
                      <span className="rounded-full bg-white/20 px-2 py-0.5 text-[11px] font-semibold">
                        AI {listing.quality_grade} ({listing.ai_quality_score}%)
                      </span>
                    </div>
                    <h3 className="mt-1.5 text-xl font-extrabold">
                      {listing.crop_name}{' '}
                      <span className="text-sm font-medium text-white/85">• {listing.variety}</span>
                    </h3>
                    <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-white/90">
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5" /> {listing.location}
                      </span>
                      <span>📦 {listing.quantity_kg} kg</span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" /> Harvest: {listing.harvest_date}
                      </span>
                    </div>
                  </div>
                  {listing.image_url && (
                    <img
                      src={`${API_BASE}${listing.image_url}`}
                      alt={listing.crop_name}
                      className="h-16 w-16 rounded-xl border-2 border-white/40 object-cover shadow"
                    />
                  )}
                </div>
              </div>

              {/* Price Strip (Stock Market Style) */}
              <div className="grid grid-cols-3 divide-x divide-slate-200 border-b border-slate-200 bg-slate-50 text-center">
                <div className="p-3">
                  <div className="text-[11px] font-semibold uppercase text-slate-500">Reserve Min</div>
                  <div className="mt-0.5 text-base font-bold text-slate-800">{formatINR(listing.min_price_per_kg)}/kg</div>
                </div>
                <div className="p-3">
                  <div className="text-[11px] font-semibold uppercase text-slate-500">Local APMC Avg</div>
                  <div className="mt-0.5 text-base font-bold text-slate-700">{formatINR(listing.mandi_benchmark_price)}/kg</div>
                </div>
                <div className="bg-emerald-50/70 p-3">
                  <div className="text-[11px] font-semibold uppercase text-emerald-700">Live Top Bid</div>
                  <div className="mt-0.5 flex items-center justify-center gap-1.5 text-base font-extrabold text-emerald-700">
                    {highest > 0 ? `${formatINR(highest)}/kg` : 'Awaiting Bids'}
                    {vsMandi !== null && (
                      <span
                        className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${
                          Number(vsMandi) >= 0 ? 'bg-emerald-200 text-emerald-900' : 'bg-amber-200 text-amber-900'
                        }`}
                      >
                        {Number(vsMandi) >= 0 ? `+${vsMandi}%` : `${vsMandi}%`}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Official Govt MSP Guardrail + QR Passport Strip */}
              {listing.msp_benchmark && (
                <div className={`flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2 text-[11px] font-bold ${
                  listing.msp_benchmark.status === 'below_msp'
                    ? 'border-rose-200 bg-rose-50 text-rose-900'
                    : 'border-emerald-200 bg-emerald-50/70 text-emerald-900'
                }`}>
                  <span>🏛️ {listing.msp_benchmark.guardrail_message}</span>
                  {listing.receipt_number && (
                    <button
                      onClick={() => onOpenTrace?.(listing.receipt_number)}
                      className="inline-flex items-center gap-1 rounded-lg bg-[#146c2e] px-2.5 py-1 text-[11px] font-extrabold text-white hover:bg-[#198238]"
                    >
                      <QrCode className="h-3.5 w-3.5" /> QR Passport &amp; PDF
                    </button>
                  )}
                </div>
              )}

              {/* Body */}
              <div className="p-5 space-y-4">
                {/* Farmer & AI Vision Note */}
                <div className="flex items-center justify-between gap-2 rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-600">
                  <div>
                    <strong className="text-slate-900">Farmer: {listing.farmer_name}</strong>
                    <span className="ml-2 inline-flex items-center gap-0.5 text-emerald-700 font-semibold">
                      <ShieldCheck className="h-3.5 w-3.5" /> Direct Verified
                    </span>
                    <div className="mt-0.5 text-[11px] text-slate-500">🤖 {listing.ai_quality_notes}</div>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5">
                    <button
                      onClick={() => handleDirectTraderCall(listing)}
                      className="flex items-center gap-1 rounded-lg bg-emerald-600 px-2.5 py-1.5 text-xs font-bold text-white hover:bg-emerald-700"
                      title="Direct Farmer-Buyer Call Bridge"
                    >
                      <PhoneCall className="h-3.5 w-3.5" /> Call
                    </button>
                    <button
                      onClick={() => setChatListing(listing)}
                      className="flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                    >
                      <MessageSquare className="h-3.5 w-3.5 text-emerald-600" /> Chat
                    </button>
                  </div>
                </div>

                {/* Live Bid Order Book Ladder */}
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-600">
                      <TrendingUp className="h-3.5 w-3.5 text-emerald-600" /> Live Order Book ({listing.bids.length} Bids)
                    </span>
                    <span className="text-[11px] text-slate-400">Ranked highest → lowest</span>
                  </div>

                  {listing.bids.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-slate-300 py-5 text-center text-xs text-slate-500">
                      No bids yet — Buyers can open the order book at {formatINR(listing.min_price_per_kg)}/kg!
                    </div>
                  ) : (
                    <div className="max-h-56 space-y-2 overflow-y-auto pr-1">
                      {listing.bids.map((b, idx) => (
                        <div
                          key={b.id}
                          className={`flex flex-wrap items-center justify-between gap-2 rounded-xl border p-3 text-xs ${
                            b.status === 'accepted'
                              ? 'border-emerald-500 bg-emerald-50'
                              : idx === 0 && b.status === 'active'
                              ? 'border-emerald-300 bg-emerald-50/40'
                              : 'border-slate-200 bg-white'
                          }`}
                        >
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-1.5">
                              <span className="font-bold text-slate-900">{b.buyer_name}</span>
                              {b.buyer_verified && <ShieldCheck className="h-3.5 w-3.5 text-blue-600" />}
                              <span
                                className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                                  b.status === 'accepted'
                                    ? 'bg-emerald-600 text-white'
                                    : b.status === 'active'
                                    ? 'bg-emerald-100 text-emerald-800'
                                    : b.status === 'outbid'
                                    ? 'bg-amber-100 text-amber-800'
                                    : 'bg-slate-200 text-slate-600'
                                }`}
                              >
                                {b.status}
                              </span>
                            </div>
                            <div className="mt-0.5 text-[11px] text-slate-500">{b.delivery_terms}</div>
                          </div>

                          <div className="text-right">
                            <div className="text-sm font-extrabold text-slate-900">
                              {formatINR(b.price_per_kg)}/kg
                            </div>
                            <div className="text-[11px] font-semibold text-emerald-700">
                              Total: {formatINR(b.total_amount)} ({b.pct_vs_mandi >= 0 ? `+${b.pct_vs_mandi}%` : `${b.pct_vs_mandi}%`} APMC)
                            </div>
                          </div>

                          {isOwner && listing.status === 'open' && b.status !== 'rejected' && (
                            <div className="flex w-full justify-end gap-2 pt-1.5 border-t border-slate-100">
                              <button
                                disabled={submitting}
                                onClick={() => handleAcceptBid(b.id)}
                                className="flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-700"
                              >
                                <CheckCircle2 className="h-3.5 w-3.5" /> Accept & Settle (+100 pts)
                              </button>
                              <button
                                disabled={submitting}
                                onClick={() => handleRejectBid(b.id)}
                                className="flex items-center gap-1 rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-red-50 hover:text-red-700"
                              >
                                <XCircle className="h-3.5 w-3.5" /> Reject
                              </button>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Buyer Live Bid Placement Box */}
                {user?.role === 'buyer' && listing.status === 'open' && (
                  <div className="rounded-xl border border-blue-200 bg-blue-50/60 p-3.5">
                    <div className="mb-2 flex items-center justify-between text-xs font-bold text-blue-900">
                      <span className="flex items-center gap-1.5">
                        <Gavel className="h-4 w-4 text-blue-600" /> Place Competitive Bid
                      </span>
                      <span className="text-[11px] font-normal text-blue-700">
                        Suggested next: {formatINR(suggestedBid)}/kg
                      </span>
                    </div>
                    <div className="grid gap-2 sm:grid-cols-3">
                      <input
                        type="number"
                        step="0.5"
                        min={listing.min_price_per_kg}
                        value={bidDraft.price ?? ''}
                        onChange={(e) =>
                          setActiveBidInputs((p) => ({
                            ...p,
                            [listing.id]: { ...p[listing.id], price: e.target.value },
                          }))
                        }
                        placeholder={`₹${suggestedBid}/kg`}
                        className="rounded-lg border border-blue-300 bg-white px-3 py-2 text-sm font-semibold focus:border-blue-600 focus:outline-none"
                      />
                      <input
                        value={bidDraft.terms ?? ''}
                        onChange={(e) =>
                          setActiveBidInputs((p) => ({
                            ...p,
                            [listing.id]: { ...p[listing.id], terms: e.target.value },
                          }))
                        }
                        placeholder="Delivery terms (e.g. Free farm-gate pickup)"
                        className="rounded-lg border border-blue-300 bg-white px-3 py-2 text-xs focus:border-blue-600 focus:outline-none sm:col-span-2"
                      />
                    </div>
                    <button
                      disabled={submitting}
                      onClick={() => handlePlaceBid(listing)}
                      className="mt-2.5 flex w-full items-center justify-center gap-1.5 rounded-lg bg-blue-600 py-2 text-xs font-bold text-white shadow-sm hover:bg-blue-700"
                    >
                      <TrendingUp className="h-4 w-4" /> Submit Live Bid (
                      {formatINR((parseFloat(bidDraft.price || suggestedBid) || 0) * listing.quantity_kg)} Total)
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Create Crop Listing Modal (with AI Vision Grader!) */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div>
                <h3 className="text-lg font-extrabold text-slate-900">List Agricultural Produce (100% Free)</h3>
                <p className="text-xs text-emerald-700 font-medium">
                  Earn +30 Loyalty Points on listing & +25 Bonus Points with AI Vision Photo Grading!
                </p>
              </div>
              <button onClick={() => setShowCreateModal(false)} className="text-slate-400 hover:text-slate-700">
                <XCircle className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleCreateListing} className="mt-4 space-y-4">
              {/* AI Vision Crop Photo Upload */}
              <div className="rounded-xl border-2 border-dashed border-emerald-300 bg-emerald-50/50 p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-1.5 text-sm font-bold text-emerald-900">
                      <Sparkles className="h-4 w-4 text-emerald-600" /> AI Crop Quality Grader (Optional Photo)
                    </div>
                    <p className="text-xs text-slate-600">
                      Upload a photo of your produce for instant AI Grade A+/A/B badge & +25 Reward Points.
                    </p>
                  </div>
                  <label className="cursor-pointer rounded-lg bg-emerald-600 px-3 py-2 text-xs font-bold text-white hover:bg-emerald-700">
                    <span className="flex items-center gap-1.5">
                      <Upload className="h-3.5 w-3.5" /> {uploadingImg ? 'Grading...' : 'Upload Photo'}
                    </span>
                    <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                  </label>
                </div>
                {aiGradePreview && (
                  <div className="mt-3 flex items-center gap-3 rounded-lg bg-white p-2.5 border border-emerald-200">
                    <img
                      src={`${API_BASE}${aiGradePreview.image_url}`}
                      alt="Uploaded crop"
                      className="h-12 w-12 rounded-lg object-cover"
                    />
                    <div className="text-xs">
                      <div className="font-bold text-emerald-800">
                        {aiGradePreview.quality_grade} • AI Freshness Score: {aiGradePreview.ai_quality_score}/100
                      </div>
                      <div className="text-slate-600">{aiGradePreview.ai_quality_notes}</div>
                    </div>
                  </div>
                )}
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">Crop Name *</label>
                  <select
                    value={newCrop}
                    onChange={(e) => setNewCrop(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  >
                    {BID_CROPS.filter((c) => c !== 'All').map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">Variety</label>
                  <input
                    value={newVariety}
                    onChange={(e) => setNewVariety(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">Quantity (kg) *</label>
                  <input
                    type="number"
                    required
                    min="10"
                    value={newQty}
                    onChange={(e) => setNewQty(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">Min Reserve (₹/kg) *</label>
                  <input
                    type="number"
                    step="0.5"
                    required
                    value={newMinPrice}
                    onChange={(e) => setNewMinPrice(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">Expected (₹/kg) *</label>
                  <input
                    type="number"
                    step="0.5"
                    required
                    value={newExpPrice}
                    onChange={(e) => setNewExpPrice(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">Quality Grade</label>
                  <select
                    value={newGrade}
                    onChange={(e) => setNewGrade(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  >
                    <option value="Grade A+">Grade A+</option>
                    <option value="Grade A">Grade A</option>
                    <option value="Grade B">Grade B</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">Harvest Date</label>
                  <input
                    type="date"
                    value={newHarvest}
                    onChange={(e) => setNewHarvest(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">District</label>
                  <select
                    value={newDistrict}
                    onChange={(e) => setNewDistrict(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  >
                    {BID_DISTRICTS.filter((d) => d !== 'All').map((d) => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-xl bg-emerald-600 py-3 text-sm font-bold text-white hover:bg-emerald-700"
              >
                Publish to Live Bidding Floor (₹0 Fee)
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Direct Farmer-Buyer Communication Modal */}
      {chatListing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm">
          <div className="flex h-[500px] w-full max-w-md flex-col rounded-2xl bg-white shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between bg-emerald-700 px-4 py-3 text-white">
              <div>
                <div className="text-sm font-bold">Direct Chat — {chatListing.crop_name} (Lot #{chatListing.id})</div>
                <div className="text-[11px] text-emerald-100">Zero intermediaries • Direct Farmer ↔ Buyer messaging</div>
              </div>
              <button onClick={() => setChatListing(null)} className="text-white/80 hover:text-white">
                <XCircle className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 space-y-2.5 overflow-y-auto p-4 bg-slate-50">
              {chatMessages.length === 0 ? (
                <div className="text-center text-xs text-slate-400 mt-10">
                  Start direct negotiation on delivery schedule, quality inspection, or packaging!
                </div>
              ) : (
                chatMessages.map((m) => (
                  <div
                    key={m.id}
                    className={`max-w-[85%] rounded-xl px-3.5 py-2.5 text-xs shadow-sm ${
                      m.sender_id === user?.id
                        ? 'ml-auto bg-emerald-600 text-white'
                        : 'bg-white text-slate-800 border border-slate-200'
                    }`}
                  >
                    <div className="mb-0.5 text-[10px] font-bold opacity-80">
                      {m.sender_name} ({m.sender_role})
                    </div>
                    <div>{m.content}</div>
                  </div>
                ))
              )}
            </div>
            <form onSubmit={handleSendChat} className="flex gap-2 border-t border-slate-200 bg-white p-3">
              <input
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Type direct message..."
                className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-emerald-500 focus:outline-none"
              />
              <button type="submit" className="rounded-lg bg-emerald-600 px-3 py-2 text-white hover:bg-emerald-700">
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Digital Settlement Receipt Modal */}
      {receiptData && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl border border-emerald-200">
            <div className="text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                <Receipt className="h-6 w-6" />
              </div>
              <h3 className="mt-3 text-xl font-extrabold text-slate-900">Trade Settled & Verified!</h3>
              <p className="text-xs text-slate-500">Digital Receipt #{receiptData.receipt_number}</p>
            </div>
            <div className="mt-4 space-y-2 rounded-xl bg-slate-50 p-4 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Produce Sold</span>
                <span className="font-bold text-slate-900">{receiptData.crop_name} ({receiptData.quantity_kg} kg)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Winning Price</span>
                <span className="font-bold text-slate-900">{formatINR(receiptData.price_per_kg)}/kg</span>
              </div>
              <div className="flex justify-between border-t border-slate-200 pt-2 text-sm">
                <span className="font-bold text-slate-700">Total Settled</span>
                <span className="font-extrabold text-emerald-700">{formatINR(receiptData.total_amount)}</span>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-amber-50 p-2 text-amber-900 font-semibold">
                <span className="flex items-center gap-1"><Award className="h-4 w-4" /> Loyalty Points Earned</span>
                <span>+{receiptData.points_awarded} pts (Bal: {receiptData.new_reward_points})</span>
              </div>
              <div className="pt-1 text-[10px] text-slate-400 break-all">
                HMAC-SHA256 Verification Hash: {receiptData.verification_hash}
              </div>
            </div>
            <button
              onClick={() => setReceiptData(null)}
              className="mt-4 w-full rounded-xl bg-emerald-600 py-2.5 text-sm font-bold text-white hover:bg-emerald-700"
            >
              Done
            </button>
          </div>
        </div>
      )}

      {/* Direct Farmer <-> Buyer Call Bridge Modal */}
      {directCallBridge && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl border border-emerald-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-emerald-700 font-extrabold text-sm">
                <PhoneCall className="h-5 w-5" /> Direct Verified Call Bridge
              </div>
              <button onClick={() => setDirectCallBridge(null)} className="text-slate-400 hover:text-slate-700">
                <XCircle className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-4 rounded-xl bg-emerald-50 p-4 text-center">
              <div className="text-xs font-bold uppercase text-emerald-700">{directCallBridge.target_role}</div>
              <div className="mt-1 text-lg font-black text-slate-900">{directCallBridge.target_name}</div>
              <div className="mt-1 font-mono text-base font-extrabold text-emerald-700">+91 {directCallBridge.phone}</div>
              <div className="mt-1 text-[11px] text-slate-500">
                Crop: {directCallBridge.cropName} • Free Toll-Free Bridge: {directCallBridge.toll_free_bridge}
              </div>
            </div>
            <div className="mt-3 rounded-xl bg-slate-50 p-3 text-xs text-slate-700 border border-slate-200">
              <div className="font-bold text-slate-900 mb-1">22-Language Call Opener ({directCallBridge.language.toUpperCase()}):</div>
              <div>{directCallBridge.suggested_opener}</div>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <a
                href={directCallBridge.tel_uri}
                className="flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 py-2.5 text-xs font-black text-white hover:bg-emerald-700"
              >
                <PhoneCall className="h-4 w-4" /> Call Now
              </a>
              <button
                onClick={() => {
                  setDirectCallBridge(null);
                  if (onOpenCall) onOpenCall();
                }}
                className="flex items-center justify-center gap-1.5 rounded-xl bg-amber-400 py-2.5 text-xs font-black text-slate-950 hover:bg-amber-300"
              >
                📞 Free 1800 AI Call
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ==============================================================================
// SECTION: components/MarketIntelligence.jsx
// ==============================================================================
function MarketIntelligence({ user }) {
  const [crops, setCrops] = useState(['Tomato', 'Arecanut', 'Onion', 'Byadgi Chilli', 'Rice (Paddy)', 'Wheat', 'Cotton', 'Sugarcane']);
  const [districts, setDistricts] = useState(['Shivamogga', 'Bengaluru', 'Mandya', 'Haveri', 'Davangere', 'Dharwad', 'Mysuru', 'Belagavi']);
  const [crop, setCrop] = useState('Tomato');
  const [district, setDistrict] = useState(user?.district || 'Shivamogga');
  const [selectedMandi, setSelectedMandi] = useState('');
  const [horizonDays, setHorizonDays] = useState(14);
  const [tableTab, setTableTab] = useState('future'); // past | present | future
  const [data, setData] = useState(null);
  const [weatherAdv, setWeatherAdv] = useState(null);
  const [loading, setLoading] = useState(true);

  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);

  useEffect(() => {
    apiFetch('/api/market-intelligence/meta')
      .then((res) => {
        if (res.crops?.length) setCrops(res.crops);
        if (res.districts?.length) setDistricts(res.districts);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams({ crop, district, days: String(horizonDays) });
    if (selectedMandi) params.set('mandi', selectedMandi);
    apiFetch(`/api/market-intelligence?${params.toString()}`)
      .then((res) => setData(res))
      .catch(() => {})
      .finally(() => setLoading(false));

    apiFetch(`/api/smart/weather-spoilage?crop=${encodeURIComponent(crop)}&district=${encodeURIComponent(district)}&quantity_kg=500`)
      .then((res) => setWeatherAdv(res))
      .catch(() => setWeatherAdv(null));
  }, [crop, district, selectedMandi, horizonDays]);

  // Render Leaflet OpenStreetMap with Mandi price pins
  useEffect(() => {
    if (!data?.mandi_comparisons || !mapContainerRef.current) return;

    if (!mapInstanceRef.current) {
      mapInstanceRef.current = L.map(mapContainerRef.current, {
        center: [14.2, 76.2],
        zoom: 6,
        scrollWheelZoom: false,
      });
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors',
      }).addTo(mapInstanceRef.current);
    }

    const map = mapInstanceRef.current;
    map.eachLayer((layer) => {
      if (layer instanceof L.CircleMarker) map.removeLayer(layer);
    });

    data.mandi_comparisons.forEach((m, idx) => {
      const isBest = idx === 0;
      const marker = L.circleMarker([m.lat, m.lng], {
        radius: isBest ? 11 : 8,
        fillColor: isBest ? '#059669' : '#2563eb',
        color: '#ffffff',
        weight: 2,
        opacity: 1,
        fillOpacity: 0.9,
      }).addTo(map);

      marker.bindPopup(
        `<div style="font-family:Inter,sans-serif;font-size:12px;">
          <strong>${m.mandi_name}</strong> ${isBest ? '🏆 Best Net Profit' : ''}<br/>
          Modal Price: <b>₹${m.current_price}/kg</b><br/>
          Est. Transport: ₹${m.est_transport_per_kg}/kg (${m.distance_km} km)<br/>
          <span style="color:#047857;font-weight:700;">Net Realized: ₹${m.net_realized_price}/kg</span><br/>
          Demand: ${m.demand_level}
        </div>`
      );
    });
  }, [data]);

  useEffect(() => {
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  // Build unified PAST -> PRESENT -> FUTURE chart data
  const chartData = [];
  let todayLabel = '';
  if (data) {
    data.historical_series.forEach((h) => {
      chartData.push({
        date: h.date.slice(5),
        fullDate: h.date,
        past: h.price,
        future: null,
        upper: null,
        lower: null,
      });
    });
    if (chartData.length > 0) {
      todayLabel = chartData[chartData.length - 1].date;
      chartData[chartData.length - 1].future = chartData[chartData.length - 1].past;
    }
    data.forecast_series.forEach((f) => {
      chartData.push({
        date: f.date.slice(5),
        fullDate: f.date,
        past: null,
        future: f.predicted_price,
        upper: f.upper_bound,
        lower: f.lower_bound,
      });
    });
  }

  const ts = data?.timeline_summary;

  return (
    <div className="space-y-6">
      {/* Header & Controls */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:flex-row lg:items-center">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700">
            <Brain className="h-4 w-4" /> XGBoost ML Engine • Past, Present & Future Price Intelligence
          </div>
          <h2 className="mt-1 text-2xl font-extrabold text-slate-900">
            Past, Present & Future Crop Price Predictions
          </h2>
          <p className="text-xs text-slate-500">
            Track 30-day historical prices, compare live APMC vs. direct MandiDirect bids today, and predict up to 30 days ahead.
          </p>
        </div>

        <div className="flex flex-wrap items-end gap-3">
          <div>
            <label className="mb-1 block text-[11px] font-bold uppercase text-slate-500">Crop</label>
            <select
              value={crop}
              onChange={(e) => { setCrop(e.target.value); setSelectedMandi(''); }}
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold focus:border-emerald-500 focus:outline-none"
            >
              {crops.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-[11px] font-bold uppercase text-slate-500">Your Farm District</label>
            <select
              value={district}
              onChange={(e) => setDistrict(e.target.value)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold focus:border-emerald-500 focus:outline-none"
            >
              {districts.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-[11px] font-bold uppercase text-slate-500">Future Horizon</label>
            <div className="flex rounded-lg border border-slate-300 bg-slate-50 p-0.5">
              {[7, 14, 30].map((d) => (
                <button
                  key={d}
                  onClick={() => setHorizonDays(d)}
                  className={`rounded-md px-3 py-1.5 text-xs font-bold transition ${
                    horizonDays === d ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  +{d}d
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {loading && !data ? (
        <div className="rounded-2xl bg-white p-12 text-center text-sm text-slate-500">
          Running XGBoost Past / Present / Future model...
        </div>
      ) : data ? (
        <>
          {/* 3-Column PAST • PRESENT • FUTURE Cards */}
          {ts && (
            <div className="grid gap-4 lg:grid-cols-3">
              {/* PAST Card */}
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-extrabold text-slate-700">
                    <History className="h-3.5 w-3.5" /> PAST ({ts.past.window_days} DAYS)
                  </span>
                  <span
                    className={`rounded-md px-2 py-0.5 text-xs font-bold ${
                      ts.past.change_pct >= 0 ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-700'
                    }`}
                  >
                    {ts.past.change_pct >= 0 ? `+${ts.past.change_pct}%` : `${ts.past.change_pct}%`}
                  </span>
                </div>
                <div className="mt-3 flex items-baseline justify-between">
                  <div>
                    <div className="text-[11px] font-semibold text-slate-500">30-Day Avg Price</div>
                    <div className="text-2xl font-extrabold text-slate-900">{formatINR(ts.past.avg_30d)}/kg</div>
                  </div>
                  <div className="text-right">
                    <div className="text-[11px] font-semibold text-slate-500">7-Day Avg</div>
                    <div className="text-base font-bold text-slate-700">{formatINR(ts.past.avg_7d)}/kg</div>
                  </div>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2 rounded-xl bg-slate-50 p-2.5 text-xs">
                  <div>
                    <span className="text-slate-500">30d Low:</span>{' '}
                    <strong className="text-slate-800">{formatINR(ts.past.min_price)}</strong>
                  </div>
                  <div className="text-right">
                    <span className="text-slate-500">30d High:</span>{' '}
                    <strong className="text-slate-800">{formatINR(ts.past.max_price)}</strong>
                  </div>
                </div>
              </div>

              {/* PRESENT Card */}
              <div className="rounded-2xl border-2 border-blue-500 bg-gradient-to-br from-blue-50/80 via-white to-white p-5 shadow-md">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-600 px-3 py-1 text-xs font-extrabold text-white">
                    <Radio className="h-3.5 w-3.5 animate-pulse" /> PRESENT (LIVE TODAY)
                  </span>
                  <span className="rounded-md bg-blue-100 px-2 py-0.5 text-[11px] font-bold text-blue-800">
                    {ts.present.demand_level} Demand
                  </span>
                </div>
                <div className="mt-3 flex items-baseline justify-between">
                  <div>
                    <div className="text-[11px] font-semibold text-slate-500">Today APMC ({data.selected_mandi})</div>
                    <div className="text-2xl font-extrabold text-slate-900">{formatINR(ts.present.apmc_modal_price)}/kg</div>
                  </div>
                  <div className="text-right">
                    <div className="text-[11px] font-semibold text-emerald-700">Live MandiDirect Bid</div>
                    <div className="text-xl font-extrabold text-emerald-700">{formatINR(ts.present.live_agriconnect_bid)}/kg</div>
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between rounded-xl bg-emerald-50 border border-emerald-200 px-3 py-2 text-xs font-bold text-emerald-800">
                  <span>Direct Bidding Advantage</span>
                  <span>
                    {ts.present.direct_advantage_pct >= 0
                      ? `+${ts.present.direct_advantage_pct}% vs APMC`
                      : `${ts.present.direct_advantage_pct}% vs APMC`}
                  </span>
                </div>
              </div>

              {/* FUTURE Card */}
              <div className="rounded-2xl border-2 border-emerald-500 bg-gradient-to-br from-emerald-50/80 via-white to-white p-5 shadow-md">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-3 py-1 text-xs font-extrabold text-white">
                    <CalendarClock className="h-3.5 w-3.5" /> FUTURE (+{ts.future.horizon_days} DAYS ML)
                  </span>
                  <span
                    className={`rounded-md px-2 py-0.5 text-xs font-bold ${
                      ts.future.expected_change_pct >= 0 ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-700'
                    }`}
                  >
                    {ts.future.expected_change_pct >= 0
                      ? `+${ts.future.expected_change_pct}%`
                      : `${ts.future.expected_change_pct}%`}
                  </span>
                </div>
                <div className="mt-3 flex items-baseline justify-between">
                  <div>
                    <div className="text-[11px] font-semibold text-slate-500">Predicted ({ts.future.end_date})</div>
                    <div className="text-2xl font-extrabold text-emerald-700">{formatINR(ts.future.end_price)}/kg</div>
                  </div>
                  <div className="text-right">
                    <div className="text-[11px] font-semibold text-amber-700">🏆 Peak Forecast Day</div>
                    <div className="text-base font-extrabold text-amber-700">{formatINR(ts.future.peak_price)}/kg</div>
                    <div className="text-[10px] font-semibold text-slate-500">on {ts.future.peak_date}</div>
                  </div>
                </div>
                <div className="mt-2.5 rounded-xl bg-emerald-900/5 px-3 py-2 text-[11px] font-semibold text-emerald-900">
                  XGBoost MAE: ₹{data.model_info?.mae_inr_per_kg}/kg • R²: {data.model_info?.r2_score}
                </div>
              </div>
            </div>
          )}

          {/* AI Signal Banner */}
          <div className="rounded-2xl border border-emerald-200 bg-gradient-to-r from-emerald-50 via-teal-50 to-white p-5 shadow-sm">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
              <div className="space-y-1">
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-600 px-3 py-1 text-xs font-extrabold text-white">
                  <Sparkles className="h-3.5 w-3.5" /> AI ACTION SIGNAL: {data.signal}
                </span>
                <p className="text-sm font-medium text-slate-800 pt-1">{data.ai_recommendation}</p>
              </div>
              {data.best_market && (
                <div className="shrink-0 rounded-xl border border-emerald-300 bg-white px-4 py-3 text-right shadow-sm">
                  <div className="text-[11px] font-bold uppercase text-emerald-700">Best Net-Profit Market</div>
                  <div className="text-base font-extrabold text-slate-900">{data.best_market.mandi_name}</div>
                  <div className="text-xs font-semibold text-emerald-700">
                    Net {formatINR(data.best_market.net_realized_price)}/kg (after {formatINR(data.best_market.est_transport_per_kg)} freight)
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* FEATURE #2: LIVE WEATHER + SPOILAGE RISK & COLD-STORAGE PROFIT ADVISOR */}
          {weatherAdv && (
            <div className="rounded-2xl border border-amber-200 bg-gradient-to-br from-amber-50/60 via-white to-sky-50/50 p-5 shadow-sm space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#146c2e] text-white shadow">
                    <CloudRain className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#b57906]">
                      LIVE WEATHER • SPOILAGE RISK • COLD-STORAGE PROFIT ENGINE
                    </div>
                    <h3 className="text-base font-extrabold text-slate-900">
                      {weatherAdv.crop} in {weatherAdv.district} — Sell Now vs. Cold Storage
                    </h3>
                  </div>
                </div>
                <span className={`rounded-full px-3.5 py-1 text-xs font-extrabold text-white shadow-sm ${
                  weatherAdv.economics.decision_color === 'rose'
                    ? 'bg-rose-700'
                    : weatherAdv.economics.decision_color === 'emerald'
                    ? 'bg-[#146c2e]'
                    : 'bg-[#d48f08]'
                }`}>
                  {weatherAdv.economics.decision}
                </span>
              </div>

              <div className="grid gap-3 md:grid-cols-4">
                <div className="rounded-xl border border-sky-200 bg-white p-3.5 text-xs">
                  <div className="flex items-center gap-1 font-bold text-sky-800">
                    <Thermometer className="h-4 w-4" /> Live Weather ({weatherAdv.district})
                  </div>
                  <div className="mt-1.5 text-xl font-extrabold text-slate-900">
                    {weatherAdv.weather.temperature_c}°C • {weatherAdv.weather.humidity_pct}% RH
                  </div>
                  <div className="mt-0.5 text-[11px] text-slate-600">
                    {weatherAdv.weather.condition} ({weatherAdv.weather.rain_48h_prob_pct}% 48h rain chance)
                  </div>
                </div>

                <div className={`rounded-xl border p-3.5 text-xs ${
                  weatherAdv.spoilage.risk_level === 'HIGH'
                    ? 'border-rose-300 bg-rose-50'
                    : weatherAdv.spoilage.risk_level === 'MODERATE'
                    ? 'border-amber-300 bg-amber-50'
                    : 'border-emerald-300 bg-emerald-50'
                }`}>
                  <div className="flex items-center gap-1 font-bold text-slate-800">
                    <AlertTriangle className="h-4 w-4 text-rose-600" /> Spoilage Risk Gauge
                  </div>
                  <div className="mt-1.5 text-xl font-extrabold text-slate-900">
                    {weatherAdv.spoilage.risk_level} ({weatherAdv.spoilage.score}/100)
                  </div>
                  <div className="mt-0.5 text-[11px] text-slate-700">
                    Safe ambient window: <strong>~{weatherAdv.spoilage.safe_ambient_hours} hrs</strong> (Cold: {weatherAdv.spoilage.cold_storage_shelf_days}d)
                  </div>
                </div>

                <div className="rounded-xl border border-emerald-200 bg-white p-3.5 text-xs">
                  <div className="flex items-center gap-1 font-bold text-[#146c2e]">
                    <Snowflake className="h-4 w-4" /> Cold-Storage Cost vs Peak
                  </div>
                  <div className="mt-1.5 text-xl font-extrabold text-[#146c2e]">
                    {weatherAdv.economics.net_extra_profit_total_inr >= 0 ? '+' : ''}
                    {formatINR(weatherAdv.economics.net_extra_profit_total_inr)}
                  </div>
                  <div className="mt-0.5 text-[11px] text-slate-600">
                    Storage fee: ₹{weatherAdv.economics.storage_fee_per_kg_week}/kg/wk ({weatherAdv.spoilage.ideal_temp})
                  </div>
                </div>

                <div className="rounded-xl border border-amber-200 bg-white p-3.5 text-xs">
                  <div className="font-bold text-amber-900">🏭 Nearest Cold Storage</div>
                  {weatherAdv.nearby_cold_storages?.[0] && (
                    <>
                      <div className="mt-1 font-extrabold text-slate-900 leading-snug">
                        {weatherAdv.nearby_cold_storages[0].name}
                      </div>
                      <div className="mt-0.5 text-[11px] text-slate-600">
                        {weatherAdv.nearby_cold_storages[0].distance_km} km • {weatherAdv.nearby_cold_storages[0].capacity_available_mt} MT free
                      </div>
                      <div className="mt-1 inline-block rounded bg-emerald-50 px-1.5 py-0.5 text-[10px] font-bold text-[#146c2e]">
                        {weatherAdv.nearby_cold_storages[0].govt_subsidy}
                      </div>
                    </>
                  )}
                </div>
              </div>

              <div className="rounded-xl border border-amber-200/80 bg-white/90 px-4 py-3 text-xs text-slate-800 leading-relaxed">
                <strong className="text-[#146c2e]">🤖 AI Harvest &amp; Storage Verdict: </strong>
                {weatherAdv.economics.summary}
              </div>
            </div>
          )}

          {/* Unified Past -> Present -> Future Chart + Geo Map */}
          <div className="grid gap-6 lg:grid-cols-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-3">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="flex items-center gap-2 text-base font-bold text-slate-900">
                    <TrendingUp className="h-4 w-4 text-emerald-600" /> Past (30d) → Present → Future (+{horizonDays}d) Timeline
                  </h3>
                  <p className="text-xs text-slate-500">{data.crop_name} at {data.selected_mandi} (₹/kg)</p>
                </div>
                <select
                  value={selectedMandi || data.selected_mandi}
                  onChange={(e) => setSelectedMandi(e.target.value)}
                  className="rounded-lg border border-slate-300 px-2.5 py-1 text-xs font-semibold"
                >
                  {data.mandi_comparisons.map((m) => (
                    <option key={m.mandi_name} value={m.mandi_name}>{m.mandi_name}</option>
                  ))}
                </select>
              </div>
              <div className="h-80 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <ComposedChart data={chartData} margin={{ top: 15, right: 10, left: 0, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="date" tick={{ fontSize: 10 }} />
                    <YAxis tick={{ fontSize: 11 }} domain={['auto', 'auto']} />
                    <Tooltip formatter={(val) => (val ? `₹${val}/kg` : '-')} />
                    <Legend wrapperStyle={{ fontSize: '12px' }} />
                    {todayLabel && (
                      <ReferenceLine
                        x={todayLabel}
                        stroke="#2563eb"
                        strokeWidth={2}
                        strokeDasharray="4 4"
                        label={{ value: 'TODAY (PRESENT)', position: 'top', fill: '#1d4ed8', fontSize: 10, fontWeight: 700 }}
                      />
                    )}
                    <Area type="monotone" dataKey="upper" stroke="none" fill="#a7f3d0" fillOpacity={0.35} name="Future Upper Band" />
                    <Line type="monotone" dataKey="past" stroke="#0f172a" strokeWidth={2.5} dot={false} name="PAST Historical (₹/kg)" />
                    <Line type="monotone" dataKey="future" stroke="#059669" strokeWidth={3} strokeDasharray="6 4" dot={{ r: 2.5 }} name="FUTURE XGBoost Forecast (₹/kg)" />
                  </ComposedChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-2">
              <h3 className="flex items-center gap-2 text-base font-bold text-slate-900">
                <MapPin className="h-4 w-4 text-emerald-600" /> Geo-Profitability Mandi Map
              </h3>
              <p className="mb-3 text-xs text-slate-500">
                Green pin = Highest Net Realized Price from {district}. Click pins for freight & demand breakdown.
              </p>
              <div ref={mapContainerRef} className="h-80 w-full rounded-xl border border-slate-200 z-0" />
            </div>
          </div>

          {/* Interactive Past / Present / Future Daily Schedule Table */}
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-4">
              <h3 className="text-base font-bold text-slate-900">Daily Price Ledger — Past, Present & Future</h3>
              <div className="flex gap-1.5">
                {[
                  { id: 'past', label: `Past (${data.historical_series.length}d)` },
                  { id: 'present', label: 'Present (All Mandis Today)' },
                  { id: 'future', label: `Future (+${data.forecast_series.length}d Forecast)` },
                ].map((tb) => (
                  <button
                    key={tb.id}
                    onClick={() => setTableTab(tb.id)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                      tableTab === tb.id ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {tb.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="max-h-72 overflow-y-auto overflow-x-auto">
              {tableTab === 'future' && (
                <table className="w-full text-left text-xs">
                  <thead className="sticky top-0 bg-emerald-50 text-[11px] font-bold uppercase text-emerald-800">
                    <tr>
                      <th className="px-5 py-3">Future Date</th>
                      <th className="px-4 py-3">XGBoost Predicted Price</th>
                      <th className="px-4 py-3">Expected Range (Low – High)</th>
                      <th className="px-4 py-3">Change vs Today</th>
                      <th className="px-4 py-3">Signal</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {data.forecast_series.map((f) => {
                      const diff = (((f.predicted_price - data.current_price) / Math.max(data.current_price, 1)) * 100).toFixed(1);
                      const isPeak = ts && f.date === ts.future.peak_date;
                      return (
                        <tr key={f.date} className={isPeak ? 'bg-amber-50/70 font-semibold' : 'hover:bg-slate-50'}>
                          <td className="px-5 py-2.5 font-mono text-slate-800">
                            {f.date} {isPeak && <span className="ml-1 rounded bg-amber-200 px-1.5 py-0.5 text-[10px] font-bold text-amber-900">🏆 PEAK</span>}
                          </td>
                          <td className="px-4 py-2.5 font-extrabold text-emerald-700">{formatINR(f.predicted_price)}/kg</td>
                          <td className="px-4 py-2.5 text-slate-500">{formatINR(f.lower_bound)} – {formatINR(f.upper_bound)}</td>
                          <td className={`px-4 py-2.5 font-bold ${Number(diff) >= 0 ? 'text-emerald-700' : 'text-rose-600'}`}>
                            {Number(diff) >= 0 ? `+${diff}%` : `${diff}%`}
                          </td>
                          <td className="px-4 py-2.5 text-[11px] text-slate-600">
                            {isPeak ? 'Best Projected Selling Day' : Number(diff) > 1.5 ? 'Bullish Uptrend' : Number(diff) < -1.5 ? 'Softening' : 'Stable'}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              )}

              {tableTab === 'past' && (
                <table className="w-full text-left text-xs">
                  <thead className="sticky top-0 bg-slate-50 text-[11px] font-bold uppercase text-slate-500">
                    <tr>
                      <th className="px-5 py-3">Historical Date</th>
                      <th className="px-4 py-3">APMC Modal Price</th>
                      <th className="px-4 py-3">Day Min</th>
                      <th className="px-4 py-3">Day Max</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {[...data.historical_series].reverse().map((h) => (
                      <tr key={h.date} className="hover:bg-slate-50">
                        <td className="px-5 py-2.5 font-mono text-slate-700">{h.date}</td>
                        <td className="px-4 py-2.5 font-bold text-slate-900">{formatINR(h.price)}/kg</td>
                        <td className="px-4 py-2.5 text-slate-500">{formatINR(h.min_price)}/kg</td>
                        <td className="px-4 py-2.5 text-slate-500">{formatINR(h.max_price)}/kg</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}

              {tableTab === 'present' && (
                <table className="w-full text-left text-xs">
                  <thead className="sticky top-0 bg-blue-50 text-[11px] font-bold uppercase text-blue-800">
                    <tr>
                      <th className="px-5 py-3">Mandi / Market Today</th>
                      <th className="px-4 py-3">State</th>
                      <th className="px-4 py-3">Modal Price</th>
                      <th className="px-4 py-3">Distance</th>
                      <th className="px-4 py-3">Est. Freight</th>
                      <th className="px-4 py-3">Net Realized</th>
                      <th className="px-4 py-3">Demand</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {data.mandi_comparisons.map((m, idx) => (
                      <tr key={m.mandi_name} className={idx === 0 ? 'bg-emerald-50/60 font-semibold' : 'hover:bg-slate-50'}>
                        <td className="px-5 py-2.5 text-slate-900">
                          <div className="flex items-center gap-1.5">
                            {idx === 0 && <Award className="h-4 w-4 text-emerald-600" />}
                            <span>{m.mandi_name}</span>
                          </div>
                        </td>
                        <td className="px-4 py-2.5 text-slate-600">{m.state}</td>
                        <td className="px-4 py-2.5 font-bold text-slate-900">{formatINR(m.current_price)}/kg</td>
                        <td className="px-4 py-2.5 text-slate-600">{m.distance_km} km</td>
                        <td className="px-4 py-2.5 text-rose-600">-{formatINR(m.est_transport_per_kg)}/kg</td>
                        <td className="px-4 py-2.5 font-extrabold text-emerald-700">{formatINR(m.net_realized_price)}/kg</td>
                        <td className="px-4 py-2.5">
                          <span
                            className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                              m.demand_level === 'Surge'
                                ? 'bg-rose-100 text-rose-700'
                                : m.demand_level === 'High'
                                ? 'bg-emerald-100 text-emerald-700'
                                : 'bg-slate-200 text-slate-700'
                            }`}
                          >
                            {m.demand_level}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </>
      ) : null}
    </div>
  );
}

// ==============================================================================
// SECTION: components/ScamShield.jsx
// ==============================================================================
const SCAM_PRESETS = [
  {
    label: '🚨 Middleman "Mandi Crashed" Low-ball',
    crop: 'Tomato',
    district: 'Shivamogga',
    price: '16',
    qty: '800',
    terms: 'cash_on_delivery',
    fee: false,
    offPlatform: true,
    msg: 'Bengaluru market crashed today! Sell fast on WhatsApp for ₹16/kg cash later or your crop will rot.',
  },
  {
    label: '🚨 Fake UPI QR & Registration Fee Scam',
    crop: 'Arecanut',
    district: 'Shivamogga',
    price: '520',
    qty: '300',
    terms: 'post_dated_cheque',
    fee: true,
    offPlatform: true,
    msg: 'Pay ₹1500 registration fee first and scan QR with UPI PIN to receive ₹50,000 advance.',
  },
  {
    label: '🚨 Vanishing Buyer Cheque-Bounce Bait',
    crop: 'Byadgi Chilli',
    district: 'Haveri',
    price: '360',
    qty: '500',
    terms: 'post_dated_cheque',
    fee: false,
    offPlatform: true,
    msg: 'I will pay ₹360/kg! Load truck today and take 15-day post-dated cheque.',
  },
  {
    label: '✅ Fair Verified Direct Offer',
    crop: 'Tomato',
    district: 'Shivamogga',
    price: '29.5',
    qty: '800',
    terms: 'instant_wallet',
    fee: false,
    offPlatform: false,
    msg: 'Verified buyer offering ₹29.5/kg with instant MandiDirect Prepaid Wallet settlement and farm-gate pickup.',
  },
];

function ScamShield({ user, onToast, onUserUpdated }) {
  const [radar, setRadar] = useState(null);
  const [districtFilter, setDistrictFilter] = useState('All');
  const [severityFilter, setSeverityFilter] = useState('All');

  // Interactive AI Offer / Message Scam Analyzer state
  const [crop, setCrop] = useState('Tomato');
  const [district, setDistrict] = useState(user?.district || 'Shivamogga');
  const [offeredPrice, setOfferedPrice] = useState('17');
  const [qty, setQty] = useState('600');
  const [paymentTerms, setPaymentTerms] = useState('cash_on_delivery');
  const [askedUpfrontFee, setAskedUpfrontFee] = useState(false);
  const [askedOffPlatform, setAskedOffPlatform] = useState(true);
  const [buyerMessage, setBuyerMessage] = useState(
    'Market crashed today! Sell immediately on WhatsApp at ₹17/kg, cash later after unloading.'
  );
  const [analysis, setAnalysis] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);

  // Report New Scam Modal state
  const [showReportModal, setShowReportModal] = useState(false);
  const [repTitle, setRepTitle] = useState('');
  const [repType, setRepType] = useState('Price Rigging / Distress Buying');
  const [repCrop, setRepCrop] = useState('Tomato');
  const [repDistrict, setRepDistrict] = useState(user?.district || 'Shivamogga');
  const [repSeverity, setRepSeverity] = useState('HIGH');
  const [repDesc, setRepDesc] = useState('');
  const [repFlags, setRepFlags] = useState('');
  const [submittingReport, setSubmittingReport] = useState(false);

  async function loadRadar() {
    try {
      const params = new URLSearchParams();
      if (districtFilter !== 'All') params.set('district', districtFilter);
      if (severityFilter !== 'All') params.set('severity', severityFilter);
      const res = await apiFetch(`/api/scams/radar?${params.toString()}`);
      setRadar(res);
    } catch {
      // ignore
    }
  }

  useEffect(() => {
    loadRadar();
  }, [districtFilter, severityFilter]);

  async function runAnalyzer(override) {
    setAnalyzing(true);
    try {
      const payload = override || {
        crop_name: crop,
        district,
        offered_price_per_kg: parseFloat(offeredPrice) || 1,
        quantity_kg: parseFloat(qty) || 500,
        buyer_message: buyerMessage,
        asked_upfront_fee: askedUpfrontFee,
        asked_off_platform: askedOffPlatform,
        payment_terms: paymentTerms,
      };
      const res = await apiFetch('/api/scams/analyze', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
      setAnalysis(res);
    } catch (err) {
      onToast(err.message, 'error');
    } finally {
      setAnalyzing(false);
    }
  }

  // Run initial scan on mount so the result card looks alive immediately
  useEffect(() => {
    runAnalyzer();
  }, []);

  function applyPreset(p) {
    setCrop(p.crop);
    setDistrict(p.district);
    setOfferedPrice(p.price);
    setQty(p.qty);
    setPaymentTerms(p.terms);
    setAskedUpfrontFee(p.fee);
    setAskedOffPlatform(p.offPlatform);
    setBuyerMessage(p.msg);
    runAnalyzer({
      crop_name: p.crop,
      district: p.district,
      offered_price_per_kg: parseFloat(p.price),
      quantity_kg: parseFloat(p.qty),
      buyer_message: p.msg,
      asked_upfront_fee: p.fee,
      asked_off_platform: p.offPlatform,
      payment_terms: p.terms,
    });
  }

  async function handleSubmitReport(e) {
    e.preventDefault();
    setSubmittingReport(true);
    try {
      const res = await apiFetch('/api/scams/report', {
        method: 'POST',
        body: JSON.stringify({
          title: repTitle,
          scam_type: repType,
          crop_affected: repCrop,
          district: repDistrict,
          severity: repSeverity,
          description: repDesc,
          red_flags: repFlags,
        }),
      });
      onToast(res.message, 'success');
      setShowReportModal(false);
      setRepTitle('');
      setRepDesc('');
      setRepFlags('');
      loadRadar();
      if (onUserUpdated) onUserUpdated();
    } catch (err) {
      onToast(err.message, 'error');
    } finally {
      setSubmittingReport(false);
    }
  }

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-rose-900 via-red-800 to-rose-900 p-6 text-white shadow-lg">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-bold tracking-wide text-rose-100">
              <Radar className="h-4 w-4 animate-spin" /> AI FARMER SCAM SHIELD & REAL-TIME MARKET FRAUD RADAR
            </div>
            <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">
              Detect & Stop Agricultural Market Scams Targeting Farmers
            </h2>
            <p className="mt-1 max-w-2xl text-sm text-rose-100">
              Instantly check any middleman price quote, WhatsApp message, or payment request against live Agmarknet prices & active fraud signatures.
            </p>
          </div>
          <button
            onClick={() => setShowReportModal(true)}
            className="flex shrink-0 items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-extrabold text-rose-800 shadow-md hover:bg-rose-50"
          >
            <PlusCircle className="h-4 w-4" /> Report a Local Market Scam (+15 pts)
          </button>
        </div>

        {/* Summary KPIs */}
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-xl bg-white/10 p-3">
            <div className="text-xs text-rose-100">Active Market Scams Tracked</div>
            <div className="mt-0.5 text-2xl font-extrabold">{radar?.summary?.active_market_scams ?? 6}</div>
          </div>
          <div className="rounded-xl bg-white/10 p-3">
            <div className="text-xs text-rose-100">Critical Threats (Karnataka/India)</div>
            <div className="mt-0.5 text-2xl font-extrabold text-amber-300">{radar?.summary?.critical_threats ?? 3}</div>
          </div>
          <div className="rounded-xl bg-white/10 p-3">
            <div className="text-xs text-rose-100">Live Platform Anomaly Flags</div>
            <div className="mt-0.5 text-2xl font-extrabold text-lime-300">{radar?.summary?.live_platform_flags ?? 0}</div>
          </div>
          <div className="rounded-xl bg-white/10 p-3">
            <div className="text-xs text-rose-100">Escrow & Watchdog Status</div>
            <div className="mt-0.5 flex items-center gap-1.5 text-sm font-extrabold text-emerald-300">
              <Lock className="h-4 w-4" /> ACTIVE 24/7
            </div>
          </div>
        </div>
      </div>

      {/* Interactive AI Offer & Message Scam Analyzer */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-7 space-y-4">
          <div>
            <h3 className="flex items-center gap-2 text-lg font-extrabold text-slate-900">
              <Search className="h-5 w-5 text-rose-600" /> AI Scam Checker — Test Any Trader Offer or Message
            </h3>
            <p className="text-xs text-slate-500">
              Try a 1-click real-world scam preset below or enter any outside offer a middleman gave you:
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {SCAM_PRESETS.map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => applyPreset(p)}
                className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-[11px] font-bold text-slate-700 hover:border-rose-300 hover:bg-rose-50"
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">Crop</label>
              <select
                value={crop}
                onChange={(e) => setCrop(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold"
              >
                {['Tomato', 'Arecanut', 'Onion', 'Byadgi Chilli', 'Rice (Paddy)', 'Wheat', 'Cotton', 'Sugarcane'].map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">District</label>
              <select
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold"
              >
                {['Shivamogga', 'Bengaluru', 'Mandya', 'Haveri', 'Davangere', 'Dharwad', 'Mysuru'].map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">Offered Price (₹/kg)</label>
              <input
                type="number"
                step="0.5"
                value={offeredPrice}
                onChange={(e) => setOfferedPrice(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs font-bold"
              />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">Quantity (kg)</label>
              <input
                type="number"
                value={qty}
                onChange={(e) => setQty(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">Payment Terms Offered</label>
              <select
                value={paymentTerms}
                onChange={(e) => setPaymentTerms(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold"
              >
                <option value="instant_wallet">MandiDirect Verified Prepaid Wallet</option>
                <option value="cash_on_delivery">Cash Later / After Unloading</option>
                <option value="post_dated_cheque">Post-Dated Cheque</option>
                <option value="credit_15_days">15-Day Unsecured Credit</option>
              </select>
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Paste Trader / Middleman Message or Claim (Optional)
            </label>
            <textarea
              rows={2}
              value={buyerMessage}
              onChange={(e) => setBuyerMessage(e.target.value)}
              placeholder="e.g., Pay ₹1000 registration fee or scan UPI QR to receive advance..."
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-rose-500 focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap gap-4 text-xs font-semibold text-slate-700">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={askedUpfrontFee}
                onChange={(e) => setAskedUpfrontFee(e.target.checked)}
                className="h-4 w-4 accent-rose-600"
              />
              Asked for upfront / registration / transport fee
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={askedOffPlatform}
                onChange={(e) => setAskedOffPlatform(e.target.checked)}
                className="h-4 w-4 accent-rose-600"
              />
              Asked to move deal off-platform (WhatsApp/phone)
            </label>
          </div>

          <button
            disabled={analyzing}
            onClick={() => runAnalyzer()}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-rose-600 py-3 text-sm font-bold text-white shadow hover:bg-rose-700"
          >
            <ShieldAlert className="h-4 w-4" /> {analyzing ? 'Scanning Against Agmarknet & Fraud DB...' : 'Run AI Scam Risk Analysis'}
          </button>
        </div>

        {/* Live AI Scam Analysis Result */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-5">
          {analysis ? (
            <div className="space-y-4">
              <div
                className={`rounded-xl p-4 border-2 ${
                  analysis.risk_level === 'CRITICAL'
                    ? 'border-rose-500 bg-rose-50 text-rose-900'
                    : analysis.risk_level === 'WARNING'
                    ? 'border-amber-400 bg-amber-50 text-amber-900'
                    : 'border-emerald-500 bg-emerald-50 text-emerald-900'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold uppercase tracking-wider">AI Scam Risk Score</span>
                  <span className="text-3xl font-black">{analysis.risk_score}/100</span>
                </div>
                <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-black/10">
                  <div
                    className={`h-full transition-all ${
                      analysis.risk_level === 'CRITICAL'
                        ? 'bg-rose-600'
                        : analysis.risk_level === 'WARNING'
                        ? 'bg-amber-500'
                        : 'bg-emerald-600'
                    }`}
                    style={{ width: `${analysis.risk_score}%` }}
                  />
                </div>
                <div className="mt-2.5 text-sm font-extrabold">{analysis.verdict}</div>
              </div>

              {/* Fair Price Comparison */}
              <div className="grid grid-cols-3 gap-2 rounded-xl bg-slate-50 p-3 text-center text-xs">
                <div>
                  <div className="text-[10px] font-semibold text-slate-500">Offered</div>
                  <div className="font-extrabold text-slate-900">{formatINR(analysis.offered_price_per_kg)}/kg</div>
                </div>
                <div>
                  <div className="text-[10px] font-semibold text-slate-500">Live APMC</div>
                  <div className="font-extrabold text-blue-700">{formatINR(analysis.mandi_benchmark_per_kg)}/kg</div>
                </div>
                <div>
                  <div className="text-[10px] font-semibold text-slate-500">Fair Direct</div>
                  <div className="font-extrabold text-emerald-700">{formatINR(analysis.fair_direct_price_per_kg)}/kg</div>
                </div>
              </div>

              {analysis.potential_loss_vs_direct_inr > 0 && (
                <div className="rounded-xl bg-rose-600 px-3.5 py-2.5 text-xs font-bold text-white">
                  💸 Accepting this offer could cost you ~{formatINR(analysis.potential_loss_vs_direct_inr)} compared to direct bidding!
                </div>
              )}

              {/* Red Flags */}
              {analysis.red_flags.length > 0 && (
                <div className="space-y-1.5">
                  <div className="text-xs font-extrabold uppercase text-rose-700">🚩 Detected Scam Red Flags</div>
                  {analysis.red_flags.map((rf, i) => (
                    <div key={i} className="flex items-start gap-2 rounded-lg bg-rose-50 px-3 py-2 text-xs text-rose-900">
                      <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-600" />
                      <span>{rf}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Safe Signals */}
              {analysis.safe_signals.length > 0 && (
                <div className="space-y-1.5">
                  <div className="text-xs font-extrabold uppercase text-emerald-700">✓ Verified Safe Signals</div>
                  {analysis.safe_signals.map((sf, i) => (
                    <div key={i} className="flex items-start gap-2 rounded-lg bg-emerald-50 px-3 py-2 text-xs text-emerald-900">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                      <span>{sf}</span>
                    </div>
                  ))}
                </div>
              )}

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs font-medium text-slate-700">
                <strong>AI Protection Advice:</strong> {analysis.actionable_advice}
              </div>
            </div>
          ) : (
            <div className="py-12 text-center text-xs text-slate-400">Run analysis to see scam risk score.</div>
          )}
        </div>
      </div>

      {/* Live Platform Automated Watchdog */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="flex items-center gap-2 text-base font-extrabold text-slate-900">
            <ShieldCheck className="h-5 w-5 text-emerald-600" /> Real-Time MandiDirect Platform Fraud Watchdog
          </h3>
          <span className="rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-bold text-emerald-800">
            Auto-scanning all live bids, buyer wallets & chats
          </span>
        </div>
        {radar?.live_anomalies?.length > 0 ? (
          <div className="grid gap-3 md:grid-cols-2">
            {radar.live_anomalies.map((a, idx) => (
              <div key={idx} className="rounded-xl border border-amber-300 bg-amber-50 p-3.5 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-extrabold text-amber-900">{a.alert_type} • {a.entity}</span>
                  <span className="rounded bg-rose-600 px-2 py-0.5 text-[10px] font-bold text-white">{a.severity}</span>
                </div>
                <p className="mt-1 text-slate-800">{a.summary}</p>
                <p className="mt-1 font-semibold text-emerald-800">🛡️ {a.protection}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-xs text-emerald-900">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
            <div>
              <strong>Zero Active Platform Fraud Detected!</strong> All open live bids on MandiDirect are currently fair relative to Agmarknet APMC benchmarks and backed by verified Buyer Prepaid Wallets.
            </div>
          </div>
        )}
      </div>

      {/* Active Real-World Farmer Market Scams Radar */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="flex items-center gap-2 text-lg font-extrabold text-slate-900">
              <Flag className="h-5 w-5 text-rose-600" /> Active Market Scams Running Against Farmers (Radar)
            </h3>
            <p className="text-xs text-slate-500">
              Verified agricultural market fraud alerts across Karnataka & India — know the red flags and stay protected.
            </p>
          </div>
          <div className="flex gap-2">
            <select
              value={districtFilter}
              onChange={(e) => setDistrictFilter(e.target.value)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold"
            >
              {['All', 'Shivamogga', 'Davangere', 'Haveri', 'Hubballi', 'Mandya', 'Mysuru', 'Bengaluru'].map((d) => (
                <option key={d} value={d}>{d === 'All' ? 'All Districts' : d}</option>
              ))}
            </select>
            <select
              value={severityFilter}
              onChange={(e) => setSeverityFilter(e.target.value)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold"
            >
              <option value="All">All Severities</option>
              <option value="CRITICAL">CRITICAL</option>
              <option value="HIGH">HIGH</option>
              <option value="MEDIUM">MEDIUM</option>
            </select>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {(radar?.scam_reports || []).map((scam) => (
            <div key={scam.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:shadow-md transition">
              <div className="flex items-start justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase ${
                      scam.severity === 'CRITICAL'
                        ? 'bg-rose-600 text-white'
                        : scam.severity === 'HIGH'
                        ? 'bg-amber-500 text-white'
                        : 'bg-slate-200 text-slate-800'
                    }`}
                  >
                    {scam.severity}
                  </span>
                  <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-700">
                    {scam.scam_type}
                  </span>
                  <span className="text-[11px] font-semibold text-slate-500">📍 {scam.district}, {scam.state}</span>
                </div>
                <span className="shrink-0 text-[11px] font-extrabold text-rose-700">
                  Up to {scam.estimated_loss_pct}% Loss
                </span>
              </div>

              <h4 className="mt-2.5 text-base font-extrabold text-slate-900">{scam.title}</h4>
              <div className="mt-1 text-[11px] font-semibold text-slate-500">
                Targeted Crops: <span className="text-slate-800">{scam.crop_affected}</span> • Reported by {scam.reporter_name}
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-700">{scam.description}</p>

              <div className="mt-3 space-y-2 text-xs">
                <div className="rounded-lg bg-rose-50 p-2.5 text-rose-900">
                  <strong className="font-bold">🚩 Red Flags:</strong> {scam.red_flags}
                </div>
                <div className="rounded-lg bg-emerald-50 p-2.5 text-emerald-900">
                  <strong className="font-bold">🛡️ How MandiDirect Protects You:</strong> {scam.how_to_stay_safe}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Report New Scam Modal */}
      {showReportModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div>
                <h3 className="text-lg font-extrabold text-slate-900">Report a Market Scam & Alert Farmers</h3>
                <p className="text-xs text-emerald-700 font-semibold">Earn +15 Community Protection Loyalty Points</p>
              </div>
              <button onClick={() => setShowReportModal(false)}><XCircle className="h-5 w-5 text-slate-400" /></button>
            </div>
            <form onSubmit={handleSubmitReport} className="mt-4 space-y-3 text-xs">
              <div>
                <label className="mb-1 block font-bold text-slate-700">Scam Headline *</label>
                <input
                  required
                  value={repTitle}
                  onChange={(e) => setRepTitle(e.target.value)}
                  placeholder="e.g., Fake weighing scale agent near Shivamogga yard"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block font-bold text-slate-700">Scam Category</label>
                  <select
                    value={repType}
                    onChange={(e) => setRepType(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2"
                  >
                    <option>Price Rigging / Distress Buying</option>
                    <option>Digital Payment / UPI Phishing</option>
                    <option>Weighing & Illegal Deduction Fraud</option>
                    <option>Payment Default / Credit Fraud</option>
                    <option>Fake Agri-Input Scam</option>
                    <option>Advance Fee / Impersonation Fraud</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block font-bold text-slate-700">Severity</label>
                  <select
                    value={repSeverity}
                    onChange={(e) => setRepSeverity(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2"
                  >
                    <option value="CRITICAL">CRITICAL</option>
                    <option value="HIGH">HIGH</option>
                    <option value="MEDIUM">MEDIUM</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block font-bold text-slate-700">District</label>
                  <input
                    value={repDistrict}
                    onChange={(e) => setRepDistrict(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-bold text-slate-700">Crop Affected</label>
                  <input
                    value={repCrop}
                    onChange={(e) => setRepCrop(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1 block font-bold text-slate-700">What happened? *</label>
                <textarea
                  required
                  rows={3}
                  value={repDesc}
                  onChange={(e) => setRepDesc(e.target.value)}
                  placeholder="Describe how the scammer operated so other farmers can avoid it..."
                  className="w-full rounded-lg border border-slate-300 px-3 py-2"
                />
              </div>
              <div>
                <label className="mb-1 block font-bold text-slate-700">Red Flags (Optional)</label>
                <input
                  value={repFlags}
                  onChange={(e) => setRepFlags(e.target.value)}
                  placeholder="e.g., Asked for advance cash, refused bill"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2"
                />
              </div>
              <button
                type="submit"
                disabled={submittingReport}
                className="w-full rounded-xl bg-rose-600 py-3 text-sm font-bold text-white hover:bg-rose-700"
              >
                Publish Alert to Farmer Scam Radar
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

// ==============================================================================
// SECTION: components/EquipmentRewards.jsx
// ==============================================================================
function EquipmentRewards({ user, onToast, onUserUpdated }) {
  const [rewards, setRewards] = useState(null);
  const [equipment, setEquipment] = useState([]);
  const [orders, setOrders] = useState([]);
  const [category, setCategory] = useState('all');
  const [sponsoredOnly, setSponsoredOnly] = useState(false);
  const [compareIds, setCompareIds] = useState([]);
  const [showCompare, setShowCompare] = useState(false);
  const [checkoutItem, setCheckoutItem] = useState(null);
  const [qty, setQty] = useState(1);
  const [pointsToUse, setPointsToUse] = useState(0);
  const [placing, setPlacing] = useState(false);

  async function loadAll() {
    if (user?.role !== 'farmer' && user?.role !== 'admin') return;
    try {
      const [rew, eq, ord] = await Promise.all([
        apiFetch('/api/rewards'),
        apiFetch(`/api/equipment?category=${category}&sponsored_only=${sponsoredOnly}&crop_filter=${encodeURIComponent(user?.crops_grown || '')}`),
        apiFetch('/api/equipment/orders'),
      ]);
      setRewards(rew);
      setEquipment(eq.equipment || []);
      setOrders(ord.orders || []);
    } catch {
      // ignore if unauthenticated
    }
  }

  useEffect(() => {
    loadAll();
  }, [category, sponsoredOnly, user?.id]);

  if (user?.role !== 'farmer' && user?.role !== 'admin') {
    return (
      <div className="rounded-2xl border border-rose-200 bg-rose-50 p-8 text-center">
        <Award className="mx-auto h-10 w-10 text-rose-700" />
        <h3 className="mt-2 text-lg font-extrabold text-rose-900">Private Farmer Section — Access Denied</h3>
        <p className="mt-1 text-sm text-rose-800">
          Buyers cannot enter the Farmer Loyalty Rewards &amp; Subsidized Equipment section. Only Farmers and Admins have access.
        </p>
      </div>
    );
  }

  function openCheckout(item) {
    setCheckoutItem(item);
    setQty(1);
    const maxUsable = Math.min(item.max_points_redeemable, rewards?.reward_points || 0);
    setPointsToUse(user?.role === 'farmer' ? maxUsable : 0);
  }

  async function handleOrder() {
    if (!checkoutItem) return;
    setPlacing(true);
    try {
      const res = await apiFetch('/api/equipment/order', {
        method: 'POST',
        body: JSON.stringify({
          equipment_id: checkoutItem.id,
          quantity: qty,
          points_to_redeem: pointsToUse,
        }),
      });
      onToast(
        `Order ${res.order.tracking_code} confirmed! Saved ${formatINR(res.order.farmer_discount + res.order.points_discount)}!`,
        'success'
      );
      setCheckoutItem(null);
      loadAll();
      onUserUpdated();
    } catch (err) {
      onToast(err.message, 'error');
    } finally {
      setPlacing(false);
    }
  }

  function toggleCompare(id) {
    setCompareIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : prev.length < 3 ? [...prev, id] : prev
    );
  }

  const compareItems = equipment.filter((e) => compareIds.includes(e.id));

  return (
    <div className="space-y-6">
      {/* Farmer Loyalty Points Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 p-6 text-white shadow-lg">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-black/20 px-3 py-1 text-xs font-bold">
              <Award className="h-4 w-4" /> FARMER LOYALTY REWARD CREDITS (NOT LOANS OR CASH CREDIT)
            </div>
            <h2 className="mt-2 text-2xl font-extrabold">Agricultural Equipment & Sponsored Deals Marketplace</h2>
            <p className="mt-1 text-sm text-amber-50">
              Earn reward points on free signup, crop listings, AI quality verification & direct sales — redeem 1 pt = ₹1 extra discount!
            </p>
          </div>
          <div className="shrink-0 rounded-2xl bg-white/15 px-6 py-4 text-center backdrop-blur-sm border border-white/25">
            <div className="text-xs font-bold uppercase text-amber-100">Your Loyalty Balance</div>
            <div className="mt-0.5 text-3xl font-extrabold">{rewards?.reward_points ?? user?.reward_points ?? 0} pts</div>
            <div className="text-xs text-amber-100">Worth {formatINR(rewards?.reward_points ?? 0)} off agri-inputs</div>
          </div>
        </div>

        {/* Earn Rules Pills */}
        {rewards?.earn_rules && (
          <div className="mt-4 flex flex-wrap gap-2">
            {rewards.earn_rules.map((r) => (
              <div key={r.action} className="rounded-lg bg-black/15 px-3 py-1.5 text-xs font-medium">
                <strong className="text-yellow-200">+{r.points} pts</strong> • {r.description}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Filters & Compare Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex flex-wrap gap-2">
          {['all', 'equipment', 'seeds', 'fertilizers', 'tools'].map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-bold capitalize transition ${
                category === cat ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {cat === 'all' ? 'All Products' : cat}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-700">
            <input
              type="checkbox"
              checked={sponsoredOnly}
              onChange={(e) => setSponsoredOnly(e.target.checked)}
              className="h-4 w-4 rounded text-emerald-600"
            />
            Company-Sponsored Deals Only
          </label>
          {compareIds.length >= 2 && (
            <button
              onClick={() => setShowCompare(true)}
              className="flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-indigo-700"
            >
              <Scale className="h-3.5 w-3.5" /> Compare ({compareIds.length})
            </button>
          )}
        </div>
      </div>

      {/* Equipment Catalog Grid */}
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {equipment.map((item) => (
          <div key={item.id} className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:shadow-md transition">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-bold uppercase text-slate-600">
                  {item.brand} • {item.category}
                </span>
                <span className="flex items-center gap-1 text-xs font-bold text-amber-600">
                  <Star className="h-3.5 w-3.5 fill-amber-500" /> {item.rating}
                </span>
              </div>

              {item.is_company_sponsored && (
                <div className="mt-2 inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800">
                  <Tag className="h-3 w-3" /> {item.sponsor_badge}
                </div>
              )}
              {item.is_ai_recommended && (
                <div className="mt-1.5 ml-1 inline-flex items-center gap-1 rounded-full bg-indigo-100 px-2.5 py-0.5 text-[11px] font-bold text-indigo-800">
                  <Sparkles className="h-3 w-3" /> AI Recommended for your crops
                </div>
              )}

              <h3 className="mt-2.5 text-base font-extrabold text-slate-900">{item.name}</h3>
              <p className="mt-1 text-xs text-slate-600">{item.description}</p>
              <div className="mt-2 rounded-lg bg-slate-50 p-2 text-[11px] text-slate-600">{item.specs}</div>
            </div>

            <div className="mt-4 border-t border-slate-100 pt-3">
              <div className="flex items-baseline justify-between">
                <div>
                  <span className="text-xl font-extrabold text-emerald-700">{formatINR(item.farmer_exclusive_price)}</span>
                  <span className="ml-2 text-xs text-slate-400 line-through">{formatINR(item.mrp)}</span>
                </div>
                <span className="rounded bg-emerald-100 px-1.5 py-0.5 text-[11px] font-bold text-emerald-800">
                  {item.discount_pct}% OFF
                </span>
              </div>
              <div className="mt-1 text-[11px] font-semibold text-amber-700">
                ⭐ Redeem up to {item.max_points_redeemable} Reward Points for extra {formatINR(item.max_points_redeemable)} off!
              </div>
              <div className="mt-3 flex gap-2">
                <button
                  onClick={() => openCheckout(item)}
                  className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-emerald-600 py-2.5 text-xs font-bold text-white hover:bg-emerald-700"
                >
                  <ShoppingCart className="h-4 w-4" /> Buy with Points
                </button>
                <button
                  onClick={() => toggleCompare(item.id)}
                  className={`rounded-xl border px-3 py-2 text-xs font-bold transition ${
                    compareIds.includes(item.id)
                      ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                      : 'border-slate-300 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {compareIds.includes(item.id) ? '✓ Added' : 'Compare'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Grid: Order Tracking + Reward Points History */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Orders */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="flex items-center gap-2 text-base font-bold text-slate-900">
            <Package className="h-4 w-4 text-emerald-600" /> Order Tracking & Purchase History
          </h3>
          {orders.length === 0 ? (
            <p className="mt-4 text-xs text-slate-500">No equipment orders yet. Redeem your reward points on any sponsored offer above!</p>
          ) : (
            <div className="mt-3 space-y-2.5">
              {orders.map((o) => (
                <div key={o.id} className="rounded-xl border border-slate-200 p-3 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900">{o.equipment_name} (x{o.quantity})</span>
                    <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold uppercase text-emerald-800">
                      {o.status}
                    </span>
                  </div>
                  <div className="mt-1 flex flex-wrap justify-between text-slate-600">
                    <span>Tracking: <strong className="font-mono">{o.tracking_code}</strong></span>
                    <span>
                      Paid: <strong className="text-emerald-700">{formatINR(o.final_amount)}</strong>
                      {o.points_redeemed > 0 && ` (${o.points_redeemed} pts redeemed)`}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Reward Ledger */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="flex items-center gap-2 text-base font-bold text-slate-900">
            <Award className="h-4 w-4 text-amber-600" /> Loyalty Points Statement
          </h3>
          <div className="mt-3 max-h-64 space-y-2 overflow-y-auto pr-1">
            {(rewards?.ledger || []).map((r) => (
              <div key={r.id} className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2 text-xs">
                <div>
                  <div className="font-semibold text-slate-800">{r.description}</div>
                  <div className="text-[10px] uppercase text-slate-400">{r.action_type}</div>
                </div>
                <span className={`font-extrabold ${r.points >= 0 ? 'text-emerald-700' : 'text-rose-600'}`}>
                  {r.points >= 0 ? `+${r.points}` : r.points} pts
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Checkout & Points Redemption Modal */}
      {checkoutItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="text-lg font-extrabold text-slate-900">Redeem Points & Order</h3>
              <button onClick={() => setCheckoutItem(null)}><X className="h-5 w-5 text-slate-400" /></button>
            </div>
            <div className="mt-4 space-y-4 text-xs">
              <div>
                <div className="font-bold text-sm text-slate-900">{checkoutItem.name}</div>
                <div className="text-emerald-700 font-semibold">{checkoutItem.sponsor_badge}</div>
              </div>

              <div className="flex items-center justify-between">
                <label className="font-bold text-slate-700">Quantity</label>
                <input
                  type="number"
                  min="1"
                  max="10"
                  value={qty}
                  onChange={(e) => setQty(Math.max(1, parseInt(e.target.value, 10) || 1))}
                  className="w-20 rounded-lg border border-slate-300 px-2.5 py-1.5 text-center font-bold"
                />
              </div>

              {user?.role === 'farmer' && (
                <div className="rounded-xl border border-amber-200 bg-amber-50 p-3">
                  <div className="flex justify-between font-bold text-amber-900">
                    <span>Redeem Loyalty Points (1 pt = ₹1)</span>
                    <span>{pointsToUse} pts</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max={Math.min(checkoutItem.max_points_redeemable * qty, rewards?.reward_points || 0)}
                    value={pointsToUse}
                    onChange={(e) => setPointsToUse(parseInt(e.target.value, 10))}
                    className="mt-2 w-full accent-amber-600"
                  />
                  <div className="flex justify-between text-[10px] text-amber-800">
                    <span>0 pts</span>
                    <span>Max usable: {Math.min(checkoutItem.max_points_redeemable * qty, rewards?.reward_points || 0)} pts</span>
                  </div>
                </div>
              )}

              <div className="space-y-1.5 rounded-xl bg-slate-50 p-3.5">
                <div className="flex justify-between">
                  <span className="text-slate-500">MRP Total</span>
                  <span>{formatINR(checkoutItem.mrp * qty)}</span>
                </div>
                <div className="flex justify-between text-emerald-700">
                  <span>Registered Farmer + Sponsor Discount</span>
                  <span>-{formatINR((checkoutItem.mrp - checkoutItem.farmer_exclusive_price) * qty)}</span>
                </div>
                <div className="flex justify-between text-amber-700">
                  <span>Loyalty Points Redeemed ({pointsToUse} pts)</span>
                  <span>-{formatINR(pointsToUse)}</span>
                </div>
                <div className="flex justify-between border-t border-slate-200 pt-2 text-sm font-extrabold text-slate-900">
                  <span>Final Payable</span>
                  <span className="text-emerald-700">
                    {formatINR(Math.max(0, checkoutItem.farmer_exclusive_price * qty - pointsToUse))}
                  </span>
                </div>
              </div>

              <button
                disabled={placing}
                onClick={handleOrder}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3 text-sm font-bold text-white hover:bg-emerald-700"
              >
                <CheckCircle2 className="h-4 w-4" /> Confirm Order
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Side-by-Side Comparison Modal */}
      {showCompare && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-3xl overflow-x-auto rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-extrabold text-slate-900">Side-by-Side Equipment Comparison</h3>
              <button onClick={() => setShowCompare(false)}><X className="h-5 w-5 text-slate-400" /></button>
            </div>
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="py-2 pr-4 text-slate-500">Feature</th>
                  {compareItems.map((c) => (
                    <th key={c.id} className="px-3 py-2 font-bold text-slate-900">{c.name}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <td className="py-2.5 font-semibold text-slate-500">Brand</td>
                  {compareItems.map((c) => <td key={c.id} className="px-3 py-2.5">{c.brand}</td>)}
                </tr>
                <tr>
                  <td className="py-2.5 font-semibold text-slate-500">Farmer Price</td>
                  {compareItems.map((c) => (
                    <td key={c.id} className="px-3 py-2.5 font-extrabold text-emerald-700">{formatINR(c.farmer_exclusive_price)}</td>
                  ))}
                </tr>
                <tr>
                  <td className="py-2.5 font-semibold text-slate-500">Max Points</td>
                  {compareItems.map((c) => <td key={c.id} className="px-3 py-2.5">{c.max_points_redeemable} pts</td>)}
                </tr>
                <tr>
                  <td className="py-2.5 font-semibold text-slate-500">Best For Crops</td>
                  {compareItems.map((c) => <td key={c.id} className="px-3 py-2.5">{c.recommended_for_crops}</td>)}
                </tr>
                <tr>
                  <td className="py-2.5 font-semibold text-slate-500">Specs</td>
                  {compareItems.map((c) => <td key={c.id} className="px-3 py-2.5">{c.specs}</td>)}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

// ==============================================================================
// SECTION: components/BuyerWorkspace.jsx
// ==============================================================================
function BuyerWorkspace({
  user,
  onToast,
  onOpenAuth,
  onGoToWallet,
  onRefreshListings,
  onUserUpdated,
  onOpenTrace,
}) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [cropFilter, setCropFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('open'); // all | open | approved | closed

  // Assessment Modal state
  const [assessLot, setAssessLot] = useState(null);
  const [freshnessOk, setFreshnessOk] = useState(true);
  const [gradeVerified, setGradeVerified] = useState(true);
  const [weightConfirmed, setWeightConfirmed] = useState(true);
  const [pickupReady, setPickupReady] = useState(true);
  const [rating, setRating] = useState(5);
  const [notes, setNotes] = useState('Inspected crop freshness, AI grade, and farm-gate pickup readiness.');
  const [saving, setSaving] = useState(false);

  // Direct Accept & Buy Modal state
  const [buyLot, setBuyLot] = useState(null);
  const [buyPrice, setBuyPrice] = useState('');
  const [deliveryTerms, setDeliveryTerms] = useState('Buyer verified & accepted — Direct Farm-gate pickup');
  const [receipt, setReceipt] = useState(null);

  async function loadBuyerSpace() {
    if (user?.role !== 'buyer' && user?.role !== 'admin') {
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const res = await apiFetch('/api/buyer/marketplace');
      setData(res);
    } catch (err) {
      onToast(err.message, 'error');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadBuyerSpace();
  }, [user?.id]);

  // Strict UI Access Gate: ONLY Buyers and Admin can enter Buyer Section (Farmers blocked!)
  if (user?.role !== 'buyer' && user?.role !== 'admin') {
    return (
      <div className="mx-auto max-w-xl rounded-3xl border-2 border-rose-200 bg-white p-10 text-center shadow-md">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-rose-100 text-rose-700">
          <Lock className="h-8 w-8" />
        </div>
        <h2 className="mt-4 text-2xl font-extrabold text-slate-900">Private Buyer Section — Access Restricted</h2>
        <p className="mt-2 text-sm text-slate-600">
          Farmer accounts cannot enter the Buyer Procurement &amp; Assessment section. Only verified <strong>Buyers</strong> and <strong>Admins</strong> can access this space.
        </p>
        <button
          onClick={onOpenAuth}
          className="mt-6 rounded-xl bg-[#146c2e] px-6 py-3 text-sm font-bold text-white shadow hover:bg-[#198238]"
        >
          Switch to Buyer or Admin Account
        </button>
      </div>
    );
  }

  function openAssessModal(lot) {
    setAssessLot(lot);
    const prev = lot.my_assessment;
    setFreshnessOk(prev ? prev.freshness_ok : true);
    setGradeVerified(prev ? prev.grade_verified : true);
    setWeightConfirmed(prev ? prev.weight_confirmed : true);
    setPickupReady(prev ? prev.pickup_ready : true);
    setRating(prev ? prev.buyer_rating : 5);
    setNotes(prev ? prev.notes : `Verified ${lot.crop_name} (${lot.quality_grade}) quality & moisture specs.`);
  }

  async function submitAssessment(decision) {
    if (!assessLot) return;
    setSaving(true);
    try {
      const res = await apiFetch(`/api/buyer/listings/${assessLot.id}/assess`, {
        method: 'POST',
        body: JSON.stringify({
          freshness_ok: freshnessOk,
          grade_verified: gradeVerified,
          weight_confirmed: weightConfirmed,
          pickup_ready: pickupReady,
          buyer_rating: rating,
          assessment_status: decision,
          notes,
        }),
      });
      onToast(res.message, decision === 'approved' ? 'success' : 'warning');
      setAssessLot(null);
      loadBuyerSpace();
    } catch (err) {
      onToast(err.message, 'error');
    } finally {
      setSaving(false);
    }
  }

  function openBuyModal(lot) {
    setBuyLot(lot);
    const defaultPrice = Math.max(lot.expected_price_per_kg || 0, lot.current_highest_bid || 0, lot.min_price_per_kg || 0);
    setBuyPrice(String(defaultPrice));
    setDeliveryTerms('Buyer assessed & accepted — Farm-gate pickup within 24 hrs');
  }

  async function confirmDirectBuy(e) {
    e.preventDefault();
    if (!buyLot) return;
    setSaving(true);
    try {
      const res = await apiFetch(`/api/buyer/listings/${buyLot.id}/buy-now`, {
        method: 'POST',
        body: JSON.stringify({
          agreed_price_per_kg: parseFloat(buyPrice),
          delivery_terms: deliveryTerms,
        }),
      });
      onToast(res.message, 'success');
      setReceipt(res.transaction);
      setBuyLot(null);
      loadBuyerSpace();
      if (onRefreshListings) onRefreshListings();
      if (onUserUpdated) onUserUpdated();
    } catch (err) {
      onToast(err.message, 'error');
    } finally {
      setSaving(false);
    }
  }

  const listings = data?.listings || [];
  const filtered = listings.filter((l) => {
    if (cropFilter !== 'All' && l.crop_name !== cropFilter) return false;
    if (statusFilter === 'open' && l.status !== 'open') return false;
    if (statusFilter === 'approved' && !(l.status === 'open' && l.my_assessment?.assessment_status === 'approved')) return false;
    if (statusFilter === 'closed' && l.status !== 'closed') return false;
    return true;
  });

  const crops = ['All', ...Array.from(new Set(listings.map((l) => l.crop_name)))];
  const stats = data?.stats || {};

  return (
    <div className="space-y-6">
      {/* Exclusive Buyer Header Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-slate-900 via-blue-950 to-indigo-950 p-6 text-white shadow-xl">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-blue-500/25 border border-blue-400/40 px-3 py-1 text-xs font-extrabold tracking-wide text-blue-200">
              <Lock className="h-3.5 w-3.5" /> BUYER-ONLY PRIVATE PORTAL • ASSESS, ACCEPT &amp; BUY
            </div>
            <h1 className="mt-2 text-2xl font-extrabold sm:text-3xl">
              {user.business_name || user.name} — Buyer Procurement Desk
            </h1>
            <p className="mt-1 max-w-2xl text-sm text-blue-100">
              Only verified buyers can access this workspace to run quality assessments on farmer produce, approve lots, and directly accept &amp; buy via Prepaid Wallet.
            </p>
          </div>

          <div className="flex items-center gap-3 rounded-2xl bg-white/10 p-4 border border-white/15 backdrop-blur-sm">
            <div>
              <div className="text-[11px] font-bold uppercase text-blue-200">Buyer Prepaid Wallet</div>
              <div className="text-2xl font-black text-emerald-300">{formatINR(data?.wallet_balance ?? 0)}</div>
            </div>
            <button
              onClick={onGoToWallet}
              className="rounded-xl bg-blue-500 px-3.5 py-2 text-xs font-extrabold text-white hover:bg-blue-400"
            >
              + Add Funds
            </button>
          </div>
        </div>

        {/* Buyer KPIs */}
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-xl bg-white/10 p-3">
            <div className="text-xs text-blue-200">Open Farmer Lots</div>
            <div className="mt-0.5 text-2xl font-extrabold">{stats.open_lots ?? 0}</div>
          </div>
          <div className="rounded-xl bg-white/10 p-3">
            <div className="text-xs text-blue-200">Lots You Assessed</div>
            <div className="mt-0.5 text-2xl font-extrabold text-amber-300">{stats.assessed_by_me ?? 0}</div>
          </div>
          <div className="rounded-xl bg-white/10 p-3">
            <div className="text-xs text-blue-200">Approved Ready to Buy</div>
            <div className="mt-0.5 text-2xl font-extrabold text-lime-300">{stats.approved_by_me ?? 0}</div>
          </div>
          <div className="rounded-xl bg-white/10 p-3">
            <div className="text-xs text-blue-200">Your Completed Buys</div>
            <div className="mt-0.5 text-2xl font-extrabold">{stats.my_completed_purchases ?? 0}</div>
          </div>
        </div>
      </div>

      {/* Buyer Workflow Guide Strip */}
      <div className="grid gap-3 rounded-2xl border border-blue-200 bg-blue-50/70 p-4 sm:grid-cols-3 text-xs">
        <div className="flex items-center gap-2.5">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-600 font-black text-white">1</span>
          <div>
            <div className="font-extrabold text-blue-950">Inspect &amp; Assess Product</div>
            <div className="text-blue-800">Verify AI grade, freshness, quantity &amp; pickup.</div>
          </div>
        </div>
        <div className="flex items-center gap-2.5">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-600 font-black text-white">2</span>
          <div>
            <div className="font-extrabold text-blue-950">Approve or Reject Lot</div>
            <div className="text-blue-800">Only approved lots unlock direct purchase.</div>
          </div>
        </div>
        <div className="flex items-center gap-2.5">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-600 font-black text-white">3</span>
          <div>
            <div className="font-extrabold text-emerald-950">Accept Product &amp; Buy Now</div>
            <div className="text-emerald-800">Instant Prepaid Wallet settlement &amp; receipt.</div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <span className="flex items-center gap-1.5 text-xs font-bold uppercase text-slate-500">
          <Filter className="h-4 w-4" /> Filter Lots:
        </span>
        <select
          value={cropFilter}
          onChange={(e) => setCropFilter(e.target.value)}
          className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold"
        >
          {crops.map((c) => (
            <option key={c} value={c}>{c === 'All' ? 'All Crops' : c}</option>
          ))}
        </select>
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'open', label: 'Available to Assess & Buy' },
            { id: 'approved', label: '✓ Approved by Me' },
            { id: 'closed', label: 'Sold / Closed' },
            { id: 'all', label: 'All Lots' },
          ].map((f) => (
            <button
              key={f.id}
              onClick={() => setStatusFilter(f.id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                statusFilter === f.id ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Buyer Assessment & Direct Purchase Cards */}
      {loading ? (
        <div className="rounded-2xl bg-white p-10 text-center text-sm text-slate-500">Loading Buyer Procurement Desk...</div>
      ) : (
        <div className="grid gap-5 lg:grid-cols-2">
          {filtered.map((lot) => {
            const assess = lot.my_assessment;
            const isApproved = assess?.assessment_status === 'approved';
            const isRejected = assess?.assessment_status === 'rejected';
            const buyNowUnit = Math.max(lot.expected_price_per_kg || 0, lot.current_highest_bid || 0, lot.min_price_per_kg || 0);
            const estTotal = buyNowUnit * lot.quantity_kg;

            return (
              <div key={lot.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:shadow-md transition space-y-4">
                {/* Top Info */}
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded bg-slate-900 px-2 py-0.5 text-[10px] font-bold text-white">LOT #{lot.id}</span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                          lot.status === 'open' ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-700'
                        }`}
                      >
                        {lot.status}
                      </span>
                      <span className="rounded-full bg-blue-100 px-2.5 py-0.5 text-[10px] font-bold text-blue-800">
                        AI {lot.quality_grade} ({lot.ai_quality_score}%)
                      </span>
                      {isApproved && (
                        <span className="rounded-full bg-emerald-600 px-2.5 py-0.5 text-[10px] font-extrabold text-white">
                          ✓ ASSESSED &amp; APPROVED ({assess.buyer_rating}★)
                        </span>
                      )}
                      {isRejected && (
                        <span className="rounded-full bg-rose-100 px-2.5 py-0.5 text-[10px] font-extrabold text-rose-700">
                          ✕ REJECTED BY YOU
                        </span>
                      )}
                    </div>
                    <h3 className="mt-2 text-lg font-extrabold text-slate-900">
                      {lot.crop_name} <span className="text-xs font-medium text-slate-500">• {lot.variety}</span>
                    </h3>
                    <div className="mt-1 flex flex-wrap gap-3 text-xs text-slate-600">
                      <span>🧑‍🌾 {lot.farmer_name}</span>
                      <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5 text-blue-600" /> {lot.location}</span>
                      <span>📦 <strong>{lot.quantity_kg} kg</strong></span>
                    </div>
                  </div>
                  {lot.image_url && (
                    <img
                      src={`${API_BASE}${lot.image_url}`}
                      alt={lot.crop_name}
                      className="h-16 w-16 rounded-xl object-cover border border-slate-200"
                    />
                  )}
                </div>

                {/* Pricing Metrics */}
                <div className="grid grid-cols-3 gap-2 rounded-xl bg-slate-50 p-3 text-center text-xs">
                  <div>
                    <div className="text-[10px] font-semibold text-slate-500">Farmer Min</div>
                    <div className="font-bold text-slate-800">{formatINR(lot.min_price_per_kg)}/kg</div>
                  </div>
                  <div>
                    <div className="text-[10px] font-semibold text-slate-500">APMC Benchmark</div>
                    <div className="font-bold text-blue-700">{formatINR(lot.mandi_benchmark_price)}/kg</div>
                  </div>
                  <div>
                    <div className="text-[10px] font-semibold text-emerald-700">Direct Buy Price</div>
                    <div className="font-extrabold text-emerald-700">{formatINR(buyNowUnit)}/kg</div>
                  </div>
                </div>

                <div className="rounded-lg bg-slate-50 px-3 py-2 text-[11px] text-slate-600">
                  🤖 <strong>AI Inspection Note:</strong> {lot.ai_quality_notes}
                </div>

                {/* Buyer-Exclusive Action Buttons */}
                {lot.status === 'open' ? (
                  <div className="grid gap-2.5 sm:grid-cols-2 pt-1">
                    <button
                      onClick={() => openAssessModal(lot)}
                      className={`flex items-center justify-center gap-1.5 rounded-xl border-2 py-2.5 text-xs font-extrabold transition ${
                        isApproved
                          ? 'border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                          : 'border-blue-600 bg-blue-50 text-blue-800 hover:bg-blue-100'
                      }`}
                    >
                      <ClipboardCheck className="h-4 w-4" />
                      {assess ? 'Edit Quality Assessment' : 'Step 1: Assess Product'}
                    </button>

                    <button
                      disabled={!isApproved}
                      onClick={() => openBuyModal(lot)}
                      title={!isApproved ? 'Complete & approve quality assessment first' : 'Accept & buy directly'}
                      className={`flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-extrabold transition ${
                        isApproved
                          ? 'bg-emerald-600 text-white shadow hover:bg-emerald-700'
                          : 'cursor-not-allowed bg-slate-200 text-slate-500'
                      }`}
                    >
                      <ShoppingCart className="h-4 w-4" />
                      {isApproved
                        ? `Step 2: Accept & Buy (${formatINR(estTotal)})`
                        : 'Assess First to Buy'}
                    </button>
                  </div>
                ) : (
                  <div className="rounded-xl bg-slate-100 py-2.5 text-center text-xs font-bold text-slate-500">
                    ✓ Lot Already Purchased / Closed
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Buyer's Own Completed Purchases */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="flex items-center gap-2 text-base font-extrabold text-slate-900">
          <Receipt className="h-5 w-5 text-blue-600" /> Your Buyer Purchase History &amp; Verified Receipts
        </h3>
        {(data?.purchases || []).length === 0 ? (
          <p className="mt-3 text-xs text-slate-500">
            No completed purchases yet. Assess an open lot above, approve its quality, and click <strong>Accept &amp; Buy</strong>!
          </p>
        ) : (
          <div className="mt-3 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-[11px] font-bold uppercase text-slate-500">
                <tr>
                  <th className="px-4 py-2.5">Receipt #</th>
                  <th className="px-4 py-2.5">Produce</th>
                  <th className="px-4 py-2.5">Quantity</th>
                  <th className="px-4 py-2.5">Price/kg</th>
                  <th className="px-4 py-2.5">Total Paid</th>
                  <th className="px-4 py-2.5">Status</th>
                  <th className="px-4 py-2.5">Traceability</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {data.purchases.map((p) => (
                  <tr key={p.id}>
                    <td className="px-4 py-2.5 font-mono font-bold text-slate-800">{p.receipt_number}</td>
                    <td className="px-4 py-2.5 font-bold">{p.crop_name}</td>
                    <td className="px-4 py-2.5">{p.quantity_kg} kg</td>
                    <td className="px-4 py-2.5">{formatINR(p.price_per_kg)}/kg</td>
                    <td className="px-4 py-2.5 font-extrabold text-emerald-700">{formatINR(p.total_amount)}</td>
                    <td className="px-4 py-2.5 uppercase font-bold">{p.status}</td>
                    <td className="px-4 py-2.5">
                      <button
                        onClick={() => onOpenTrace?.(p.receipt_number)}
                        className="inline-flex items-center gap-1 rounded-lg bg-[#146c2e] px-2.5 py-1 text-[11px] font-bold text-white hover:bg-[#198238]"
                      >
                        <QrCode className="h-3 w-3" /> QR &amp; PDF
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* STEP 1 MODAL: BUYER QUALITY ASSESSMENT */}
      {assessLot && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/65 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div>
                <div className="text-[11px] font-extrabold uppercase text-blue-700">Buyer-Only Quality Inspection</div>
                <h3 className="text-lg font-extrabold text-slate-900">
                  Assess Lot #{assessLot.id} — {assessLot.crop_name} ({assessLot.quantity_kg} kg)
                </h3>
              </div>
              <button onClick={() => setAssessLot(null)}><XCircle className="h-5 w-5 text-slate-400" /></button>
            </div>

            <div className="space-y-2.5 text-xs">
              {[
                { label: 'Freshness & visual quality meets buyer standards', val: freshnessOk, set: setFreshnessOk },
                { label: `Quality grade verified (${assessLot.quality_grade} • AI ${assessLot.ai_quality_score}%)`, val: gradeVerified, set: setGradeVerified },
                { label: `Lot weight & packaging confirmed (${assessLot.quantity_kg} kg)`, val: weightConfirmed, set: setWeightConfirmed },
                { label: `Logistics / pickup feasible from ${assessLot.location}`, val: pickupReady, set: setPickupReady },
              ].map((chk) => (
                <label key={chk.label} className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 p-3 font-semibold text-slate-800">
                  <input
                    type="checkbox"
                    checked={chk.val}
                    onChange={(e) => chk.set(e.target.checked)}
                    className="h-4 w-4 accent-blue-600"
                  />
                  {chk.label}
                </label>
              ))}
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-slate-700">Buyer Inspection Rating</label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setRating(s)}
                    className={`flex items-center gap-1 rounded-lg border px-3 py-1.5 text-xs font-bold ${
                      rating >= s ? 'border-amber-400 bg-amber-50 text-amber-700' : 'border-slate-200 text-slate-400'
                    }`}
                  >
                    <Star className={`h-3.5 w-3.5 ${rating >= s ? 'fill-amber-400' : ''}`} /> {s}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-slate-700">Assessment Notes</label>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
              />
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <button
                disabled={saving}
                onClick={() => submitAssessment('rejected')}
                className="flex items-center justify-center gap-1.5 rounded-xl border border-rose-300 bg-rose-50 py-3 text-xs font-extrabold text-rose-700 hover:bg-rose-100"
              >
                <XCircle className="h-4 w-4" /> Reject Lot
              </button>
              <button
                disabled={saving}
                onClick={() => submitAssessment('approved')}
                className="flex items-center justify-center gap-1.5 rounded-xl bg-blue-600 py-3 text-xs font-extrabold text-white shadow hover:bg-blue-700"
              >
                <CheckCircle2 className="h-4 w-4" /> Approve Assessment
              </button>
            </div>
          </div>
        </div>
      )}

      {/* STEP 2 MODAL: BUYER ACCEPT PRODUCT & DIRECT BUY */}
      {buyLot && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/65 p-4 backdrop-blur-sm">
          <form onSubmit={confirmDirectBuy} className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div>
                <div className="text-[11px] font-extrabold uppercase text-emerald-700">Buyer Exclusive Direct Purchase</div>
                <h3 className="text-lg font-extrabold text-slate-900">
                  Accept &amp; Buy {buyLot.crop_name} ({buyLot.quantity_kg} kg)
                </h3>
              </div>
              <button type="button" onClick={() => setBuyLot(null)}><XCircle className="h-5 w-5 text-slate-400" /></button>
            </div>

            <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3 text-xs text-emerald-900 font-semibold">
              ✓ Quality Assessed &amp; Approved by you ({buyLot.my_assessment?.buyer_rating}★)
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-slate-700">
                Purchase Price per kg (Min Farmer Price: {formatINR(buyLot.min_price_per_kg)}/kg)
              </label>
              <input
                type="number"
                step="0.5"
                min={buyLot.min_price_per_kg}
                required
                value={buyPrice}
                onChange={(e) => setBuyPrice(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-base font-extrabold text-emerald-700"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-slate-700">Pickup / Delivery Terms</label>
              <input
                required
                value={deliveryTerms}
                onChange={(e) => setDeliveryTerms(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
              />
            </div>

            <div className="space-y-1.5 rounded-xl bg-slate-50 p-3.5 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Total Payable ({buyLot.quantity_kg} kg)</span>
                <span className="text-base font-black text-slate-900">
                  {formatINR((parseFloat(buyPrice) || 0) * buyLot.quantity_kg)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Your Prepaid Wallet Balance</span>
                <span className="font-bold text-blue-700">{formatINR(data?.wallet_balance ?? 0)}</span>
              </div>
              {(parseFloat(buyPrice) || 0) * buyLot.quantity_kg > (data?.wallet_balance ?? 0) && (
                <div className="mt-1 flex items-center gap-1.5 rounded-lg bg-amber-100 p-2 text-[11px] font-bold text-amber-900">
                  <AlertTriangle className="h-4 w-4 shrink-0" /> Insufficient wallet balance — add funds in Prepaid Wallet first!
                </div>
              )}
            </div>

            <button
              type="submit"
              disabled={saving}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3.5 text-sm font-extrabold text-white shadow hover:bg-emerald-700"
            >
              <ShoppingCart className="h-4 w-4" /> Accept Product &amp; Pay Now
            </button>
          </form>
        </div>
      )}

      {/* DIGITAL PURCHASE RECEIPT MODAL */}
      {receipt && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/65 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl border border-emerald-200">
            <div className="text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                <Receipt className="h-6 w-6" />
              </div>
              <h3 className="mt-3 text-xl font-extrabold text-slate-900">Buyer Purchase Verified!</h3>
              <p className="text-xs text-slate-500">Digital Receipt #{receipt.receipt_number}</p>
            </div>
            <div className="mt-4 space-y-2 rounded-xl bg-slate-50 p-4 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Produce Bought</span>
                <span className="font-bold text-slate-900">{receipt.crop_name} ({receipt.quantity_kg} kg)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Agreed Rate</span>
                <span className="font-bold text-slate-900">{formatINR(receipt.price_per_kg)}/kg</span>
              </div>
              <div className="flex justify-between border-t border-slate-200 pt-2 text-sm">
                <span className="font-bold text-slate-700">Paid via Prepaid Wallet</span>
                <span className="font-extrabold text-emerald-700">{formatINR(receipt.total_amount)}</span>
              </div>
              <div className="pt-1 text-[10px] text-slate-400 break-all">
                HMAC-SHA256 Hash: {receipt.verification_hash}
              </div>
            </div>
            <button
              onClick={() => setReceipt(null)}
              className="mt-4 w-full rounded-xl bg-blue-600 py-2.5 text-sm font-bold text-white hover:bg-blue-700"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ==============================================================================
// SECTION: components/BuyerWallet.jsx
// ==============================================================================
function BuyerWallet({ user, onToast, onOpenTrace }) {
  const [wallet, setWallet] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [amount, setAmount] = useState('25000');
  const [method, setMethod] = useState('UPI Sandbox (Razorpay)');
  const [loading, setLoading] = useState(false);

  async function loadWallet() {
    if (user?.role !== 'buyer' && user?.role !== 'admin') return;
    try {
      const [w, tx] = await Promise.all([apiFetch('/api/wallet'), apiFetch('/api/transactions')]);
      setWallet(w);
      setTransactions(tx.transactions || []);
    } catch (err) {
      onToast(err.message, 'error');
    }
  }

  useEffect(() => {
    loadWallet();
  }, [user?.id]);

  async function handleTopup(e) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await apiFetch('/api/wallet/topup', {
        method: 'POST',
        body: JSON.stringify({ amount: parseFloat(amount), payment_method: method }),
      });
      onToast(`${res.message} (Ref: ${res.reference_id})`, 'success');
      loadWallet();
    } catch (err) {
      onToast(err.message, 'error');
    } finally {
      setLoading(false);
    }
  }

  async function handleRefund(txId) {
    try {
      const res = await apiFetch(`/api/transactions/${txId}/refund`, { method: 'POST' });
      onToast(`Refunded to prepaid wallet! Ref: ${res.refund_reference}`, 'success');
      loadWallet();
    } catch (err) {
      onToast(err.message, 'error');
    }
  }

  if (user?.role !== 'buyer' && user?.role !== 'admin') {
    return (
      <div className="rounded-2xl border border-rose-200 bg-rose-50 p-8 text-center">
        <Wallet className="mx-auto h-10 w-10 text-rose-700" />
        <h3 className="mt-2 text-lg font-extrabold text-rose-900">Private Buyer Section — Access Denied</h3>
        <p className="mt-1 text-sm text-rose-800">
          Buyer Prepaid Wallets are strictly private to verified Buyers and Admin auditors. Farmers use MandiDirect 100% FREE.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Wallet Hero + Sandbox Topup */}
      <div className="grid gap-6 lg:grid-cols-5">
        <div className="rounded-2xl bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 p-6 text-white shadow-xl lg:col-span-3">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-blue-200">
              <ShieldCheck className="h-4 w-4 text-emerald-400" /> HMAC-SHA256 VERIFIED BUYER PREPAID WALLET
            </span>
            <Wallet className="h-6 w-6 text-blue-300" />
          </div>
          <div className="mt-6">
            <div className="text-xs uppercase tracking-wider text-blue-200">Available Balance</div>
            <div className="mt-1 text-4xl font-extrabold tracking-tight">{formatINR(wallet?.balance || 0)}</div>
          </div>
          <div className="mt-4 rounded-xl bg-white/10 p-3 text-xs text-blue-100">
            ℹ️ {wallet?.funding_policy || 'Wallet funding is optional until payment or accepted-bid settlement.'}
          </div>
          {wallet?.low_balance_alert && (
            <div className="mt-3 flex items-center gap-2 rounded-xl bg-amber-500/20 border border-amber-400/50 p-3 text-xs font-semibold text-amber-200">
              <AlertTriangle className="h-4 w-4 shrink-0" /> Low Wallet Balance Alert: Add funds to ensure instant bid settlement.
            </div>
          )}
        </div>

        {/* Sandbox Payment Gateway Top-up (Buyer Only) OR Admin Audit Info */}
        {user?.role === 'admin' ? (
          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6 shadow-sm lg:col-span-2 flex flex-col justify-between space-y-4">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-[#146c2e]" />
              <div>
                <h3 className="text-base font-extrabold text-slate-900">Admin Governance Audit Mode</h3>
                <p className="text-[11px] text-slate-600">Full oversight of all Buyer Prepaid Wallets &amp; settlements</p>
              </div>
            </div>
            <div className="rounded-xl border border-amber-200 bg-white p-4 text-xs text-slate-700 space-y-2">
              <p><strong>Privacy Enforcement Active:</strong> Farmers are strictly blocked (`403 Forbidden`) from entering this Buyer Wallet section.</p>
              <p><strong>Admin Access:</strong> As Platform Administrator, you can inspect the combined Buyer Wallet Pool, audit every HMAC-SHA256 ledger entry, and process trade refunds if needed.</p>
            </div>
            <div className="rounded-lg bg-[#3b2109] px-3 py-2 text-center text-[11px] font-bold text-[#f2ca6b]">
              Read-Only Financial Audit • Individual Buyers Fund Their Own Wallets
            </div>
          </div>
        ) : (
        <form onSubmit={handleTopup} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2 space-y-4">
          <div className="flex items-center gap-2">
            <CreditCard className="h-5 w-5 text-blue-600" />
            <div>
              <h3 className="text-base font-extrabold text-slate-900">Add Funds (Sandbox Gateway)</h3>
              <p className="text-[11px] text-slate-500">Simulated Razorpay / UPI / Card verification flow</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {[10000, 25000, 50000, 100000].map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setAmount(String(v))}
                className="rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-bold text-blue-800 hover:bg-blue-100"
              >
                +{formatINR(v)}
              </button>
            ))}
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">Amount (₹)</label>
            <input
              type="number"
              min="500"
              required
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-bold"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">Payment Method</label>
            <select
              value={method}
              onChange={(e) => setMethod(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold"
            >
              <option value="UPI Sandbox (Razorpay)">UPI Sandbox (GPay / PhonePe / BHIM)</option>
              <option value="Corporate Debit/Credit Card Sandbox">Corporate Debit / Credit Card</option>
              <option value="NEFT / RTGS NetBanking Sandbox">NEFT / RTGS NetBanking</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3 text-sm font-bold text-white hover:bg-blue-700"
          >
            <PlusCircle className="h-4 w-4" /> Simulate Verified Payment (+{formatINR(amount)})
          </button>
        </form>
        )}
      </div>

      {/* Wallet Ledger + Digital Trade Receipts */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Ledger */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="text-base font-bold text-slate-900">Prepaid Wallet Transaction Ledger</h3>
          <div className="mt-3 max-h-80 space-y-2.5 overflow-y-auto pr-1">
            {(wallet?.ledger || []).map((l) => (
              <div key={l.id} className="rounded-xl border border-slate-200 p-3 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900">{l.description}</span>
                  <span
                    className={`font-extrabold ${
                      l.entry_type === 'debit' ? 'text-rose-600' : 'text-emerald-700'
                    }`}
                  >
                    {l.entry_type === 'debit' ? '-' : '+'}
                    {formatINR(l.amount)}
                  </span>
                </div>
                <div className="mt-1 flex flex-wrap justify-between text-[11px] text-slate-500">
                  <span>{l.payment_method} • Ref: <span className="font-mono">{l.reference_id}</span></span>
                  <span>Bal: <strong>{formatINR(l.balance_after)}</strong></span>
                </div>
                <div className="mt-1 truncate font-mono text-[10px] text-slate-400">
                  HMAC: {l.verification_hash}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Trade Receipts & Refund Support */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="flex items-center gap-2 text-base font-bold text-slate-900">
            <Receipt className="h-4 w-4 text-emerald-600" /> Digital Receipts & Refund Support
          </h3>
          {transactions.length === 0 ? (
            <p className="mt-4 text-xs text-slate-500">No settled crop trades yet. Once a farmer accepts your bid, your verified receipt appears here.</p>
          ) : (
            <div className="mt-3 max-h-80 space-y-2.5 overflow-y-auto pr-1">
              {transactions.map((tx) => (
                <div key={tx.id} className="rounded-xl border border-slate-200 p-3 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900">
                      {tx.crop_name} ({tx.quantity_kg} kg @ {formatINR(tx.price_per_kg)}/kg)
                    </span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                        tx.status === 'completed' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {tx.status}
                    </span>
                  </div>
                  <div className="mt-1 flex items-center justify-between text-slate-600">
                    <span>Receipt: <strong className="font-mono">{tx.receipt_number}</strong> • Farmer: {tx.farmer_name}</span>
                    <strong className="text-slate-900">{formatINR(tx.total_amount)}</strong>
                  </div>
                  <div className="mt-2 flex flex-wrap justify-end gap-2">
                    <button
                      onClick={() => onOpenTrace?.(tx.receipt_number)}
                      className="flex items-center gap-1 rounded-lg border border-emerald-300 bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-800 hover:bg-emerald-100"
                    >
                      <QrCode className="h-3 w-3" /> QR Passport &amp; PDF
                    </button>
                    {tx.status === 'completed' && (
                      <button
                        onClick={() => handleRefund(tx.id)}
                        className="flex items-center gap-1 rounded-lg border border-amber-300 bg-amber-50 px-2.5 py-1 text-[11px] font-bold text-amber-800 hover:bg-amber-100"
                      >
                        <RotateCcw className="h-3 w-3" /> Request Eligible Cancellation Refund
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ==============================================================================
// SECTION: components/AdminDashboard.jsx
// ==============================================================================
function AdminDashboard({ user, onToast, onOpenTrace }) {
  const [data, setData] = useState(null);
  const [tab, setTab] = useState('users');

  async function loadOverview() {
    if (user?.role !== 'admin') return;
    try {
      const res = await apiFetch('/api/admin/overview');
      setData(res);
    } catch (err) {
      onToast(err.message, 'error');
    }
  }

  useEffect(() => {
    loadOverview();
  }, [user?.id]);

  async function toggleVerify(id) {
    try {
      await apiFetch(`/api/admin/users/${id}/toggle-verify`, { method: 'PATCH' });
      onToast('User verification status updated.', 'success');
      loadOverview();
    } catch (err) {
      onToast(err.message, 'error');
    }
  }

  async function updateListingStatus(id, status) {
    try {
      await apiFetch(`/api/admin/listings/${id}/status?status=${status}`, { method: 'PATCH' });
      onToast(`Listing #${id} marked ${status}.`, 'success');
      loadOverview();
    } catch (err) {
      onToast(err.message, 'error');
    }
  }

  async function adminRefund(txId) {
    try {
      await apiFetch(`/api/transactions/${txId}/refund`, { method: 'POST' });
      onToast('Admin refund issued to buyer prepaid wallet.', 'success');
      loadOverview();
    } catch (err) {
      onToast(err.message, 'error');
    }
  }

  if (user?.role !== 'admin') {
    return (
      <div className="rounded-2xl border border-purple-200 bg-purple-50 p-8 text-center">
        <ShieldCheck className="mx-auto h-10 w-10 text-purple-700" />
        <h3 className="mt-2 text-lg font-extrabold text-purple-900">Admin Access Required</h3>
        <p className="mt-1 text-sm text-purple-800">
          Switch to the <strong>MandiDirect Admin</strong> demo account in the top-right switcher to inspect the Admin Governance Center.
        </p>
      </div>
    );
  }

  if (!data) return <div className="p-8 text-center text-sm text-slate-500">Loading Admin Governance Center...</div>;

  const k = data.kpis;

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-gradient-to-r from-slate-900 to-purple-950 p-6 text-white shadow-lg">
        <div className="text-xs font-bold uppercase tracking-wider text-purple-300">Deliverable #13 • Platform Governance</div>
        <h2 className="mt-1 text-2xl font-extrabold">MandiDirect Admin Control Center</h2>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {[
            { label: 'Total GMV Settled', val: formatINR(k.total_gmv_inr) },
            { label: 'Farmers (100% Free)', val: k.farmers_count },
            { label: 'Verified Buyers', val: k.buyers_count },
            { label: 'Open / Total Lots', val: `${k.open_listings} / ${k.total_listings}` },
            { label: 'Total Live Bids', val: k.total_bids },
            { label: 'Buyer Wallet Pool', val: formatINR(k.buyer_wallet_pool_inr) },
          ].map((c) => (
            <div key={c.label} className="rounded-xl bg-white/10 p-3">
              <div className="text-[11px] text-purple-200">{c.label}</div>
              <div className="mt-0.5 text-lg font-extrabold">{c.val}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Admin Sub-tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'users', label: `Users (${data.users.length})`, icon: Users },
          { id: 'listings', label: `Listings & Bids (${data.listings.length})`, icon: Gavel },
          { id: 'transactions', label: `Transactions (${data.transactions.length})`, icon: Receipt },
          { id: 'orders', label: `Equipment Orders (${data.equipment_orders.length})`, icon: Package },
        ].map((tItem) => {
          const Icon = tItem.icon;
          return (
            <button
              key={tItem.id}
              onClick={() => setTab(tItem.id)}
              className={`flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition ${
                tab === tItem.id ? 'bg-purple-700 text-white' : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Icon className="h-4 w-4" /> {tItem.label}
            </button>
          );
        })}
      </div>

      {/* Tables */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          {tab === 'users' && (
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-[11px] font-bold uppercase text-slate-500">
                <tr>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Role</th>
                  <th className="px-4 py-3">Phone</th>
                  <th className="px-4 py-3">Location</th>
                  <th className="px-4 py-3">Points / Fee</th>
                  <th className="px-4 py-3">Verified</th>
                  <th className="px-4 py-3">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {data.users.map((u) => (
                  <tr key={u.id}>
                    <td className="px-4 py-3 font-bold text-slate-900">{u.name}</td>
                    <td className="px-4 py-3 uppercase font-semibold">{u.role}</td>
                    <td className="px-4 py-3">{u.phone}</td>
                    <td className="px-4 py-3">{u.location}</td>
                    <td className="px-4 py-3">{u.role === 'farmer' ? `${u.reward_points} pts (₹0 Fee)` : '-'}</td>
                    <td className="px-4 py-3">
                      {u.is_verified ? (
                        <span className="inline-flex items-center gap-1 text-emerald-700 font-bold"><CheckCircle className="h-3.5 w-3.5" /> Verified</span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-rose-600 font-bold"><XCircle className="h-3.5 w-3.5" /> Pending</span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <button
                        onClick={() => toggleVerify(u.id)}
                        className="rounded-lg border border-slate-300 px-2.5 py-1 text-[11px] font-semibold hover:bg-slate-100"
                      >
                        Toggle Verify
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {tab === 'listings' && (
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-[11px] font-bold uppercase text-slate-500">
                <tr>
                  <th className="px-4 py-3">Lot</th>
                  <th className="px-4 py-3">Farmer</th>
                  <th className="px-4 py-3">Qty</th>
                  <th className="px-4 py-3">Min / Top Bid</th>
                  <th className="px-4 py-3">Bids</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Moderate</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {data.listings.map((l) => (
                  <tr key={l.id}>
                    <td className="px-4 py-3 font-bold">#{l.id} {l.crop_name}</td>
                    <td className="px-4 py-3">{l.farmer_name}</td>
                    <td className="px-4 py-3">{l.quantity_kg} kg</td>
                    <td className="px-4 py-3">{formatINR(l.min_price_per_kg)} / <strong className="text-emerald-700">{formatINR(l.current_highest_bid)}</strong></td>
                    <td className="px-4 py-3">{l.bids_count}</td>
                    <td className="px-4 py-3 uppercase font-bold">{l.status}</td>
                    <td className="px-4 py-3 flex gap-1.5">
                      {l.status !== 'open' && (
                        <button onClick={() => updateListingStatus(l.id, 'open')} className="rounded bg-emerald-100 px-2 py-1 text-[11px] font-bold text-emerald-800">Reopen</button>
                      )}
                      {l.status === 'open' && (
                        <button onClick={() => updateListingStatus(l.id, 'closed')} className="rounded bg-amber-100 px-2 py-1 text-[11px] font-bold text-amber-800">Close</button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {tab === 'transactions' && (
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-[11px] font-bold uppercase text-slate-500">
                <tr>
                  <th className="px-4 py-3">Receipt</th>
                  <th className="px-4 py-3">Crop</th>
                  <th className="px-4 py-3">Qty</th>
                  <th className="px-4 py-3">Total Settled</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Dispute Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {data.transactions.map((tx) => (
                  <tr key={tx.id}>
                    <td className="px-4 py-3 font-mono font-bold">{tx.receipt_number}</td>
                    <td className="px-4 py-3">{tx.crop_name}</td>
                    <td className="px-4 py-3">{tx.quantity_kg} kg</td>
                    <td className="px-4 py-3 font-extrabold text-emerald-700">{formatINR(tx.total_amount)}</td>
                    <td className="px-4 py-3 uppercase font-bold">{tx.status}</td>
                    <td className="px-4 py-3 flex flex-wrap items-center gap-1.5">
                      <button
                        onClick={() => onOpenTrace?.(tx.receipt_number)}
                        className="inline-flex items-center gap-1 rounded bg-emerald-100 px-2.5 py-1 text-[11px] font-bold text-emerald-800 hover:bg-emerald-200"
                      >
                        <QrCode className="h-3 w-3" /> QR Passport
                      </button>
                      {tx.status === 'completed' ? (
                        <button
                          onClick={() => adminRefund(tx.id)}
                          className="inline-flex items-center gap-1 rounded bg-rose-100 px-2.5 py-1 text-[11px] font-bold text-rose-700 hover:bg-rose-200"
                        >
                          <RotateCcw className="h-3 w-3" /> Issue Refund
                        </button>
                      ) : (
                        <span className="text-slate-400">Refunded</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {tab === 'orders' && (
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-[11px] font-bold uppercase text-slate-500">
                <tr>
                  <th className="px-4 py-3">Tracking</th>
                  <th className="px-4 py-3">Equipment</th>
                  <th className="px-4 py-3">Qty</th>
                  <th className="px-4 py-3">Points Redeemed</th>
                  <th className="px-4 py-3">Final Paid</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {data.equipment_orders.length === 0 ? (
                  <tr><td colSpan="6" className="px-4 py-6 text-center text-slate-400">No equipment orders placed yet.</td></tr>
                ) : (
                  data.equipment_orders.map((o) => (
                    <tr key={o.id}>
                      <td className="px-4 py-3 font-mono font-bold">{o.tracking_code}</td>
                      <td className="px-4 py-3">{o.equipment_name}</td>
                      <td className="px-4 py-3">{o.quantity}</td>
                      <td className="px-4 py-3 text-amber-700 font-bold">{o.points_redeemed} pts</td>
                      <td className="px-4 py-3 font-bold text-emerald-700">{formatINR(o.final_amount)}</td>
                      <td className="px-4 py-3 uppercase font-bold">{o.status}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

// ==============================================================================
// SECTION: components/VoiceAgentDrawer.jsx
// ==============================================================================
const QUICK_PROMPTS = [
  { label: '🍅 Tomato price & forecast', text: 'What is the current Tomato price and 10-day forecast in Shivamogga?' },
  { label: '📈 Analyze my best bids', text: 'Analyze my active bids and tell me which buyer offer I should accept.' },
  { label: '🎙️ Voice-List 500kg Tomato', text: 'List 500 kg tomato at 26 rupees' },
  { label: '🎁 My rewards & tools', text: 'Explain my reward points and best discounted equipment deals.' },
  { label: '🇮🇳 ಕನ್ನಡ: ಅಡಿಕೆ ದರ', text: 'ಶಿವಮೊಗ್ಗದಲ್ಲಿ ಅಡಿಕೆ ಮಾರುಕಟ್ಟೆ ದರ ಮತ್ತು ಮುನ್ಸೂಚನೆ ಹೇಳಿ' },
];

function VoiceAgentDrawer({
  isOpen,
  onClose,
  onOpen,
  lang,
  onLangChange,
  languages,
  onListingCreated,
}) {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: 'Namaskara! I am your LangGraph Agentic Agricultural Assistant supporting all 22 scheduled Indian languages. Tap the microphone to speak or try a quick command below!',
      trace: [
        { node: 'langgraph_ready', status: 'completed', detail: '5 live tools armed: mandi_prices, xgboost_forecast, analyze_bids, voice_listing, rewards_store' },
      ],
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [listening, setListening] = useState(false);
  const [autoSpeak, setAutoSpeak] = useState(true);
  const recognitionRef = useRef(null);

  const currentLangMeta = languages.find((l) => l.code === lang) || {
    code: 'en',
    name: 'English',
    native: 'English',
    speech_code: 'en-IN',
  };

  function speakText(text, overrideLangCode) {
    if (!autoSpeak || !text) return;
    const activeCode = overrideLangCode || lang;
    const meta = languages.find((l) => l.code === activeCode) || currentLangMeta;
    speakNeuralLanguage(text, activeCode, { speechCode: meta.speech_code || 'en-IN' });
  }

  function toggleMic() {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: 'Browser Web Speech Recognition is unavailable in this browser. Type your message in any of the 22 Indian languages or tap a quick command!',
        },
      ]);
      return;
    }

    if (listening && recognitionRef.current) {
      recognitionRef.current.stop();
      setListening(false);
      return;
    }

    const rec = new SpeechRec();
    rec.lang = currentLangMeta.speech_code || 'en-IN';
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    rec.onstart = () => setListening(true);
    rec.onend = () => setListening(false);
    rec.onerror = () => setListening(false);
    rec.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript;
      if (transcript) {
        setInput(transcript);
        sendMessage(transcript);
      }
    };
    recognitionRef.current = rec;
    rec.start();
  }

  async function sendMessage(overrideText) {
    const text = (overrideText ?? input).trim();
    if (!text || loading) return;
    unlockMobileTtsAudio();

    setMessages((prev) => [...prev, { role: 'user', text }]);
    setInput('');
    setLoading(true);
    try {
      const res = await apiFetch('/api/agent/chat', {
        method: 'POST',
        body: JSON.stringify({ message: text, language: lang }),
      });
      const replyLang = res.language || lang;
      if (replyLang !== lang && onLangChange) {
        onLangChange(replyLang);
      }
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: res.reply,
          trace: res.agent_trace,
          engine: res.translation_engine,
          createdListingId: res.created_listing_id,
        },
      ]);
      speakText(res.reply, replyLang);
      if (res.created_listing_id && onListingCreated) {
        onListingCreated();
      }
    } catch (err) {
      setMessages((prev) => [...prev, { role: 'assistant', text: `Error: ${err.message}` }]);
    } finally {
      setLoading(false);
    }
  }

  if (!isOpen) {
    return (
      <button
        onClick={onOpen}
        aria-label="Open AI Voice Chat"
        className="fixed bottom-20 right-3 z-40 flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-600 to-teal-600 px-4 py-3 text-xs sm:text-sm font-bold text-white shadow-2xl transition active:scale-95 hover:scale-105 md:bottom-6 md:right-6 md:px-5 md:py-3.5"
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-300 opacity-75" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-amber-300" />
        </span>
        <Mic className="h-4 w-4" />
        <span className="hidden sm:inline">AI Voice Chat (22 Langs)</span>
        <span className="sm:hidden">AI Chat</span>
      </button>
    );
  }

  return (
    <div className="fixed inset-2 z-50 flex flex-col overflow-hidden rounded-2xl border border-emerald-200 bg-white shadow-2xl sm:inset-auto sm:bottom-4 sm:right-4 sm:h-[600px] sm:max-h-[85vh] sm:w-[420px]">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-700 to-teal-700 px-4 py-3 text-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bot className="h-5 w-5 text-amber-300" />
            <div>
              <div className="text-sm font-bold">MandiDirect LangGraph AI Agent</div>
              <div className="text-[11px] text-emerald-100">22 Indian Languages • Voice + Autonomous Tools</div>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setAutoSpeak((v) => !v)}
              title="Toggle Voice Readout (TTS)"
              className="rounded-lg p-1.5 hover:bg-white/15"
            >
              {autoSpeak ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4 opacity-70" />}
            </button>
            <button onClick={onClose} className="rounded-lg p-1.5 hover:bg-white/15">
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Language Picker inside Agent */}
        <div className="mt-2 flex items-center gap-2">
          <Globe className="h-3.5 w-3.5 text-emerald-200" />
          <select
            value={lang}
            onChange={(e) => onLangChange(e.target.value)}
            className="flex-1 rounded-lg bg-white/15 px-2.5 py-1 text-xs font-semibold text-white focus:outline-none"
          >
            {languages.map((l) => (
              <option key={l.code} value={l.code} className="text-slate-900">
                {l.name} — {l.native} {l.scheduled ? '(8th Schedule)' : ''}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Quick Chips */}
      <div className="flex gap-1.5 overflow-x-auto border-b border-slate-200 bg-slate-50 px-3 py-2">
        {QUICK_PROMPTS.map((qp) => (
          <button
            key={qp.label}
            onClick={() => sendMessage(qp.text)}
            className="shrink-0 rounded-full border border-emerald-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-emerald-800 hover:bg-emerald-50"
          >
            {qp.label}
          </button>
        ))}
      </div>

      {/* Messages */}
      <div className="flex-1 space-y-3 overflow-y-auto p-4 bg-slate-50/70">
        {messages.map((m, i) => (
          <div key={i} className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}>
            <div
              className={`max-w-[90%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed shadow-sm ${
                m.role === 'user'
                  ? 'bg-emerald-600 text-white'
                  : 'border border-slate-200 bg-white text-slate-800'
              }`}
            >
              {m.text}
            </div>
            {m.trace && m.trace.length > 0 && (
              <details className="mt-1 max-w-[90%] rounded-lg border border-indigo-100 bg-indigo-50/70 px-2.5 py-1 text-[10px] text-indigo-800">
                <summary className="cursor-pointer flex items-center gap-1 font-bold">
                  <Cpu className="h-3 w-3" /> LangGraph Tool Trace ({m.trace.length} nodes)
                </summary>
                <div className="mt-1 space-y-1">
                  {m.trace.map((step, idx) => (
                    <div key={idx} className="font-mono">
                      • <strong>{step.node}</strong>: {step.detail}
                    </div>
                  ))}
                </div>
              </details>
            )}
          </div>
        ))}
        {loading && (
          <div className="flex items-center gap-2 text-xs text-emerald-700 font-semibold">
            <Sparkles className="h-4 w-4 animate-spin" /> Running LangGraph tools & ML forecast...
          </div>
        )}
      </div>

      {/* Input + Voice Mic */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage();
        }}
        className="flex items-center gap-2 border-t border-slate-200 bg-white p-3"
      >
        <button
          type="button"
          onClick={toggleMic}
          title={`Speak in ${currentLangMeta.name}`}
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition ${
            listening
              ? 'animate-pulse bg-red-600 text-white shadow-lg'
              : 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200'
          }`}
        >
          {listening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
        </button>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={listening ? `Listening in ${currentLangMeta.name}...` : `Ask or speak in ${currentLangMeta.name}...`}
          className="flex-1 rounded-xl border border-slate-300 px-3 py-2 text-xs focus:border-emerald-500 focus:outline-none"
        />
        <button
          type="submit"
          disabled={loading}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white hover:bg-emerald-700 disabled:opacity-50"
        >
          <Send className="h-4 w-4" />
        </button>
      </form>
    </div>
  );
}

// ==============================================================================
// SECTION: components/KisanCallModal.jsx
// ==============================================================================
const IVR_KEYS = [
  { key: '1', emoji: '🤔' },
  { key: '2', emoji: '💰' },
  { key: '3', emoji: '🍅' },
  { key: '4', emoji: '🚨' },
  { key: '5', emoji: '✅' },
  { key: '6', emoji: '🚜' },
];

function unlockMobileAudio() {
  unlockMobileTtsAudio();
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx) {
      const ctx = new AudioCtx();
      if (ctx.state === 'suspended') ctx.resume();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, ctx.currentTime);
      gain.gain.setValueAtTime(0.06, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.45);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.45);
    }
  } catch {
    // ignore
  }
}

function playRingTone() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    if (ctx.state === 'suspended') ctx.resume();
    [0, 0.35].forEach((offset) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.frequency.setValueAtTime(480, ctx.currentTime + offset);
      gain.gain.setValueAtTime(0.05, ctx.currentTime + offset);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + offset + 0.25);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + offset);
      osc.stop(ctx.currentTime + offset + 0.25);
    });
  } catch {
    // ignore
  }
}

function playDtmfTone(digit) {
  const freqs = { '1': 697, '2': 770, '3': 852, '4': 941, '5': 1209, '6': 1336, '0': 1477 };
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    if (ctx.state === 'suspended') ctx.resume();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.frequency.setValueAtTime(freqs[digit] || 800, ctx.currentTime);
    gain.gain.setValueAtTime(0.05, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.14);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.14);
  } catch {
    // ignore
  }
}

function KisanCallModal({
  isOpen,
  onClose,
  languages,
  defaultLang = 'kn',
  onLangChange,
  onActionCompleted,
  onToast,
}) {
  const allLangs = languages && languages.length ? languages : ALL_22_LANGUAGES_FALLBACK;
  const [callLang, setCallLang] = useState(defaultLang || 'kn');
  const [callState, setCallState] = useState('idle'); // idle | ringing | incoming_callback | connected | ended
  const [callId, setCallId] = useState(null);
  const [seconds, setSeconds] = useState(0);
  const [speakerOn, setSpeakerOn] = useState(true);
  const [autoListen, setAutoListen] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [listening, setListening] = useState(false);
  const [busy, setBusy] = useState(false);
  const [callError, setCallError] = useState('');
  const [liveCaption, setLiveCaption] = useState('');
  const [lastUserSpeech, setLastUserSpeech] = useState('');
  const [actionCard, setActionCard] = useState(null);
  const [suggestedReplies, setSuggestedReplies] = useState([]);
  const [manualText, setManualText] = useState('');
  const [callHistory, setCallHistory] = useState([]);
  const [callbackPhone, setCallbackPhone] = useState('9876543210');
  const [pendingCallbackData, setPendingCallbackData] = useState(null);
  const [callInfo, setCallInfo] = useState(null);

  const timerRef = useRef(null);
  const recognitionRef = useRef(null);
  const autoListenRef = useRef(false);

  useEffect(() => {
    autoListenRef.current = autoListen;
  }, [autoListen]);

  useEffect(() => {
    setCallLang(defaultLang || 'kn');
  }, [defaultLang]);

  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.getVoices();
    }
  }, []);

  useEffect(() => {
    if (isOpen) {
      setCallError('');
      apiFetch('/api/voice-call/history')
        .then((res) => setCallHistory(res.calls || []))
        .catch(() => {});
      apiFetch('/api/voice-call/info')
        .then((res) => setCallInfo(res))
        .catch(() => {});
    }
  }, [isOpen, callState]);

  useEffect(() => {
    if (callState === 'connected') {
      timerRef.current = setInterval(() => setSeconds((s) => s + 1), 1000);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [callState]);

  useEffect(() => {
    return () => {
      stopNeuralSpeech();
      if (recognitionRef.current) {
        try { recognitionRef.current.stop(); } catch {}
      }
    };
  }, []);

  if (!isOpen) return null;

  const langMeta = allLangs.find((l) => l.code === callLang) || {
    code: 'kn',
    name: 'Kannada',
    native: 'ಕನ್ನಡ',
    speech_code: 'kn-IN',
  };

  async function startSpeechCapture() {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      setCallError('Voice mic is unavailable on this browser. Tap any Guided Button, type in your language, or press Keypad 1–6 below!');
      return false;
    }
    try {
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        stream.getTracks().forEach((tr) => tr.stop());
      }
    } catch {
      setCallError('Allow Microphone permission in your browser, or use the Guided Tap Buttons / Keypad 1–6 below.');
      return false;
    }

    try {
      setCallError('');
      const rec = new SpeechRec();
      rec.lang = langMeta.speech_code || 'kn-IN';
      rec.interimResults = false;
      rec.maxAlternatives = 1;
      rec.onstart = () => setListening(true);
      rec.onend = () => setListening(false);
      rec.onerror = (ev) => {
        setListening(false);
        if (ev.error === 'not-allowed') {
          setCallError('Microphone blocked. Allow mic permission or tap the Guided Buttons / Keypad 1–6 below.');
        }
      };
      rec.onresult = (event) => {
        const transcript = event.results?.[0]?.[0]?.transcript;
        if (transcript) sendTurn({ spoken_input: transcript });
      };
      recognitionRef.current = rec;
      rec.start();
      return true;
    } catch {
      setListening(false);
      return false;
    }
  }

  function speakOutLoud(text, speechCode, overrideLangCode) {
    if (!speakerOn || !text) return;
    const activeCode = overrideLangCode || callLang || 'kn';
    const meta = allLangs.find((l) => l.code === activeCode) || langMeta;
    speakNeuralLanguage(text, activeCode, {
      speechCode: speechCode || meta.speech_code,
      onStart: () => setIsSpeaking(true),
      onEnd: () => {
        setIsSpeaking(false);
        if (autoListenRef.current) {
          setTimeout(() => startSpeechCapture(), 350);
        }
      },
    });
  }

  async function startCall() {
    setCallError('');
    unlockMobileAudio();
    playRingTone();
    setCallState('ringing');
    setSeconds(0);
    setLastUserSpeech('');
    setActionCard(null);

    try {
      const res = await apiFetch('/api/voice-call/start', {
        method: 'POST',
        body: JSON.stringify({ language: callLang }),
      });
      setCallId(res.call_id);
      setCallState('connected');
      setLiveCaption(res.spoken_text);
      setSuggestedReplies(res.suggested_replies || []);
      speakOutLoud(res.spoken_text, res.speech_code, res.language || callLang);
    } catch (err) {
      setCallState('idle');
      setCallError(`Could not connect call: ${err.message}. Check connection and try again.`);
      if (onToast) onToast(err.message, 'error');
    }
  }

  async function handleRequestFreeCallback(e) {
    e.preventDefault();
    const cleaned = callbackPhone.replace(/\D/g, '');
    if (cleaned.length < 10) {
      setCallError('Please enter a valid 10-digit mobile number for your FREE callback.');
      return;
    }
    setCallError('');
    unlockMobileAudio();
    playRingTone();
    setBusy(true);
    try {
      const res = await apiFetch('/api/voice-call/request-callback', {
        method: 'POST',
        body: JSON.stringify({ phone: cleaned, language: callLang }),
      });
      setPendingCallbackData(res);
      setCallState('incoming_callback');
      if (onToast) onToast(`Free Callback Ringing from ${TOLL_FREE_NUMBER} in ${langMeta.native}!`, 'success');
    } catch (err) {
      setCallError(err.message);
    } finally {
      setBusy(false);
    }
  }

  function answerIncomingCallback() {
    if (!pendingCallbackData) return;
    unlockMobileAudio();
    setCallId(pendingCallbackData.call_id);
    setSeconds(0);
    setLastUserSpeech(`📞 Answered Free Callback from ${TOLL_FREE_NUMBER}`);
    setActionCard(null);
    setLiveCaption(pendingCallbackData.spoken_text);
    setSuggestedReplies(pendingCallbackData.suggested_replies || []);
    setCallState('connected');
    speakOutLoud(
      pendingCallbackData.spoken_text,
      pendingCallbackData.speech_code,
      pendingCallbackData.language || callLang
    );
  }

  async function sendTurn({ digit = null, spoken_input = null, overrideLang = null }) {
    if (busy) return;
    setCallError('');
    const activeLang = overrideLang || callLang;
    if (digit) playDtmfTone(digit);
    stopNeuralSpeech();
    setIsSpeaking(false);
    setBusy(true);
    setLastUserSpeech(digit ? `Pressed Keypad [${digit}]` : `"${spoken_input}"`);

    try {
      const res = await apiFetch('/api/voice-call/turn', {
        method: 'POST',
        body: JSON.stringify({
          call_id: callId,
          language: activeLang,
          digit,
          spoken_input,
        }),
      });
      const replyLang = res.language || activeLang;
      if (replyLang !== callLang) {
        setCallLang(replyLang);
        if (onLangChange) onLangChange(replyLang);
      }
      setLiveCaption(res.spoken_reply);
      setActionCard(res.action_card || null);
      if (res.suggested_replies?.length) {
        setSuggestedReplies(res.suggested_replies);
      }
      speakOutLoud(res.spoken_reply, res.speech_code, replyLang);

      if ((res.created_listing_id || res.accepted_listing_id || res.action === 'voice_order_equipment') && onActionCompleted) {
        onActionCompleted(res.action_card?.title || 'Voice Agent completed your action!');
      }
    } catch (err) {
      setCallError(`Connection issue: ${err.message}`);
    } finally {
      setBusy(false);
    }
  }

  async function handleMicSpeak() {
    stopNeuralSpeech();
    setIsSpeaking(false);
    if (listening && recognitionRef.current) {
      recognitionRef.current.stop();
      setListening(false);
      return;
    }
    await startSpeechCapture();
  }

  async function hangUp() {
    stopNeuralSpeech();
    if (recognitionRef.current) {
      try { recognitionRef.current.stop(); } catch {}
    }
    setListening(false);
    setIsSpeaking(false);
    if (callId) {
      await apiFetch('/api/voice-call/end', {
        method: 'POST',
        body: JSON.stringify({ call_id: callId, duration_seconds: seconds }),
      }).catch(() => {});
    }
    setCallState('ended');
  }

  function handleLanguageSwitch(newCode) {
    setCallLang(newCode);
    if (onLangChange) onLangChange(newCode);
    if (callState === 'connected') {
      sendTurn({ digit: '0', overrideLang: newCode });
    }
  }

  const formattedTime = `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;

  return (
    <div
      dir={isRtlLanguage(callLang) ? 'rtl' : 'ltr'}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-2 sm:p-4 backdrop-blur-sm"
    >
      <div className="relative max-h-[95vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-emerald-500/30 bg-slate-900 text-white shadow-2xl">
        <button
          onClick={() => {
            if (callState === 'connected') hangUp();
            onClose();
          }}
          className="absolute right-3 top-3 rounded-full bg-white/15 p-2 text-white hover:bg-white/25"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Toll-Free Helpline Header */}
        <div className="bg-gradient-to-br from-emerald-800 via-emerald-700 to-teal-800 px-5 py-5 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-3.5 py-1 text-xs font-black text-slate-950 shadow">
            <PhoneCall className="h-3.5 w-3.5" /> {getCallT(callLang, 'badge')} • {TOLL_FREE_NUMBER}
          </div>
          <h3 className="mt-2 text-lg sm:text-xl font-extrabold">{getCallT(callLang, 'title')}</h3>
          <p className="mt-0.5 text-xs text-emerald-100">{getCallT(callLang, 'sub')}</p>
        </div>

        <div className="p-4 sm:p-6 space-y-4">
          {callError && (
            <div className="flex items-start gap-2 rounded-xl border border-amber-400/60 bg-amber-950/70 px-3.5 py-2.5 text-xs text-amber-200">
              <AlertTriangle className="h-4 w-4 shrink-0 text-amber-400 mt-0.5" />
              <span>{callError}</span>
            </div>
          )}

          {/* IDLE / PRE-CALL */}
          {(callState === 'idle' || callState === 'ended') && (
            <>
              {callState === 'ended' && (
                <div className="flex items-center justify-between rounded-xl border border-emerald-500/40 bg-emerald-950/60 px-4 py-3 text-xs text-emerald-200">
                  <span className="flex items-center gap-2 font-bold">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" /> Call Ended ({formattedTime}) — Actions Saved!
                  </span>
                  <button onClick={() => setCallState('idle')} className="font-bold text-white underline">
                    Call Again
                  </button>
                </div>
              )}

              {/* ALL 22 Scheduled Indian Languages + English Tappable Grid */}
              <div>
                <div className="mb-2 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-emerald-300">
                  <span>{getCallT(callLang, 'step1')}</span>
                  <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] text-emerald-200">
                    Selected: {langMeta.native}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-4 max-h-48 overflow-y-auto pr-1">
                  {allLangs.map((lt) => (
                    <button
                      key={lt.code}
                      onClick={() => handleLanguageSwitch(lt.code)}
                      className={`rounded-xl border px-2 py-2 text-center transition ${
                        callLang === lt.code
                          ? 'border-amber-300 bg-emerald-600 text-white shadow-lg ring-2 ring-amber-400/70'
                          : 'border-slate-700 bg-slate-800/80 text-slate-200 hover:border-emerald-500/50'
                      }`}
                    >
                      <div className="text-xs font-extrabold leading-tight">{lt.native}</div>
                      <div className="text-[10px] opacity-80 truncate">{lt.name}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Giant One-Tap Free In-Browser Voice Call Button */}
              <button
                onClick={startCall}
                className="flex w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-green-600 py-4 text-base font-black text-white shadow-xl transition active:scale-95 hover:from-emerald-400 hover:to-green-500"
              >
                <Phone className="h-5 w-5 animate-bounce" />
                {getCallT(callLang, 'connectBtn')} ({langMeta.native})
              </button>

              {/* Option 2: Free Instant Callback to Farmer's Mobile Phone */}
              <form
                onSubmit={handleRequestFreeCallback}
                className="rounded-2xl border border-emerald-500/30 bg-slate-800/80 p-3.5 space-y-2"
              >
                <div className="flex items-center gap-2 text-xs font-bold text-amber-300">
                  <PhoneIncoming className="h-4 w-4" />
                  {getCallT(callLang, 'callbackTitle')}
                </div>
                <div className="flex gap-2">
                  <input
                    type="tel"
                    value={callbackPhone}
                    onChange={(e) => setCallbackPhone(e.target.value)}
                    placeholder="10-digit Farmer Mobile Number"
                    className="flex-1 rounded-xl border border-slate-600 bg-slate-900 px-3 py-2 text-xs font-mono font-bold text-white focus:border-emerald-400 focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={busy}
                    className="rounded-xl bg-amber-400 px-4 py-2 text-xs font-black text-slate-950 hover:bg-amber-300 disabled:opacity-50"
                  >
                    {getCallT(callLang, 'callbackBtn')}
                  </button>
                </div>
              </form>

              {/* Option 3: Direct Phone Dialer + Govt Kisan Helpline + Carrier Webhook Readiness */}
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <a
                  href={`tel:${TOLL_FREE_NUMBER.replace(/-/g, '')}`}
                  className="flex items-center justify-between rounded-xl border border-emerald-500/30 bg-slate-800/70 px-3.5 py-2.5 text-xs hover:bg-slate-800"
                >
                  <span className="text-slate-300 font-semibold">{getCallT(callLang, 'directDial')}:</span>
                  <span className="font-mono font-black text-amber-300">📞 {TOLL_FREE_NUMBER}</span>
                </a>
                <a
                  href={`tel:${GOVT_KISAN_NUMBER.replace(/-/g, '')}`}
                  className="flex items-center justify-between rounded-xl border border-sky-500/30 bg-slate-800/70 px-3.5 py-2.5 text-xs hover:bg-slate-800"
                >
                  <span className="text-slate-300 font-semibold">{getCallT(callLang, 'govtHelpline')}:</span>
                  <span className="font-mono font-black text-sky-300">🇮🇳 {GOVT_KISAN_NUMBER}</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-800 bg-slate-950/60 px-3.5 py-2 text-[11px] text-slate-400">
                <span className="flex items-center gap-1.5">
                  <Radio className="h-3.5 w-3.5 text-emerald-400" />
                  PSTN Carrier Webhooks Ready: <strong className="text-emerald-300">Twilio TwiML</strong> &amp; <strong className="text-emerald-300">Exotel/Knowlarity 1800</strong>
                </span>
                <span className="font-mono text-[10px] text-emerald-400">
                  {callInfo?.twilio_pstn_ready || callInfo?.exotel_pstn_ready ? 'PSTN LIVE' : 'FREE WEB + SANDBOX READY'}
                </span>
              </div>

              {callHistory.length > 0 && (
                <div className="rounded-xl border border-slate-800 bg-slate-800/50 p-3">
                  <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-bold uppercase text-slate-400">
                    <History className="h-3.5 w-3.5" /> Recent Toll-Free Calls
                  </div>
                  <div className="space-y-1 text-xs text-slate-300">
                    {callHistory.slice(0, 3).map((c) => (
                      <div key={c.id} className="flex justify-between">
                        <span>Call #{c.id} ({c.language.toUpperCase()}) • {c.last_ivr_action}</span>
                        <span className="font-mono text-emerald-400">{c.duration_seconds}s</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}

          {/* INCOMING FREE CALLBACK RING SCREEN */}
          {callState === 'incoming_callback' && (
            <div className="py-10 text-center space-y-5">
              <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-emerald-500/20 ring-8 ring-emerald-500/15 animate-bounce">
                <PhoneIncoming className="h-12 w-12 text-emerald-400" />
              </div>
              <div>
                <div className="text-xs font-black uppercase tracking-widest text-amber-300">
                  INCOMING FREE TOLL-FREE CALLBACK
                </div>
                <div className="mt-1 font-mono text-2xl font-black text-white">{TOLL_FREE_NUMBER}</div>
                <div className="mt-1 text-xs text-emerald-300">
                  MandiDirect Kisan AI ({langMeta.native} — {langMeta.name}) calling +91 {callbackPhone}
                </div>
              </div>
              <div className="flex items-center justify-center gap-4">
                <button
                  onClick={answerIncomingCallback}
                  className="flex items-center gap-2 rounded-full bg-emerald-500 px-8 py-4 text-sm font-black text-white shadow-xl hover:bg-emerald-400"
                >
                  <PhoneCall className="h-5 w-5" /> Answer Free Call
                </button>
                <button
                  onClick={() => setCallState('idle')}
                  className="flex items-center gap-2 rounded-full bg-rose-600 px-6 py-4 text-sm font-bold text-white hover:bg-rose-700"
                >
                  <PhoneOff className="h-5 w-5" /> Decline
                </button>
              </div>
            </div>
          )}

          {/* RINGING */}
          {callState === 'ringing' && (
            <div className="py-12 text-center space-y-4">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500/20 ring-8 ring-emerald-500/10 animate-pulse">
                <PhoneCall className="h-10 w-10 text-emerald-400" />
              </div>
              <div className="text-lg font-extrabold">Connecting Free Call ({TOLL_FREE_NUMBER})...</div>
              <div className="text-xs text-emerald-300">Preparing {langMeta.native} ({langMeta.name}) AI Helper</div>
            </div>
          )}

          {/* ACTIVE LIVE CALL */}
          {callState === 'connected' && (
            <div className="space-y-4">
              {/* Status Strip */}
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-slate-800/90 px-4 py-3 border border-slate-700">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-3 w-3 relative">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-500" />
                  </span>
                  <div>
                    <div className="text-xs font-extrabold text-emerald-400">
                      {listening ? 'LISTENING...' : isSpeaking ? 'AI SPEAKING...' : busy ? 'DOING IT FOR YOU...' : `LIVE • ${TOLL_FREE_NUMBER}`}
                    </div>
                    <div className="font-mono text-sm font-bold text-white">{formattedTime}</div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <label className="flex cursor-pointer items-center gap-1.5 rounded-lg bg-slate-900 px-2.5 py-1.5 text-[11px] font-bold text-slate-200 border border-slate-700">
                    <input
                      type="checkbox"
                      checked={autoListen}
                      onChange={(e) => setAutoListen(e.target.checked)}
                      className="accent-emerald-500"
                    />
                    Hands-Free
                  </label>
                  <select
                    value={callLang}
                    onChange={(e) => handleLanguageSwitch(e.target.value)}
                    className="rounded-lg border border-emerald-500/40 bg-slate-900 px-2 py-1.5 text-xs font-bold text-emerald-300"
                  >
                    {allLangs.map((l) => (
                      <option key={l.code} value={l.code}>{l.native} ({l.name})</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Live "DONE FOR YOU" Action Card */}
              {actionCard && (
                <div
                  className={`rounded-2xl border-2 p-3.5 text-xs shadow-lg ${
                    actionCard.type === 'SCAM_CHECK'
                      ? 'border-rose-400 bg-rose-950/80 text-rose-100'
                      : actionCard.type === 'SELL_ADVISOR'
                      ? 'border-amber-400 bg-amber-950/70 text-amber-100'
                      : 'border-emerald-400 bg-emerald-950/80 text-emerald-100'
                  }`}
                >
                  <div className="flex items-center gap-2 font-black text-sm">
                    {actionCard.type === 'SCAM_CHECK' ? (
                      <ShieldAlert className="h-4 w-4 text-rose-400" />
                    ) : (
                      <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                    )}
                    {actionCard.title}
                  </div>
                  <div className="mt-1 opacity-90">{actionCard.detail}</div>
                </div>
              )}

              {/* Live Captions + Replay Audio Button */}
              <div className="rounded-2xl border border-emerald-500/30 bg-slate-950/90 p-4">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold text-amber-300">
                    {lastUserSpeech ? `🎙️ ${lastUserSpeech}` : `🤖 AI (${langMeta.native})`}
                  </span>
                  <button
                    type="button"
                    onClick={() => speakOutLoud(liveCaption, langMeta.speech_code)}
                    className="flex items-center gap-1 rounded-lg bg-emerald-700/80 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-emerald-600"
                  >
                    <Volume2 className="h-3.5 w-3.5" /> {getCallT(callLang, 'hearVoice')}
                  </button>
                </div>
                <div className="max-h-36 overflow-y-auto whitespace-pre-line text-sm leading-relaxed text-slate-100">
                  {busy ? (
                    <span className="flex items-center gap-2 text-emerald-300 font-bold">
                      <Sparkles className="h-4 w-4 animate-spin" /> Processing in {langMeta.native}...
                    </span>
                  ) : (
                    liveCaption
                  )}
                </div>
              </div>

              {/* Dynamic Localized Guided Reply Chips */}
              {suggestedReplies.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {suggestedReplies.map((sr) => (
                    <button
                      key={sr.label}
                      disabled={busy}
                      onClick={() => sendTurn({ spoken_input: sr.text })}
                      className="rounded-xl border border-emerald-500/40 bg-emerald-900/50 px-3 py-2 text-xs font-bold text-emerald-100 active:bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50"
                    >
                      {sr.label}
                    </button>
                  ))}
                </div>
              )}

              {/* Giant Speak Button */}
              <button
                onClick={handleMicSpeak}
                className={`flex w-full items-center justify-center gap-2.5 rounded-2xl py-3.5 text-sm font-extrabold shadow-lg transition ${
                  listening
                    ? 'bg-amber-400 text-slate-950 animate-pulse'
                    : 'bg-emerald-600 text-white active:scale-95 hover:bg-emerald-500'
                }`}
              >
                {listening ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
                {listening
                  ? `${getCallT(callLang, 'listening')} ${langMeta.native}...`
                  : `${getCallT(callLang, 'tapSpeak')} ${langMeta.native}`}
              </button>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!manualText.trim()) return;
                  sendTurn({ spoken_input: manualText.trim() });
                  setManualText('');
                }}
                className="flex gap-2"
              >
                <input
                  value={manualText}
                  onChange={(e) => setManualText(e.target.value)}
                  placeholder={`Speak or type in ${langMeta.native} (any of 22 languages)...`}
                  className="flex-1 rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-xs text-white placeholder-slate-400 focus:border-emerald-400 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={busy}
                  className="rounded-xl bg-emerald-600 px-3.5 py-2 text-white hover:bg-emerald-500"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>

              {/* Localized Keypad IVR 1-6 */}
              <div className="grid grid-cols-2 gap-2">
                {IVR_KEYS.map((btn) => (
                  <button
                    key={btn.key}
                    disabled={busy}
                    onClick={() => sendTurn({ digit: btn.key })}
                    className="flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800 px-2.5 py-2.5 text-left transition active:bg-emerald-700 hover:border-emerald-400 disabled:opacity-50"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-emerald-600 font-mono text-xs font-black text-white">
                      {btn.key}
                    </span>
                    <span className="text-xs font-bold leading-tight text-slate-100">
                      {btn.emoji} {getCallT(callLang, `ivr.${btn.key}`)}
                    </span>
                  </button>
                ))}
              </div>

              {/* Controls */}
              <div className="flex items-center justify-center gap-4 pt-1">
                <button
                  onClick={() => {
                    const next = !speakerOn;
                    setSpeakerOn(next);
                    if (!next) stopNeuralSpeech();
                  }}
                  className={`flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold ${
                    speakerOn ? 'bg-slate-700 text-white' : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  {speakerOn ? <Volume2 className="h-4 w-4 text-emerald-400" /> : <VolumeX className="h-4 w-4" />}
                  {speakerOn ? 'Speaker ON' : 'Muted'}
                </button>
                <button
                  onClick={hangUp}
                  className="flex items-center gap-2 rounded-full bg-rose-600 px-6 py-2.5 text-xs font-extrabold text-white shadow-lg hover:bg-rose-700"
                >
                  <PhoneOff className="h-4 w-4" /> {getCallT(callLang, 'endCall')}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ==============================================================================
// SECTION: App.jsx
// ==============================================================================
const HERO_SLIDES = [
  {
    eyebrow: 'GRAINS • DIRECT FARMER EXCHANGE',
    title: 'DIRECT FARMER-TO-MARKET LIVE BIDDING',
    desc: 'Zero middlemen and ₹0 registration forever. List your harvest in seconds and let verified buyers compete for the highest price.',
  },
  {
    eyebrow: `TOLL-FREE ${TOLL_FREE_NUMBER} • 22 LANGUAGES`,
    title: 'VOICE CALL HELPER FOR EVERY FARMER',
    desc: 'No typing needed. Speak in Kannada, Hindi, Tamil, Telugu, Marathi or any of the 22 Indian languages — our AI guides and acts for you.',
  },
  {
    eyebrow: 'MARKET INTELLIGENCE • FRAUD SHIELD',
    title: 'PAST, PRESENT & FUTURE PRICE PREDICTIONS',
    desc: 'Know whether to sell today or wait for peak rates with XGBoost forecasts and protect your harvest from middleman scams.',
  },
];

const SECTION_META = {
  simple: {
    heading: 'FARMER HOME',
    leftTitle: 'Simple Direct Selling',
    leftSub: 'Built for Every Local Farmer',
    body: 'Choose your crop by picture, hear prices and buyer offers read aloud in your language, check if a trader is offering a fair rate, or call our free 22-language voice helper anytime.',
  },
  bidding: {
    heading: 'LIVE BIDDING FLOOR',
    leftTitle: 'Transparent Price Discovery',
    leftSub: 'Real-Time Buyer Competition',
    body: 'Watch verified wholesalers and retailers bid competitively on fresh harvests in real time — compared directly against local APMC mandi benchmarks with zero commission-agent fees.',
  },
  buyer_space: {
    heading: 'BUYER PROCUREMENT',
    leftTitle: 'Assess, Approve & Buy',
    leftSub: 'Exclusive Verified Buyer Desk',
    body: 'Inspect crop quality scores, complete your 4-point buyer assessment checklist, and directly accept and settle verified farm lots through your HMAC-protected Buyer Prepaid Wallet.',
  },
  intel: {
    heading: 'MARKET INTELLIGENCE',
    leftTitle: 'Past, Present & Future',
    leftSub: 'XGBoost Price Forecasting',
    body: 'Track 30-day historical APMC trends, compare live direct bidding premiums today, and preview 7, 14, or 30-day predicted peak selling dates with net-profit transport maps.',
  },
  scams: {
    heading: 'FARMER SCAM SHIELD',
    leftTitle: 'Stop Market Fraud',
    leftSub: '24/7 AI Protection Radar',
    body: 'Verify any outside middleman price quote or WhatsApp message against live Agmarknet prices, detect UPI QR or cheque-bounce traps instantly, and alert nearby farmers.',
  },
  store: {
    heading: 'TOOLS & REWARDS',
    leftTitle: 'Company-Sponsored Deals',
    leftSub: 'Redeem Free Loyalty Points',
    body: 'Earn loyalty points on free signup, crop listings, AI quality grading, and completed sales — redeem 1 point = ₹1 extra discount on verified seeds, fertilizers, and farm equipment.',
  },
  wallet: {
    heading: 'BUYER PREPAID WALLET',
    leftTitle: 'Instant Verified Settlement',
    leftSub: 'HMAC-SHA256 Protected Ledger',
    body: 'Optional funding until settlement. Add funds via sandbox UPI, Card, or NetBanking, settle accepted farmer bids instantly with verifiable digital receipts, and manage eligible refunds.',
  },
  admin: {
    heading: 'ADMIN GOVERNANCE',
    leftTitle: 'Platform Control Center',
    leftSub: 'Users, Lots, Bids & Audits',
    body: 'Monitor total GMV settled, verify farmers and buyers, moderate active crop listings, audit prepaid wallet pools, and process transparent dispute refunds.',
  },
  doctor: {
    heading: 'CROP DOCTOR & GOVT MSP',
    leftTitle: 'AI Leaf Doctor & Subsidies',
    leftSub: '22-Language Voice Remedy + MSP Guardrail',
    body: 'Snap a crop or leaf photo for instant AI disease detection spoken aloud in your language, verify bids against official 2025-26 Government MSP, and discover Karnataka & Central farmer subsidies.',
  },
};

export default function App() {
  const [user, setUser] = useState(null);
  const [languages, setLanguages] = useState(ALL_22_LANGUAGES_FALLBACK);
  const [demoAccounts, setDemoAccounts] = useState([]);
  const [lang, setLang] = useState('en');
  const [simpleMode, setSimpleMode] = useState(true);
  const [activeTab, setActiveTab] = useState('bidding');
  const [heroSlide, setHeroSlide] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [listings, setListings] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [showNotifs, setShowNotifs] = useState(false);
  const [showAuth, setShowAuth] = useState(false);
  const [voiceOpen, setVoiceOpen] = useState(false);
  const [traceReceipt, setTraceReceipt] = useState('');
  const [standaloneTrace, setStandaloneTrace] = useState(() => {
    try {
      return new URLSearchParams(window.location.search).get('trace') || '';
    } catch {
      return '';
    }
  });
  const [callOpen, setCallOpen] = useState(false);
  const [flashedListingId, setFlashedListingId] = useState(null);
  const [toast, setToast] = useState(null);
  const [wsConnected, setWsConnected] = useState(false);

  const pushToast = useCallback((message, type = 'info') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4500);
  }, []);

  const fetchListings = useCallback(async () => {
    try {
      const res = await apiFetch('/api/listings');
      setListings(res.listings || []);
    } catch {
      // backend might be booting
    }
  }, []);

  const fetchMeAndNotifs = useCallback(async () => {
    if (!getStoredToken()) return;
    try {
      const [me, notifs] = await Promise.all([apiFetch('/api/auth/me'), apiFetch('/api/notifications')]);
      setUser(me.user);
      setNotifications(notifs.notifications || []);
    } catch {
      setStoredToken('');
      setUser(null);
    }
  }, []);

  useEffect(() => {
    apiFetch('/api/languages')
      .then((res) => {
        if (res.languages?.length) setLanguages(res.languages);
      })
      .catch(() => {});
    apiFetch('/api/auth/demo-accounts').then((res) => setDemoAccounts(res.accounts || [])).catch(() => {});

    if (getStoredToken()) {
      fetchMeAndNotifs().then(() => fetchListings());
    } else {
      apiFetch('/api/auth/demo-login', {
        method: 'POST',
        body: JSON.stringify({ phone: '9876543210' }),
      })
        .then((res) => {
          setStoredToken(res.token);
          setUser(res.user);
          fetchMeAndNotifs();
          fetchListings();
        })
        .catch(() => setShowAuth(true));
    }
  }, [fetchListings, fetchMeAndNotifs]);

  // Auto-rotate hero slides smoothly every 7s
  useEffect(() => {
    const id = setInterval(() => setHeroSlide((s) => (s + 1) % HERO_SLIDES.length), 7000);
    return () => clearInterval(id);
  }, []);

  // Real-time Socket.IO subscription
  useEffect(() => {
    const onConnect = () => setWsConnected(true);
    const onDisconnect = () => setWsConnected(false);
    const onBidPlaced = (payload) => {
      if (payload?.listing) {
        setListings((prev) => prev.map((l) => (l.id === payload.listing.id ? payload.listing : l)));
        setFlashedListingId(payload.listing.id);
        setTimeout(() => setFlashedListingId(null), 1800);
        fetchMeAndNotifs();
      }
    };
    const onBidAccepted = (payload) => {
      if (payload?.listing) {
        setListings((prev) => prev.map((l) => (l.id === payload.listing.id ? payload.listing : l)));
        pushToast(`Auction Closed! ${payload.listing.crop_name} sold for ${formatINR(payload.total_amount)}`, 'success');
        fetchMeAndNotifs();
      }
    };
    const onListingCreated = (listing) => {
      setListings((prev) => [listing, ...prev.filter((l) => l.id !== listing.id)]);
    };

    socket.on('connect', onConnect);
    socket.on('disconnect', onDisconnect);
    socket.on('bid_placed', onBidPlaced);
    socket.on('bid_accepted', onBidAccepted);
    socket.on('listing_created', onListingCreated);
    setWsConnected(socket.connected);

    return () => {
      socket.off('connect', onConnect);
      socket.off('disconnect', onDisconnect);
      socket.off('bid_placed', onBidPlaced);
      socket.off('bid_accepted', onBidAccepted);
      socket.off('listing_created', onListingCreated);
    };
  }, [fetchMeAndNotifs, pushToast]);

  const unreadCount = notifications.filter((n) => !n.is_read).length;

  async function handleReadAllNotifs() {
    setShowNotifs((v) => !v);
    if (unreadCount > 0) {
      await apiFetch('/api/notifications/read-all', { method: 'POST' }).catch(() => {});
      setNotifications((prev) => prev.map((n) => ({ ...n, is_read: true })));
    }
  }

  function handleAuthSuccess(loggedUser, message) {
    setUser(loggedUser);
    setShowAuth(false);
    setMobileMenuOpen(false);
    if (loggedUser.role === 'farmer') {
      setSimpleMode(true);
      setActiveTab('bidding');
    } else if (loggedUser.role === 'buyer') {
      setSimpleMode(false);
      setActiveTab('buyer_space');
    } else if (loggedUser.role === 'admin') {
      setSimpleMode(false);
      setActiveTab('admin');
    }
    pushToast(message, 'success');
    fetchMeAndNotifs();
    fetchListings();
  }

  function scrollToWorkspace() {
    const el = document.getElementById('workspace-section');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function navigateTo(tabId, useSimple = false) {
    setSimpleMode(useSimple);
    if (tabId) setActiveTab(tabId);
    setMobileMenuOpen(false);
    setTimeout(scrollToWorkspace, 50);
  }

  const showSimpleFarmer = simpleMode && user?.role === 'farmer';

  // Split symmetrical desktop navbar links around the centered square green emblem (just like the reference photo!)
  const leftNav =
    user?.role === 'buyer'
      ? [
          { id: 'buyer_space', label: 'ASSESS & BUY', active: activeTab === 'buyer_space', onClick: () => navigateTo('buyer_space', false) },
          { id: 'bidding', label: 'LIVE BIDS', active: activeTab === 'bidding', onClick: () => navigateTo('bidding', false) },
          { id: 'intel', label: 'AI RATES', active: activeTab === 'intel', onClick: () => navigateTo('intel', false) },
        ]
      : user?.role === 'admin'
      ? [
          { id: 'admin', label: 'ADMIN CENTER', active: activeTab === 'admin', onClick: () => navigateTo('admin', false) },
          { id: 'bidding', label: 'FARMER SECTION', active: activeTab === 'bidding' || activeTab === 'store', onClick: () => navigateTo('bidding', false) },
          { id: 'buyer_space', label: 'BUYER SECTION', active: activeTab === 'buyer_space' || activeTab === 'wallet', onClick: () => navigateTo('buyer_space', false) },
        ]
      : [
          { id: 'home', label: 'HOME', active: showSimpleFarmer, onClick: () => navigateTo('bidding', true) },
          { id: 'bidding', label: 'MY CROPS', active: !showSimpleFarmer && activeTab === 'bidding', onClick: () => navigateTo('bidding', false) },
          { id: 'intel', label: 'AI RATES', active: !showSimpleFarmer && activeTab === 'intel', onClick: () => navigateTo('intel', false) },
        ];

  const rightNav =
    user?.role === 'buyer'
      ? [
          { id: 'wallet', label: 'WALLET', active: activeTab === 'wallet', onClick: () => navigateTo('wallet', false) },
          { id: 'call', label: 'CALL AI', active: false, onClick: () => setCallOpen(true) },
          { id: 'account', label: 'ACCOUNT', active: false, onClick: () => setShowAuth(true) },
        ]
      : user?.role === 'admin'
      ? [
          { id: 'wallet', label: 'BUYER WALLETS', active: activeTab === 'wallet', onClick: () => navigateTo('wallet', false) },
          { id: 'store', label: 'FARMER TOOLS', active: activeTab === 'store', onClick: () => navigateTo('store', false) },
          { id: 'scams', label: 'SCAM RADAR', active: activeTab === 'scams', onClick: () => navigateTo('scams', false) },
        ]
      : [
          { id: 'scams', label: 'SCAM SHIELD', active: !showSimpleFarmer && activeTab === 'scams', onClick: () => navigateTo('scams', false) },
          { id: 'store', label: 'TOOLS', active: !showSimpleFarmer && activeTab === 'store', onClick: () => navigateTo('store', false) },
          { id: 'call', label: 'CALL 1800', active: false, onClick: () => setCallOpen(true) },
        ];

  const currentSectionKey = showSimpleFarmer ? 'simple' : activeTab;
  const secMeta = SECTION_META[currentSectionKey] || SECTION_META.bidding;
  const slide = HERO_SLIDES[heroSlide];

  // Public scannable QR Farm-to-Fork Traceability Passport landing page (/?trace=RECEIPT)
  if (standaloneTrace) {
    return (
      <TraceabilityModal
        receiptNumber={standaloneTrace}
        standalone
        onClose={() => {
          setStandaloneTrace('');
          try {
            const url = new URL(window.location.href);
            url.searchParams.delete('trace');
            window.history.replaceState({}, '', url.toString());
          } catch {}
        }}
        onToast={pushToast}
      />
    );
  }

  return (
    <div dir={isRtlLanguage(lang) ? 'rtl' : 'ltr'} className="min-h-screen bg-white text-slate-900 pb-24 md:pb-12">
      {/* ==================== TOP TRANSLUCENT HARVEST-BROWN NAVBAR + GOLDEN WHEAT HERO ==================== */}
      <div className="harvest-hero-bg relative text-white">
        {/* Top Navigation Bar (Matches Reference Photo: Dark Harvest Brown + Centered Green/Gold Square Logo) */}
        <header className="sticky top-0 z-30 bg-[#3b2109]/92 border-b border-[#e0a422]/25 backdrop-blur-md">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2.5 sm:py-3">
            {/* Desktop Left Split Links */}
            <nav className="hidden md:flex items-center gap-7 flex-1 justify-end pr-8">
              {leftNav.map((item) => (
                <button
                  key={item.id}
                  onClick={item.onClick}
                  className={`text-[11px] font-bold tracking-[0.16em] uppercase transition ${
                    item.active ? 'text-[#e0a422]' : 'text-white/90 hover:text-[#e0a422]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            {/* Centered Forest-Green Square Emblem with Gold Border (Left on Mobile just like iPhone in photo!) */}
            <button
              onClick={() => navigateTo(user?.role === 'buyer' ? 'buyer_space' : 'bidding', user?.role === 'farmer')}
              className="flex items-center gap-2.5 group"
              title="MandiDirect Home"
            >
              <div className="flex h-10 w-10 items-center justify-center bg-[#146c2e] border-2 border-[#e0a422] shadow-md transition group-hover:scale-105">
                <span className="font-display text-2xl font-bold text-white leading-none">M</span>
              </div>
              <div className="md:hidden text-left">
                <div className="font-display text-sm font-bold tracking-wider text-white">MANDIDIRECT</div>
                <div className="text-[10px] text-[#f2ca6b] font-semibold">
                  {user ? `${user.name} • ${user.role.toUpperCase()}` : 'Direct Farmer Exchange'}
                </div>
              </div>
            </button>

            {/* Desktop Right Split Links + Compact Utility Controls */}
            <div className="hidden md:flex items-center gap-6 flex-1 pl-8 justify-between">
              <nav className="flex items-center gap-7">
                {rightNav.map((item) => (
                  <button
                    key={item.id}
                    onClick={item.onClick}
                    className={`text-[11px] font-bold tracking-[0.16em] uppercase transition ${
                      item.active ? 'text-[#e0a422]' : 'text-white/90 hover:text-[#e0a422]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </nav>

              <div className="flex items-center gap-2">
                {/* 22-Language Selector */}
                <div className="relative flex items-center">
                  <Globe className="pointer-events-none absolute left-2 h-3.5 w-3.5 text-[#e0a422]" />
                  <select
                    value={lang}
                    onChange={(e) => setLang(e.target.value)}
                    title="22 Scheduled Indian Languages"
                    className="max-w-[115px] rounded border border-[#e0a422]/40 bg-[#2a1605]/90 py-1 pl-7 pr-1.5 text-[11px] font-semibold text-white focus:border-[#e0a422] focus:outline-none"
                  >
                    {languages.map((l) => (
                      <option key={l.code} value={l.code} className="bg-[#2a1605] text-white">
                        {l.native} ({l.name})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Notifications Bell */}
                <div className="relative">
                  <button
                    onClick={handleReadAllNotifs}
                    className="relative rounded border border-[#e0a422]/30 bg-[#2a1605]/70 p-1.5 text-white/90 hover:text-[#e0a422]"
                  >
                    <Bell className="h-3.5 w-3.5" />
                    {unreadCount > 0 && (
                      <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-rose-600 text-[9px] font-bold text-white">
                        {unreadCount}
                      </span>
                    )}
                  </button>
                  {showNotifs && (
                    <div className="absolute right-0 mt-2 w-80 rounded-lg border border-amber-200 bg-white p-3 text-slate-800 shadow-2xl z-50">
                      <div className="mb-2 flex items-center justify-between text-xs font-bold text-slate-800">
                        <span>Live Alerts &amp; Notifications</span>
                        <button onClick={() => setShowNotifs(false)} className="text-slate-400">Close</button>
                      </div>
                      <div className="max-h-72 space-y-2 overflow-y-auto">
                        {notifications.length === 0 ? (
                          <div className="py-4 text-center text-xs text-slate-400">No alerts yet.</div>
                        ) : (
                          notifications.map((n) => (
                            <div key={n.id} className="rounded bg-amber-50/70 p-2.5 text-xs border border-amber-100">
                              <div className="font-bold text-slate-900">{n.title}</div>
                              <div className="text-slate-600">{n.message}</div>
                            </div>
                          ))
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* Account Switcher Pill */}
                <button
                  onClick={() => setShowAuth(true)}
                  className="flex items-center gap-1.5 rounded border border-[#e0a422]/60 bg-[#146c2e] px-2.5 py-1 text-[11px] font-bold text-white hover:bg-[#198238]"
                >
                  <UserCheck className="h-3.5 w-3.5 text-[#f2ca6b]" />
                  <span className="max-w-[90px] truncate">{user ? user.name.split(' ')[0] : 'Login'}</span>
                </button>
              </div>
            </div>

            {/* Mobile Right Controls: Language Picker + Iconic Forest-Green Square Hamburger Button (Matches iPhone in Photo!) */}
            <div className="flex md:hidden items-center gap-2">
              <select
                value={lang}
                onChange={(e) => setLang(e.target.value)}
                className="max-w-[84px] rounded border border-[#e0a422]/50 bg-[#2a1605]/90 px-1.5 py-1.5 text-xs font-bold text-white"
              >
                {languages.map((l) => (
                  <option key={l.code} value={l.code} className="bg-[#2a1605] text-white">
                    {l.native}
                  </option>
                ))}
              </select>
              <button
                onClick={() => setMobileMenuOpen((v) => !v)}
                aria-label="Open Navigation Menu"
                className="flex h-10 w-10 items-center justify-center bg-[#146c2e] border border-[#e0a422]/70 text-[#f2ca6b] shadow"
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {/* Mobile Dropdown Drawer */}
          {mobileMenuOpen && (
            <div className="md:hidden border-t border-[#e0a422]/30 bg-[#2a1605]/98 px-4 py-4 space-y-2">
              {[...leftNav, ...rightNav].map((item) => (
                <button
                  key={item.id}
                  onClick={item.onClick}
                  className={`block w-full rounded px-3 py-2.5 text-left text-xs font-bold tracking-[0.14em] uppercase ${
                    item.active ? 'bg-[#146c2e] text-[#f2ca6b]' : 'text-white/90 hover:bg-white/10'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <div className="pt-2 border-t border-white/10 flex gap-2">
                <button
                  onClick={() => { setMobileMenuOpen(false); setShowAuth(true); }}
                  className="flex-1 rounded bg-[#d48f08] py-2.5 text-xs font-extrabold text-slate-950"
                >
                  Switch Role / OTP Login ({user?.role?.toUpperCase() || 'GUEST'})
                </button>
                {user && (
                  <button
                    onClick={() => { setStoredToken(''); setUser(null); setMobileMenuOpen(false); setShowAuth(true); }}
                    className="rounded border border-white/25 px-3 py-2.5 text-xs font-bold text-white"
                  >
                    <LogOut className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          )}
        </header>

        {/* ==================== HERO CENTERPIECE (EXACT REFERENCE PHOTO LAYOUT) ==================== */}
        <section className="mx-auto max-w-5xl px-4 pt-8 pb-8 sm:pt-14 sm:pb-12">
          {/* Centered Translucent Olive-Gold Showcase Card */}
          <div className="mx-auto max-w-2xl bg-[#6c5a0d]/78 border border-[#e0a422]/30 px-5 py-7 sm:px-10 sm:py-9 text-center shadow-2xl backdrop-blur-[2px]">
            <div className="inline-block border-b border-[#e0a422]/80 pb-1 text-[11px] font-bold tracking-[0.22em] uppercase text-[#f4cf72]">
              {slide.eyebrow}
            </div>
            <h1 className="mt-4 font-display text-xl sm:text-3xl font-semibold tracking-[0.08em] uppercase text-white leading-snug">
              {slide.title}
            </h1>
            <p className="mx-auto mt-3 max-w-xl text-xs sm:text-sm leading-relaxed text-amber-50/95">
              {slide.desc}
            </p>

            {/* 3 Pill Carousel Dots (Matches Photo: Active Gold, Inactive White) */}
            <div className="mt-6 flex items-center justify-center gap-2.5">
              {HERO_SLIDES.map((_, idx) => (
                <button
                  key={idx}
                  aria-label={`Slide ${idx + 1}`}
                  onClick={() => setHeroSlide(idx)}
                  className={`h-1.5 rounded-full transition-all ${
                    heroSlide === idx ? 'w-7 bg-[#e0a422]' : 'w-5 bg-white/80 hover:bg-white'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* 3 Alternating Translucent Feature Cards: FOREST GREEN -> GOLDEN AMBER -> FOREST GREEN */}
          <div className="mt-7 grid gap-4 md:grid-cols-3">
            {/* Card 1: Forest Green */}
            <button
              onClick={() =>
                user?.role === 'buyer' ? navigateTo('buyer_space', false) : navigateTo('bidding', user?.role === 'farmer')
              }
              className="bg-[#146c2e]/88 hover:bg-[#146c2e] border border-emerald-300/20 p-5 text-left text-white shadow-xl transition hover:-translate-y-0.5"
            >
              <div className="font-display text-sm font-bold tracking-[0.12em] uppercase text-white">
                {user?.role === 'buyer' ? 'BUYER ASSESS & BUY' : 'SELL CROP FREE (₹0)'}
              </div>
              <p className="mt-2 text-xs leading-relaxed text-emerald-50/95">
                {user?.role === 'buyer'
                  ? 'Inspect quality scores, approve farmer lots & buy directly with verified Prepaid Wallet.'
                  : 'List your produce in 10 seconds with zero fees & receive competing offers directly from verified buyers.'}
              </p>
            </button>

            {/* Card 2: Golden Amber (Center Highlight — Exact Photo Match!) */}
            <button
              onClick={() => setCallOpen(true)}
              className="bg-[#d48f08]/92 hover:bg-[#c58206] border border-amber-200/30 p-5 text-left text-white shadow-xl transition hover:-translate-y-0.5"
            >
              <div className="font-display text-sm font-bold tracking-[0.12em] uppercase text-white">
                FREE CALL • {TOLL_FREE_NUMBER}
              </div>
              <p className="mt-2 text-xs leading-relaxed text-amber-50/95">
                22-language voice helper in Kannada, Hindi, Tamil &amp; more. Advises "Sell or Wait" &amp; completes actions for you!
              </p>
            </button>

            {/* Card 3: Forest Green */}
            <button
              onClick={() => navigateTo('intel', false)}
              className="bg-[#146c2e]/88 hover:bg-[#146c2e] border border-emerald-300/20 p-5 text-left text-white shadow-xl transition hover:-translate-y-0.5"
            >
              <div className="font-display text-sm font-bold tracking-[0.12em] uppercase text-white">
                RATES &amp; SCAM SHIELD
              </div>
              <p className="mt-2 text-xs leading-relaxed text-emerald-50/95">
                Check Past, Present &amp; 30-day Future crop predictions and instantly detect middleman price-rigging scams.
              </p>
            </button>
          </div>
        </section>
      </div>

      {/* Live Toast Notification */}
      {toast && (
        <div className="fixed left-1/2 top-20 z-50 -translate-x-1/2 w-[90vw] max-w-md text-center">
          <div
            className={`rounded-lg px-5 py-3 text-xs font-bold text-white shadow-2xl ${
              toast.type === 'error'
                ? 'bg-rose-700'
                : toast.type === 'warning'
                ? 'bg-[#d48f08]'
                : 'bg-[#146c2e]'
            }`}
          >
            {toast.message}
          </div>
        </div>
      )}

      {/* ==================== CRISP WHITE EDITORIAL WORKSPACE (EXACT "ABOUT US" STYLE HEADER) ==================== */}
      <main id="workspace-section" className="mx-auto max-w-6xl px-4 pt-10 pb-8">
        {/* Centered Serif Section Heading + Signature Gold Divider with 3 Green Squares */}
        <div className="text-center">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[0.14em] uppercase text-[#146b54]">
            {secMeta.heading}
          </h2>
          <div className="editorial-divider mt-2.5">
            <span className="h-1.5 w-1.5 bg-[#146b54]" />
            <span className="h-1.5 w-1.5 bg-[#146b54]" />
            <span className="h-1.5 w-1.5 bg-[#146b54]" />
          </div>
        </div>

        {/* 2-Column Editorial Intro Bar (Matches "Lorem / This is dummy text | paragraph..." in Photo!) */}
        <div className="mx-auto mt-6 mb-8 grid max-w-4xl items-center gap-4 sm:grid-cols-12 border-b border-amber-100 pb-6">
          <div className="sm:col-span-4 sm:text-right sm:pr-5">
            <div className="font-serif text-lg font-bold text-slate-900">{secMeta.leftTitle}</div>
            <div className="text-xs font-medium text-[#b57906]">{secMeta.leftSub}</div>
          </div>
          <div className="sm:col-span-8 sm:border-l-2 sm:border-slate-800 sm:pl-5 text-xs sm:text-sm leading-relaxed text-slate-600">
            {secMeta.body}
          </div>
        </div>

        {/* Quick Mode / Sub-View Switch Strip for Seamless Judging & Farmer Usability */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-200/70 bg-amber-50/50 px-4 py-2.5 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            {user?.role === 'farmer' && (
              <>
                <button
                  onClick={() => setSimpleMode(true)}
                  className={`rounded-lg px-3 py-1.5 font-bold transition ${
                    showSimpleFarmer ? 'bg-[#146c2e] text-white shadow-sm' : 'bg-white text-slate-700 border border-slate-200'
                  }`}
                >
                  🌾 Simple Farmer Mode
                </button>
                <button
                  onClick={() => setSimpleMode(false)}
                  className={`rounded-lg px-3 py-1.5 font-bold transition ${
                    !showSimpleFarmer ? 'bg-[#d48f08] text-white shadow-sm' : 'bg-white text-slate-700 border border-slate-200'
                  }`}
                >
                  📊 Full Pro / Bidding View
                </button>
                {showSimpleFarmer && (
                  <>
                    <button
                      onClick={() => navigateTo('doctor', false)}
                      className="rounded-lg bg-white border border-emerald-300 px-3 py-1.5 font-bold text-[#146c2e] hover:bg-emerald-50"
                    >
                      🩺 Crop Doctor &amp; Govt MSP
                    </button>
                    <button
                      onClick={() => navigateTo('intel', false)}
                      className="rounded-lg bg-white border border-sky-300 px-3 py-1.5 font-bold text-sky-800 hover:bg-sky-50"
                    >
                      ☁️ Weather &amp; Cold Storage
                    </button>
                  </>
                )}
              </>
            )}
            {!showSimpleFarmer && (
              <div className="flex flex-wrap items-center gap-1.5">
                {user?.role === 'admin' && (
                  <button
                    onClick={() => setActiveTab('admin')}
                    className={`rounded-lg px-3 py-1.5 font-bold ${activeTab === 'admin' ? 'bg-[#3b2109] text-[#f2ca6b]' : 'bg-white border border-slate-200 text-slate-700'}`}
                  >
                    🛡️ Admin Center
                  </button>
                )}
                {(user?.role === 'buyer' || user?.role === 'admin') && (
                  <button
                    onClick={() => setActiveTab('buyer_space')}
                    className={`rounded-lg px-3 py-1.5 font-bold ${activeTab === 'buyer_space' ? 'bg-[#146c2e] text-white' : 'bg-white border border-slate-200 text-slate-700'}`}
                  >
                    🏢 Buyer Assess &amp; Buy
                  </button>
                )}
                <button
                  onClick={() => setActiveTab('bidding')}
                  className={`rounded-lg px-3 py-1.5 font-bold ${activeTab === 'bidding' ? 'bg-[#146c2e] text-white' : 'bg-white border border-slate-200 text-slate-700'}`}
                >
                  {user?.role === 'farmer' ? '🌾 My Private Crops & Bids' : '📈 Live Bidding'}
                </button>
                <button
                  onClick={() => setActiveTab('intel')}
                  className={`rounded-lg px-3 py-1.5 font-bold ${activeTab === 'intel' ? 'bg-[#146c2e] text-white' : 'bg-white border border-slate-200 text-slate-700'}`}
                >
                  📊 Past / Present / Future
                </button>
                {(user?.role === 'farmer' || user?.role === 'admin') && (
                  <>
                    <button
                      onClick={() => setActiveTab('doctor')}
                      className={`rounded-lg px-3 py-1.5 font-bold ${activeTab === 'doctor' ? 'bg-[#146c2e] text-white' : 'bg-white border border-slate-200 text-slate-700'}`}
                    >
                      🩺 Crop Doctor &amp; Govt MSP
                    </button>
                    <button
                      onClick={() => setActiveTab('scams')}
                      className={`rounded-lg px-3 py-1.5 font-bold ${activeTab === 'scams' ? 'bg-rose-700 text-white' : 'bg-white border border-slate-200 text-slate-700'}`}
                    >
                      🛡️ Scam Shield
                    </button>
                    <button
                      onClick={() => setActiveTab('store')}
                      className={`rounded-lg px-3 py-1.5 font-bold ${activeTab === 'store' ? 'bg-[#d48f08] text-white' : 'bg-white border border-slate-200 text-slate-700'}`}
                    >
                      🚜 Farmer Tools &amp; Rewards
                    </button>
                  </>
                )}
                {(user?.role === 'buyer' || user?.role === 'admin') && (
                  <button
                    onClick={() => setActiveTab('wallet')}
                    className={`rounded-lg px-3 py-1.5 font-bold ${activeTab === 'wallet' ? 'bg-[#d48f08] text-white' : 'bg-white border border-slate-200 text-slate-700'}`}
                  >
                    💳 {user?.role === 'admin' ? 'Buyer Wallets Audit' : 'Prepaid Wallet'}
                  </button>
                )}
              </div>
            )}
          </div>

          <div className="flex items-center gap-2 text-[11px] font-bold text-[#3b2109]">
            <span className={`h-2 w-2 rounded-full ${wsConnected ? 'bg-[#146c2e] animate-pulse' : 'bg-amber-500'}`} />
            {user ? `${user.name} (${user.role.toUpperCase()})` : 'Guest'}
            <button onClick={() => setShowAuth(true)} className="ml-1 underline text-[#146c2e]">
              Switch Role / Login
            </button>
          </div>
        </div>

        {/* Active Portal View */}
        {showSimpleFarmer ? (
          <SimpleFarmerHome
            user={user}
            lang={lang}
            languages={languages}
            onLangChange={setLang}
            listings={listings}
            onRefresh={fetchListings}
            onUserUpdated={fetchMeAndNotifs}
            onToast={pushToast}
            onOpenCall={() => setCallOpen(true)}
            onSwitchToPro={() => setSimpleMode(false)}
          />
        ) : (
          <>
            {activeTab === 'buyer_space' && (
              <BuyerWorkspace
                user={user}
                onToast={pushToast}
                onOpenAuth={() => setShowAuth(true)}
                onGoToWallet={() => setActiveTab('wallet')}
                onRefreshListings={fetchListings}
                onUserUpdated={fetchMeAndNotifs}
                onOpenTrace={setTraceReceipt}
              />
            )}
            {activeTab === 'bidding' && (
              <LiveBiddingFloor
                user={user}
                lang={lang}
                listings={listings}
                flashedListingId={flashedListingId}
                onRefresh={fetchListings}
                onToast={pushToast}
                onOpenVoice={() => setVoiceOpen(true)}
                onOpenCall={() => setCallOpen(true)}
                onUserUpdated={fetchMeAndNotifs}
                onOpenTrace={setTraceReceipt}
              />
            )}
            {activeTab === 'intel' && <MarketIntelligence user={user} />}
            {activeTab === 'doctor' && (
              <KisanSmartHub
                user={user}
                lang={lang}
                languages={languages}
                onToast={pushToast}
                onUserUpdated={fetchMeAndNotifs}
              />
            )}
            {activeTab === 'scams' && (
              user?.role === 'buyer' ? (
                <div className="rounded-2xl border border-rose-200 bg-rose-50 p-8 text-center">
                  <ShieldAlert className="mx-auto h-10 w-10 text-rose-700" />
                  <h3 className="mt-2 text-lg font-extrabold text-rose-900">Private Farmer Section — Access Denied</h3>
                  <p className="mt-1 text-sm text-rose-800">
                    The Farmer Scam Shield &amp; Middleman Fraud Radar is strictly restricted to Farmers and Admin.
                  </p>
                </div>
              ) : (
                <ScamShield user={user} onToast={pushToast} onUserUpdated={fetchMeAndNotifs} />
              )
            )}
            {activeTab === 'store' && (
              <EquipmentRewards user={user} onToast={pushToast} onUserUpdated={fetchMeAndNotifs} />
            )}
            {activeTab === 'wallet' && (
              <BuyerWallet user={user} onToast={pushToast} onOpenTrace={setTraceReceipt} />
            )}
            {activeTab === 'admin' && (
              <AdminDashboard user={user} onToast={pushToast} onOpenTrace={setTraceReceipt} />
            )}
          </>
        )}
      </main>

      {/* Floating LangGraph Multilingual Voice Agent */}
      <VoiceAgentDrawer
        isOpen={voiceOpen}
        onOpen={() => setVoiceOpen(true)}
        onClose={() => setVoiceOpen(false)}
        lang={lang}
        onLangChange={setLang}
        languages={languages}
        onListingCreated={() => {
          fetchListings();
          fetchMeAndNotifs();
          pushToast('Voice Agent created your live crop listing & credited +30 Reward Points!', 'success');
        }}
      />

      {/* 22-Language Kisan AI Phone Call Modal (Toll-Free 1800-120-2474) */}
      <KisanCallModal
        isOpen={callOpen}
        onClose={() => setCallOpen(false)}
        languages={languages}
        defaultLang={lang}
        onLangChange={setLang}
        onToast={pushToast}
        onActionCompleted={(summary) => {
          fetchListings();
          fetchMeAndNotifs();
          pushToast(`${TOLL_FREE_NUMBER} Voice Agent: ${summary}`, 'success');
        }}
      />

      {/* Mobile Bottom Navigation Bar (Harvest Brown + Forest Green + Gold Theme) */}
      <nav className="safe-bottom fixed bottom-0 inset-x-0 z-40 border-t border-[#e0a422]/40 bg-[#3b2109]/98 text-white shadow-[0_-4px_20px_rgba(0,0,0,0.2)] md:hidden">
        <div className="grid grid-cols-5 items-center px-1 py-1.5">
          {user?.role === 'buyer' ? (
            <>
              <button
                onClick={() => navigateTo('buyer_space', false)}
                className={`flex flex-col items-center gap-0.5 py-1 text-[10px] font-bold ${activeTab === 'buyer_space' ? 'text-[#e0a422]' : 'text-white/80'}`}
              >
                <ClipboardCheck className="h-5 w-5" /> Assess
              </button>
              <button
                onClick={() => navigateTo('bidding', false)}
                className={`flex flex-col items-center gap-0.5 py-1 text-[10px] font-bold ${activeTab === 'bidding' ? 'text-[#e0a422]' : 'text-white/80'}`}
              >
                <TrendingUp className="h-5 w-5" /> Bids
              </button>
              <button
                onClick={() => setCallOpen(true)}
                className="-mt-4 flex flex-col items-center justify-center rounded-xl bg-[#146c2e] border-2 border-[#e0a422] py-2 text-[10px] font-extrabold text-white shadow-lg"
              >
                <PhoneCall className="h-5 w-5" /> Call AI
              </button>
              <button
                onClick={() => navigateTo('wallet', false)}
                className={`flex flex-col items-center gap-0.5 py-1 text-[10px] font-bold ${activeTab === 'wallet' ? 'text-[#e0a422]' : 'text-white/80'}`}
              >
                <Wallet className="h-5 w-5" /> Wallet
              </button>
              <button
                onClick={() => navigateTo('intel', false)}
                className={`flex flex-col items-center gap-0.5 py-1 text-[10px] font-bold ${activeTab === 'intel' ? 'text-[#e0a422]' : 'text-white/80'}`}
              >
                <BarChart3 className="h-5 w-5" /> Rates
              </button>
            </>
          ) : user?.role === 'admin' ? (
            <>
              <button
                onClick={() => navigateTo('admin', false)}
                className={`flex flex-col items-center gap-0.5 py-1 text-[10px] font-bold ${activeTab === 'admin' ? 'text-[#e0a422]' : 'text-white/80'}`}
              >
                <ShieldCheck className="h-5 w-5" /> Admin
              </button>
              <button
                onClick={() => navigateTo('bidding', false)}
                className={`flex flex-col items-center gap-0.5 py-1 text-[10px] font-bold ${activeTab === 'bidding' || activeTab === 'store' ? 'text-[#e0a422]' : 'text-white/80'}`}
              >
                <Sprout className="h-5 w-5" /> Farmer
              </button>
              <button
                onClick={() => setCallOpen(true)}
                className="-mt-4 flex flex-col items-center justify-center rounded-xl bg-[#146c2e] border-2 border-[#e0a422] py-2 text-[10px] font-extrabold text-white shadow-lg"
              >
                <PhoneCall className="h-5 w-5" /> Call AI
              </button>
              <button
                onClick={() => navigateTo('buyer_space', false)}
                className={`flex flex-col items-center gap-0.5 py-1 text-[10px] font-bold ${activeTab === 'buyer_space' ? 'text-[#e0a422]' : 'text-white/80'}`}
              >
                <ClipboardCheck className="h-5 w-5" /> Buyer
              </button>
              <button
                onClick={() => navigateTo('wallet', false)}
                className={`flex flex-col items-center gap-0.5 py-1 text-[10px] font-bold ${activeTab === 'wallet' ? 'text-[#e0a422]' : 'text-white/80'}`}
              >
                <Wallet className="h-5 w-5" /> Wallets
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => navigateTo('bidding', true)}
                className={`flex flex-col items-center gap-0.5 py-1 text-[10px] font-bold ${showSimpleFarmer ? 'text-[#e0a422]' : 'text-white/80'}`}
              >
                <Sprout className="h-5 w-5" /> Home
              </button>
              <button
                onClick={() => navigateTo('bidding', false)}
                className={`flex flex-col items-center gap-0.5 py-1 text-[10px] font-bold ${!showSimpleFarmer && activeTab === 'bidding' ? 'text-[#e0a422]' : 'text-white/80'}`}
              >
                <TrendingUp className="h-5 w-5" /> Bids
              </button>
              <button
                onClick={() => setCallOpen(true)}
                className="-mt-4 flex flex-col items-center justify-center rounded-xl bg-[#146c2e] border-2 border-[#e0a422] py-2 text-[10px] font-extrabold text-white shadow-lg"
              >
                <PhoneCall className="h-5 w-5" /> Call AI
              </button>
              <button
                onClick={() => navigateTo('scams', false)}
                className={`flex flex-col items-center gap-0.5 py-1 text-[10px] font-bold ${!showSimpleFarmer && activeTab === 'scams' ? 'text-[#e0a422]' : 'text-white/80'}`}
              >
                <ShieldAlert className="h-5 w-5" /> Scams
              </button>
              <button
                onClick={() => navigateTo('intel', false)}
                className={`flex flex-col items-center gap-0.5 py-1 text-[10px] font-bold ${!showSimpleFarmer && activeTab === 'intel' ? 'text-[#e0a422]' : 'text-white/80'}`}
              >
                <BarChart3 className="h-5 w-5" /> Rates
              </button>
            </>
          )}
        </div>
      </nav>

      {/* QR Farm-to-Fork Traceability Passport & Printable PDF Invoice Modal */}
      {traceReceipt && (
        <TraceabilityModal
          receiptNumber={traceReceipt}
          onClose={() => setTraceReceipt('')}
          onToast={pushToast}
        />
      )}

      {/* Auth / Demo Switcher Modal */}
      {showAuth && (
        <AuthModal
          languages={languages}
          demoAccounts={demoAccounts}
          onSuccess={handleAuthSuccess}
          onClose={() => setShowAuth(false)}
          closable={Boolean(user)}
        />
      )}
    </div>
  );
}
