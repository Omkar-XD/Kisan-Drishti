export interface Translations {
  // Navigation
  nav: {
    home: string
    scanUpload: string
    library: string
    news: string
    aboutUs: string
    login: string
    signUp: string
    signOut: string
  }
  // Hero Section
  hero: {
    title: string
    subtitle: string
    scanPlant: string
    uploadImage: string
  }
  // Features Section
  features: {
    title: string
    subtitle: string
    cameraTitle: string
    cameraDesc: string
    multiLangTitle: string
    multiLangDesc: string
    farmingTitle: string
    farmingDesc: string
    botsTitle: string
    botsDesc: string
    accuracyTitle: string
    accuracyDesc: string
    weatherTitle: string
    weatherDesc: string
  }
  // Specialized Bots
  bots: {
    title: string
    subtitle: string
    chat: string
  }
  // Library
  library: {
    title: string
    subtitle: string
    viewFull: string
    backToHome: string
    symptoms: string
    treatment: string
    prevention: string
  }
  // News
  news: {
    title: string
    subtitle: string
    loading: string
    error: string
  }
  // About
  about: {
    title: string
    subtitle: string
  }
  // Contact
  contact: {
    title: string
    subtitle: string
  }
  // Footer
  footer: {
    description: string
    quickLinks: string
    support: string
    socialMedia: string
    copyright: string
    helpCenter: string
    contactUs: string
  }
  // Authentication
  auth: {
    welcomeBack: string
    createAccount: string
    phoneNumber: string
    password: string
    signIn: string
    pleaseWait: string
    dontHaveAccount: string
    alreadyHaveAccount: string
    signUp: string
    signInLink: string
  }
  // Chatbot
  chatbot: {
    online: string
    back: string
    signInToSave: string
    chatHistorySaved: string
    typeQuestion: string
    pressEnter: string
    demo: string
    generalWelcome: string
    specialistWelcome: string
    assistant: string
    specialist: string
    signInNotice: string
    historySaved: string
    placeholder: string
    enterToSend: string
    cropWelcome: string
    greeting: string
    diseaseResponse: string
    fertilizerResponse: string
    diseaseHelp: string
    fertilizerHelp: string
    pestHelp: string
    defaultResponse: string
  }
  // Common
  common: {
    loading: string
    error: string
    close: string
  }
  // Camera
  camera: {
    title: string
    startCamera: string
    capture: string
    retake: string
    confirm: string
    accessError: string
    instruction: string
  }
  // Upload
  upload: {
    title: string
    dragDrop: string
    supportedFormats: string
    selectFile: string
    remove: string
    confirm: string
    instruction: string
  }
}

export const translations: Record<string, Translations> = {
  en: {
    nav: {
      home: "Home",
      scanUpload: "Scan/Upload",
      library: "Library",
      news: "News",
      aboutUs: "About Us",
      login: "Login",
      signUp: "Sign Up",
      signOut: "Sign Out",
    },
    hero: {
      title: "Apka AI Farming Sathi",
      subtitle: "AI-powered plant disease detection and farming guidance through our intelligent chatbot",
      scanPlant: "Scan Plant",
      uploadImage: "Upload Image",
    },
    features: {
      title: "Features",
      subtitle: "Comprehensive tools designed specifically for Indian farmers",
      cameraTitle: "Camera Scan",
      cameraDesc: "Instantly scan plant leaves using your device camera for quick disease detection",
      multiLangTitle: "Multi-language Support",
      multiLangDesc: "Available in English, Hindi, and Marathi for better accessibility",
      farmingTitle: "Best Farming Practices",
      farmingDesc: "Get expert advice on sustainable farming techniques and crop management",
      botsTitle: "Specialized Bots",
      botsDesc: "Dedicated chatbots for different crops with specialized knowledge",
      accuracyTitle: "High Accuracy Detection",
      accuracyDesc: "Advanced AI algorithms ensure precise disease identification and treatment",
      weatherTitle: "Weather Monitoring",
      weatherDesc: "Real-time weather updates and forecasts to help plan your farming activities",
    },
    bots: {
      title: "Specialized Chatbots",
      subtitle: "Get expert guidance for specific crops with our specialized AI assistants",
      chat: "Chat",
    },
    library: {
      title: "Knowledge Library",
      subtitle: "Comprehensive resources on plant diseases and farming best practices",
      viewFull: "View Full Library",
      backToHome: "Back to Home",
      symptoms: "Symptoms",
      treatment: "Treatment",
      prevention: "Prevention",
    },
    news: {
      title: "Latest Agricultural News",
      subtitle: "Stay updated with the latest developments in agriculture and farming",
      loading: "Loading latest news...",
      error: "Failed to load news articles",
    },
    about: {
      title: "About Us",
      subtitle: "Meet the team dedicated to empowering farmers with AI-powered agricultural solutions",
    },
    contact: {
      title: "Connect With Us",
      subtitle: "Follow us on social media for the latest updates and farming tips",
    },
    footer: {
      description: "Empowering farmers with AI-powered plant disease detection and agricultural guidance.",
      quickLinks: "Quick Links",
      support: "Support",
      socialMedia: "Social Media",
      copyright: "© Kisan Drishti 2025. All Rights Reserved.",
      helpCenter: "Help Center",
      contactUs: "Contact Us",
    },
    auth: {
      welcomeBack: "Welcome Back",
      createAccount: "Create Account",
      phoneNumber: "Phone Number",
      password: "Password",
      signIn: "Sign In",
      pleaseWait: "Please wait...",
      dontHaveAccount: "Don't have an account? ",
      alreadyHaveAccount: "Already have an account? ",
      signUp: "Sign up",
      signInLink: "Sign in",
    },
    chatbot: {
      online: "Online",
      back: "Back",
      signInToSave: "Sign in to save your chat history and access it across devices",
      chatHistorySaved: "Chat history is being saved",
      typeQuestion: "Type your farming question here...",
      pressEnter: "Press Enter to send",
      demo: "This is a demo chatbot for Kisan Drishti",
      generalWelcome:
        "Namaste! I'm your farming assistant. You can ask me about plant diseases, upload images for diagnosis, or get farming advice. How can I help you today?",
      specialistWelcome:
        "Namaste! I'm your {crop} specialist. I can help you with {crop} diseases, pest management, and best farming practices. How can I assist you today?",
      assistant: "Assistant",
      specialist: "Specialist",
      signInNotice: "Sign in to save your chat history and access it across devices",
      historySaved: "Chat history is being saved",
      placeholder: "Type your farming question here...",
      enterToSend: "Press Enter to send",
      cropWelcome:
        "Namaste! I'm your {crop} specialist. I can help you with {crop} diseases, pest management, and best farming practices. How can I assist you today?",
      greeting: "Hello! How can I help you with your farming needs today?",
      diseaseResponse:
        "I can help you identify and treat {crop} diseases. Please describe the symptoms you're seeing or upload an image for better diagnosis.",
      fertilizerResponse:
        "For {crop} nutrition, I recommend soil testing first. Based on growth stage and soil conditions, I can suggest appropriate fertilizers.",
      diseaseHelp:
        "I can help identify plant diseases. Please describe the symptoms or upload a clear image of the affected plant parts.",
      fertilizerHelp:
        "For fertilizer recommendations, I need to know your crop type, soil condition, and growth stage. What specific information can you provide?",
      pestHelp:
        "For pest management, please describe the insects you're seeing or the damage patterns. I can suggest organic and chemical control methods.",
      defaultResponse:
        "I'm here to help with your farming questions! You can ask about plant diseases, fertilizers, pest control, or general farming practices.",
    },
    common: {
      loading: "Loading...",
      error: "An error occurred",
      close: "Close",
    },
    camera: {
      title: "Camera Capture",
      startCamera: "Start Camera",
      capture: "Capture Photo",
      retake: "Retake",
      confirm: "Use Photo",
      accessError: "Unable to access camera. Please check permissions.",
      instruction: "Position the plant leaf clearly in the frame for best results",
    },
    upload: {
      title: "Upload Image",
      dragDrop: "Drag and drop your image here",
      supportedFormats: "Supports JPG, PNG, and other image formats",
      selectFile: "Select File",
      remove: "Remove",
      confirm: "Use Image",
      instruction: "Upload a clear image of the plant leaf for disease detection",
    },
  },
  hi: {
    nav: {
      home: "होम",
      scanUpload: "स्कैन/अपलोड",
      library: "पुस्तकालय",
      news: "समाचार",
      aboutUs: "हमारे बारे में",
      login: "लॉगिन",
      signUp: "साइन अप",
      signOut: "साइन आउट",
    },
    hero: {
      title: "आपका AI फार्मिंग साथी",
      subtitle: "हमारे बुद्धिमान चैटबॉट के माध्यम से AI-संचालित पौधों की बीमारी की पहचान और कृषि मार्गदर्शन",
      scanPlant: "पौधे को स्कैन करें",
      uploadImage: "छवि अपलोड करें",
    },
    features: {
      title: "विशेषताएं",
      subtitle: "भारतीय किसानों के लिए विशेष रूप से डिज़ाइन किए गए व्यापक उपकरण",
      cameraTitle: "कैमरा स्कैन",
      cameraDesc: "त्वरित बीमारी की पहचान के लिए अपने डिवाइस कैमरे का उपयोग करके पत्तियों को तुरंत स्कैन करें",
      multiLangTitle: "बहुभाषी समर्थन",
      multiLangDesc: "बेहतर पहुंच के लिए अंग्रेजी, हिंदी और मराठी में उपलब्ध",
      farmingTitle: "सर्वोत्तम कृषि प्रथाएं",
      farmingDesc: "टिकाऊ कृषि तकनीकों और फसल प्रबंधन पर विशेषज्ञ सलाह प्राप्त करें",
      botsTitle: "विशेषज्ञ बॉट्स",
      botsDesc: "विशेष ज्ञान के साथ विभिन्न फसलों के लिए समर्पित चैटबॉट्स",
      accuracyTitle: "उच्च सटीकता की पहचान",
      accuracyDesc: "उन्नत AI एल्गोरिदम सटीक बीमारी की पहचान और उपचार सुनिश्चित करते हैं",
      weatherTitle: "मौसम निगरानी",
      weatherDesc: "अपनी कृषि गतिविधियों की योजना बनाने में मदद के लिए वास्तविक समय मौसम अपडेट और पूर्वानुमान",
    },
    bots: {
      title: "विशेषज्ञ चैटबॉट्स",
      subtitle: "हमारे विशेषज्ञ AI सहायकों के साथ विशिष्ट फसलों के लिए विशेषज्ञ मार्गदर्शन प्राप्त करें",
      chat: "चैट",
    },
    library: {
      title: "ज्ञान पुस्तकालय",
      subtitle: "पौधों की बीमारियों और कृषि की सर्वोत्तम प्रथाओं पर व्यापक संसाधन",
      viewFull: "पूरा पुस्तकालय देखें",
      backToHome: "होम पर वापस",
      symptoms: "लक्षण",
      treatment: "उपचार",
      prevention: "रोकथाम",
    },
    news: {
      title: "नवीनतम कृषि समाचार",
      subtitle: "कृषि और खेती में नवीनतम विकास के साथ अपडेट रहें",
      loading: "नवीनतम समाचार लोड हो रहे हैं...",
      error: "समाचार लेख लोड करने में विफल",
    },
    about: {
      title: "हमारे बारे में",
      subtitle: "AI-संचालित कृषि समाधानों के साथ किसानों को सशक्त बनाने के लिए समर्पित टीम से मिलें",
    },
    contact: {
      title: "हमसे जुड़ें",
      subtitle: "नवीनतम अपडेट और कृषि सुझावों के लिए हमें सोशल मीडिया पर फॉलो करें",
    },
    footer: {
      description: "AI-संचालित पौधों की बीमारी की पहचान और कृषि मार्गदर्शन के साथ किसानों को सशक्त बनाना।",
      quickLinks: "त्वरित लिंक",
      support: "सहायता",
      socialMedia: "सोशल मीडिया",
      copyright: "© किसान दृष्टि 2025। सभी अधिकार सुरक्षित।",
      helpCenter: "सहायता केंद्र",
      contactUs: "संपर्क करें",
    },
    auth: {
      welcomeBack: "वापसी पर स्वागत है",
      createAccount: "खाता बनाएं",
      phoneNumber: "फोन नंबर",
      password: "पासवर्ड",
      signIn: "साइन इन",
      pleaseWait: "कृपया प्रतीक्षा करें...",
      dontHaveAccount: "खाता नहीं है? ",
      alreadyHaveAccount: "पहले से खाता है? ",
      signUp: "साइन अप",
      signInLink: "साइन इन",
    },
    chatbot: {
      online: "ऑनलाइन",
      back: "वापस",
      signInToSave: "अपना चैट इतिहास सहेजने और सभी डिवाइसों में एक्सेस करने के लिए साइन इन करें",
      chatHistorySaved: "चैट इतिहास सहेजा जा रहा है",
      typeQuestion: "यहाँ अपना कृषि प्रश्न टाइप करें...",
      pressEnter: "भेजने के लिए Enter दबाएं",
      demo: "यह किसान दृष्टि के लिए एक डेमो चैटबॉट है",
      generalWelcome:
        "नमस्ते! मैं आपका कृषि सहायक हूं। आप मुझसे पौधों की बीमारियों के बारे में पूछ सकते हैं, निदान के लिए छवियां अपलोड कर सकते हैं, या कृषि सलाह ले सकते हैं। आज मैं आपकी कैसे मदद कर सकता हूं?",
      specialistWelcome:
        "नमस्ते! मैं आपका {crop} विशेषज्ञ हूं। मैं आपकी {crop} की बीमारियों, कीट प्रबंधन और सर्वोत्तम कृषि प्रथाओं में मदद कर सकता हूं। आज मैं आपकी कैसे सहायता कर सकता हूं?",
      assistant: "सहायक",
      specialist: "विशेषज्ञ",
      signInNotice: "अपना चैट इतिहास सहेजने और सभी डिवाइसों में एक्सेस करने के लिए साइन इन करें",
      historySaved: "चैट इतिहास सहेजा जा रहा है",
      placeholder: "यहाँ अपना कृषि प्रश्न टाइप करें...",
      enterToSend: "भेजने के लिए Enter दबाएं",
      cropWelcome:
        "नमस्ते! मैं आपका {crop} विशेषज्ञ हूं। मैं आपकी {crop} की बीमारियों, कीट प्रबंधन और सर्वोत्तम कृषि प्रथाओं में मदद कर सकता हूं। आज मैं आपकी कैसे सहायता कर सकता हूं?",
      greeting: "नमस्ते! आज मैं आपकी कृषि आवश्यकताओं में कैसे मदद कर सकता हूं?",
      diseaseResponse:
        "मैं {crop} की बीमारियों की पहचान और उपचार में आपकी मदद कर सकता हूं। कृपया आप जो लक्षण देख रहे हैं उनका वर्णन करें या बेहतर निदान के लिए एक छवि अपलोड करें।",
      fertilizerResponse:
        "{crop} के पोषण के लिए, मैं पहले मिट्टी की जांच की सिफारिश करता हूं। वृद्धि चरण और मिट्टी की स्थिति के आधार पर, मैं उपयुक्त उर्वरकों का सुझाव दे सकता हूं।",
      diseaseHelp:
        "मैं पौधों की बीमारियों की पहचान में मदद कर सकता हूं। कृपया लक्षणों का वर्णन करें या प्रभावित पौधे के हिस्सों की स्पष्ट छवि अपलोड करें।",
      fertilizerHelp:
        "उर्वरक सिफारिशों के लिए, मुझे आपकी फसल का प्रकार, मिट्टी की स्थिति और वृद्धि चरण जानना होगा। आप कौन सी विशिष्ट जानकारी प्रदान कर सकते हैं?",
      pestHelp:
        "कीट प्रबंधन के लिए, कृपया उन कीड़ों का वर्णन करें जो आप देख रहे हैं या नुकसान के पैटर्न का वर्णन करें। मैं जैविक और रासायनिक नियंत्रण विधियों का सुझाव दे सकता हूं।",
      defaultResponse:
        "मैं आपके कृषि प्रश्नों में मदद के लिए यहां हूं! आप पौधों की बीमारियों, उर्वरकों, कीट नियंत्रण या सामान्य कृषि प्रथाओं के बारे में पूछ सकते हैं।",
    },
    common: {
      loading: "लोड हो रहा है...",
      error: "एक त्रुटि हुई",
      close: "बंद करें",
    },
    camera: {
      title: "कैमरा कैप्चर",
      startCamera: "कैमरा शुरू करें",
      capture: "फोटो लें",
      retake: "दोबारा लें",
      confirm: "फोटो उपयोग करें",
      accessError: "कैमरा एक्सेस नहीं कर सकते। कृपया अनुमतियां जांचें।",
      instruction: "सर्वोत्तम परिणामों के लिए पत्ती को फ्रेम में स्पष्ट रूप से रखें",
    },
    upload: {
      title: "छवि अपलोड करें",
      dragDrop: "अपनी छवि यहाँ खींचें और छोड़ें",
      supportedFormats: "JPG, PNG और अन्य छवि प्रारूपों का समर्थन करता है",
      selectFile: "फाइल चुनें",
      remove: "हटाएं",
      confirm: "छवि उपयोग करें",
      instruction: "रोग की पहचान के लिए पत्ती की स्पष्ट प्रतिमा अपलोड करें",
    },
  },
  mr: {
    nav: {
      home: "होम",
      scanUpload: "स्कॅन/अपलोड",
      library: "ग्रंथालय",
      news: "बातम्या",
      aboutUs: "आमच्याबद्दल",
      login: "लॉगिन",
      signUp: "साइन अप",
      signOut: "साइन आउट",
    },
    hero: {
      title: "तुमचा AI फार्मिंग साथी",
      subtitle: "आमच्या बुद्धिमान चॅटबॉटद्वारे AI-चालित वनस्पती रोग ओळख आणि शेती मार्गदर्शन",
      scanPlant: "वनस्पती स्कॅन करा",
      uploadImage: "प्रतिमा अपलोड करा",
    },
    features: {
      title: "वैशिष्ट्ये",
      subtitle: "भारतीय शेतकऱ्यांसाठी विशेषतः डिझाइन केलेली व्यापक साधने",
      cameraTitle: "कॅमेरा स्कॅन",
      cameraDesc: "जलद रोग ओळखीसाठी आपल्या डिव्हाइस कॅमेऱ्याचा वापर करून पाने तत्काळ स्कॅन करा",
      multiLangTitle: "बहुभाषी समर्थन",
      multiLangDesc: "चांगल्या प्रवेशासाठी इंग्रजी, हिंदी आणि मराठीमध्ये उपलब्ध",
      farmingTitle: "सर्वोत्तम शेती पद्धती",
      farmingDesc: "टिकाऊ शेती तंत्र आणि पीक व्यवस्थापनावर तज्ञ सल्ला मिळवा",
      botsTitle: "विशेषज्ञ बॉट्स",
      botsDesc: "विशेष ज्ञानासह विविध पिकांसाठी समर्पित चॅटबॉट्स",
      accuracyTitle: "उच्च अचूकता ओळख",
      accuracyDesc: "प्रगत AI अल्गोरिदम अचूक रोग ओळख आणि उपचार सुनिश्चित करतात",
      weatherTitle: "हवामान निरीक्षण",
      weatherDesc: "तुमच्या शेती क्रियाकलापांची योजना करण्यात मदत करण्यासाठी वास्तविक वेळ हवामान अपडेट्स आणि अंदाज",
    },
    bots: {
      title: "विशेषज्ञ चॅटबॉट्स",
      subtitle: "आमच्या विशेषज्ञ AI सहाय्यकांसह विशिष्ट पिकांसाठी तज्ञ मार्गदर्शन मिळवा",
      chat: "चॅट",
    },
    library: {
      title: "ज्ञान ग्रंथालय",
      subtitle: "वनस्पती रोग आणि शेतीच्या सर्वोत्तम पद्धतींवर व्यापक संसाधने",
      viewFull: "संपूर्ण ग्रंथालय पहा",
      backToHome: "होमवर परत",
      symptoms: "लक्षणे",
      treatment: "उपचार",
      prevention: "प्रतिबंध",
    },
    news: {
      title: "नवीनतम कृषी बातम्या",
      subtitle: "शेती आणि कृषीमधील नवीनतम घडामोडींसह अपडेट रहा",
      loading: "नवीनतम बातम्या लोड होत आहेत...",
      error: "बातम्या लेख लोड करण्यात अयशस्वी",
    },
    about: {
      title: "आमच्याबद्दल",
      subtitle: "AI-चालित कृषी समाधानांसह शेतकऱ्यांना सक्षम करण्यासाठी समर्पित टीमला भेटा",
    },
    contact: {
      title: "आमच्याशी जुडा",
      subtitle: "नवीनतम अपडेट्स आणि शेती टिप्ससाठी आम्हाला सोशल मीडियावर फॉलो करा",
    },
    footer: {
      description: "AI-चालित वनस्पती रोग ओळख आणि कृषी मार्गदर्शनासह शेतकऱ्यांना सक्षम करणे।",
      quickLinks: "द्रुत दुवे",
      support: "समर्थन",
      socialMedia: "सोशल मीडिया",
      copyright: "© किसान दृष्टी 2025. सर्व हक्क राखीव.",
      helpCenter: "मदत केंद्र",
      contactUs: "संपर्क करा",
    },
    auth: {
      welcomeBack: "परत स्वागत आहे",
      createAccount: "खाते तयार करा",
      phoneNumber: "फोन नंबर",
      password: "पासवर्ड",
      signIn: "साइन इन",
      pleaseWait: "कृपया प्रतीक्षा करा...",
      dontHaveAccount: "खाते नाही? ",
      alreadyHaveAccount: "आधीच खाते आहे? ",
      signUp: "साइन अप",
      signInLink: "साइन इन",
    },
    chatbot: {
      online: "ऑनलाइन",
      back: "परत",
      signInToSave: "आपला चॅट इतिहास जतन करण्यासाठी आणि सर्व डिव्हाइसेसमध्ये प्रवेश करण्यासाठी साइन इन करा",
      chatHistorySaved: "चॅट इतिहास जतन केला जात आहे",
      typeQuestion: "येथे आपला शेती प्रश्न टाइप करा...",
      pressEnter: "पाठवण्यासाठी Enter दाबा",
      demo: "हे किसान दृष्टीसाठी एक डेमो चॅटबॉट आहे",
      generalWelcome:
        "नमस्कार! मी तुमचा शेती सहाय्यक आहे. तुम्ही मला वनस्पती रोगांबद्दल विचारू शकता, निदानासाठी प्रतिमा अपलोड करू शकता किंवा शेती सल्ला घेऊ शकता. आज मी तुमची कशी मदत करू शकतो?",
      specialistWelcome:
        "नमस्कार! मी तुमचा {crop} तज्ञ आहे. मी तुम्हाला {crop} रोग, कीटक व्यवस्थापन आणि सर्वोत्तम शेती पद्धतींमध्ये मदत करू शकतो. आज मी तुमची कशी सहाय्य करू शकतो?",
      assistant: "सहाय्यक",
      specialist: "तज्ञ",
      signInNotice: "आपला चॅट इतिहास जतन करण्यासाठी आणि सर्व डिव्हाइसेसमध्ये प्रवेश करण्यासाठी साइन इन करा",
      historySaved: "चॅट इतिहास जतन केला जात आहे",
      placeholder: "येथे आपला शेती प्रश्न टाइप करा...",
      enterToSend: "पाठवण्यासाठी Enter दाबा",
      cropWelcome:
        "नमस्कार! मी तुमचा {crop} तज्ञ आहे. मी तुम्हाला {crop} रोग, कीटक व्यवस्थापन आणि सर्वोत्तम शेती पद्धतींमध्ये मदत करू शकतो. आज मी तुमची कशी सहाय्य करू शकतो?",
      greeting: "नमस्कार! आज मी तुमच्या शेती गरजांमध्ये कशी मदत करू शकतो?",
      diseaseResponse:
        "मी {crop} रोगांची ओळख आणि उपचारात तुमची मदत करू शकतो. कृपया तुम्ही पाहत असलेल्या लक्षणांचे वर्णन करा किंवा चांगल्या निदानासाठी प्रतिमा अपलोड करा.",
      fertilizerResponse:
        "{crop} च्या पोषणासाठी, मी प्रथम मातीची चाचणी करण्याची शिफारस करतो. वाढीच्या टप्प्यावर आणि मातीच्या स्थितीवर आधारित, मी योग्य खतांचे सुचवू शकतो.",
      diseaseHelp:
        "मी वनस्पती रोगांची ओळख करण्यात मदत करू शकतो. कृपया लक्षणांचे वर्णन करा किंवा प्रभावित वनस्पतीच्या भागांची स्पष्ट प्रतिमा अपलोड करा.",
      fertilizerHelp:
        "खत शिफारशींसाठी, मला तुमच्या पिकाचा प्रकार, मातीची स्थिती आणि वाढीचा टप्पा जाणून घेणे आवश्यक आहे. तुम्ही कोणती विशिष्ट माहिती देऊ शकता?",
      pestHelp:
        "कीटक व्यवस्थापनासाठी, कृपया तुम्ही पाहत असलेल्या कीटकांचे वर्णन करा किंवा नुकसानीच्या पद्धतींचे वर्णन करा. मी सेंद्रिय आणि रासायनिक नियंत्रण पद्धती सुचवू शकतो.",
      defaultResponse:
        "मी तुमच्या शेती प्रश्नांमध्ये मदत करण्यासाठी येथे आहे! तुम्ही वनस्पती रोग, खते, कीटक नियंत्रण किंवा सामान्य शेती पद्धतींबद्दल विचारू शकता.",
    },
    common: {
      loading: "लोड होत आहे...",
      error: "एक त्रुटी आली",
      close: "बंद करा",
    },
    camera: {
      title: "कॅमेरा कॅप्चर",
      startCamera: "कॅमेरा सुरू करा",
      capture: "फोटो घ्या",
      retake: "पुन्हा घ्या",
      confirm: "फोटो वापरा",
      accessError: "कॅमेरा अॅक्सेस करू शकत नाही. कृपया परवानग्या तपासा.",
      instruction: "सर्वोत्तम परिणामांसाठी पानाला फ्रेममध्ये स्पष्टपणे ठेवा",
    },
    upload: {
      title: "प्रतिमा अपलोड करा",
      dragDrop: "तुमची प्रतिमा येथे ड्रॅग आणि ड्रॉप करा",
      supportedFormats: "JPG, PNG आणि इतर प्रतिमा स्वरूपांना समर्थन देते",
      selectFile: "फाइल निवडा",
      remove: "काढा",
      confirm: "प्रतिमा वापरा",
      instruction: "रोग ओळखण्यासाठी पानाची स्पष्ट प्रतिमा अपलोड करा",
    },
  },
}

export function getTranslation(language: string): Translations {
  return translations[language] || translations.en
}
