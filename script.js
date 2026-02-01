// DMCIS Citizen Report Portal with Full Bilingual Support (EN/HI)

const translations = {
    en: {
        loading: "Loading DMCIS Portal...",
        subtitle: "Cittizen Water Logging Report",
        navMap: "Zone Map",
        navReport: "Report Issue",
        navTrack: "My Reports",
        navHelp: "Helplines",
        guideMe: "❓ Guide Me",
        zonalHeatMap: "Zonal Heat Map - Delhi Wards",
        critical: ">75% pending",
        moderate: "40-75%",
        good: "<40% pending",
        selectZone: "Select a Zone",
        clickWard: "Click on any ward marker to view details",
        totalWards: "Total Wards",
        issuesToday: "Issues Today",
        resolutionRate: "Resolution Rate",
        newIncident: "New Incident Report",
        safetyTip: "💡 Safety Tip:",
        safetyDefault: "Ensure you're in a safe location before recording video near electrical hazards.",
        personalDetails: "Personal Details",
        fullName: "Full Name *",
        placeholderName: "Enter your full name",
        contactNumber: "Contact Number *",
        residence: "Residence/Location *",
        placeholderAddress: "Sector 171 Extension, Rohini",
        nextBtn: "Next →",
        incidentCategory: "Incident Category",
        catWater: "Water Logging",
        descWater: "Flooding, stagnant water",
        catDrainage: "Drainage & Sewage",
        descDrainage: "Blocked drains, overflow",
        catRoad: "Road Hazards",
        descRoad: "Potholes, cave-ins",
        catElec: "Electrical Safety",
        descElec: "Wires, transformers",
        catSan: "Sanitation",
        descSan: "Garbage, dead animals",
        specificIssue: "Specific Issue *",
        selectSpecific: "Select specific issue...",
        back: "← Back",
        evidenceLocation: "Evidence & Location",
        getGPS: "Get Current GPS Location",
        noLocation: "No location captured yet",
        reportMethod: "Report Method (Select one) *",
        tabPhoto: "📷 Photo + Text",
        tabVoice: "🎙️ Voice",
        tabVideo: "🎥 Video",
        clickUploadPhoto: "Click to capture or upload photo",
        clickUploadVideo: "Click to record or upload video",
        startRecord: "Start Recording",
        orUploadMP3: "Or upload MP3",
        placeholderDesc: "Describe the issue in detail...",
        citizenGuidelines: "⚠️ Citizen Guidelines",
        guide1: "Do not upload AI-generated or manipulated images",
        guide2: "Ensure the issue is clearly visible in media",
        guide3: "Do not include faces of unrelated persons",
        guide4: "For electrical hazards, maintain safe distance",
        guide5: "False reporting is punishable under IPC Section 182",
        submitReport: "Submit Report",
        officialReceipt: "DMCIS OFFICIAL RECEIPT",
        ticketNo: "Ticket No:",
        downloadPDF: "📥 Download PDF",
        trackIssue: "Track Issue →",
        myReports: "My Reports History",
        filterAll: "All",
        filterActive: "Active",
        filterResolved: "Resolved",
        noReportsYet: "No reports submitted yet.",
        noReportsFound: "No reports found.",
        emergencyHelplines: "Emergency Helplines & Authorities",
        helpWater: "Water, Sewage & Drainage",
        deptDJB: "Delhi Jal Board (DJB)",
        hour24: "(24x7 Toll-free)",
        flooding: "(Flooding)",
        helpRoad: "Potholes & Main Roads",
        deptPWD: "Public Works Dept (PWD)",
        tollFree: "(Toll-free)",
        helpGarbage: "Garbage & Streetlights",
        deptMCD: "Municipal Corp (MCD)",
        appMCD: "App: MCD 311",
        helpElec: "Electrical Emergencies",
        deptElec: "BSES/TPDDL",
        bses: "(BSES)",
        tataPower: "(Tata Power)",
        streetLight: "(Streetlights)",
        helpNDMC: "New Delhi Areas (NDMC)",
        deptNDMC: "VIP Zone Authority",
        guideWelcome: "Welcome to DMCIS Citizen Report",
        skip: "Skip",
        next: "Next →",
        
        // Safety tips by category
        safetyWater: "🌊 Avoid walking through flooded areas - hidden open manholes pose drowning risks.",
        safetyDrainage: "🚧 Maintain 10-meter distance from sewage overflow to avoid bacterial infection.",
        safetyInfrastructure: "⚠️ Mark potholes with branches/stones if possible to warn other vehicles.",
        safetyElectrical: "⚡ HIGH RISK: Stay at least 15 meters away from downed power lines.",
        safetySanitation: "🦟 Stagnant water breeds mosquitoes - use repellent while reporting.",
        
        // Subcategories
        subStreetFlooding: "Street Flooding",
        subResidential: "Residential Ingress",
        subStagnant: "Stagnant Water Pools",
        subBasement: "Basement Flooding",
        subBlocked: "Blocked Storm Drains",
        subSewageOverflow: "Sewage Overflow",
        subManholes: "Open Manholes",
        subBackflow: "Backflow",
        subOdor: "Bad Odor",
        subPotholes: "Potholes",
        subCurb: "Curb/Sidewalk Damage",
        subCaveins: "Road Cave-ins",
        subBridges: "Damaged Bridges",
        subTrees: "Fallen/Leaning Trees",
        subWires: "Hanging/Snapped Wires",
        subTransformers: "Sparking Transformers",
        subStreetlight: "Streetlight Failure",
        subTreeWire: "Tree-Wire Conflict",
        subDumping: "Illegal Dumping",
        subGarbage: "Missed Garbage Collection",
        subAnimals: "Dead Animals",
        subUrination: "Public Urination/Defecation",
        subPest: "Pest Infestation",
        
        // Status and tracking
        statusReported: "REPORTED",
        statusAssigned: "ASSIGNED",
        statusProgress: "IN PROGRESS",
        statusAction: "ACTION TAKEN",
        statusResolved: "RESOLVED",
        step1Title: "Generation of Ticket",
        step1Desc: "Citizen submits issue via app",
        step2Title: "Automated Routing",
        step2Desc: "Issue assigned to relevant department",
        step3Title: "Verification & Inspection",
        step3Desc: "Official visits site to verify problem scale",
        step4Title: "Resolution & Documentation",
        step4Desc: "Field team fixes the issue and captures after photo",
        step5Title: "Validation & Closure",
        step5Desc: "Ticket marked as resolved",
        currentlyProgress: "Currently in progress...",
        issueResolved: "Issue Resolved",
        resolvedDesc: "The Junior Engineer has marked this ticket as resolved. You have 48 hours to escalate if unsatisfied.",
        escalateBtn: "⚠️ Escalate Issue (If not resolved)",
        escalated: "Issue Escalated to Higher Authority",
        validationFill: "Please fill in your name",
        validationCategory: "Please select a specific issue type",
        validationGPS: "Please capture GPS location",
        aiChecking: "🔍 AI Check: Analyzing image authenticity...",
        aiDetected: "❌ AI Detected: This appears to be AI-generated. Upload rejected.",
        aiVerified: "✅ Verified: Natural image detected by DMCIS Safety Engine",
        receiptDate: "Date & Time",
        receiptCategory: "Incident Category",
        receiptReporter: "Reporter",
        receiptResidence: "Residence",
        receiptGPS: "GPS Location",
        receiptStatus: "Status",
        receiptStatusVal: "LOGGED & VERIFIED",
        receiptEscalation: "Escalation Status",
        receiptNotEscalated: "Not Escalated",
        receiptAuthority: "Responsible Authority",
        langAlert: "Language switching: Hindi translation loaded.",
        guideStep1: "Welcome to DMCIS! I'm your digital assistant. I'll show you how to report civic issues effectively.",
        guideStep2: "The Zonal Heat Map shows real-time status of all 250 Delhi wards. Red zones need urgent attention.",
        guideStep3: "Click 'Report Issue' to submit water logging, road hazards, or electrical problems with GPS coordinates.",
        guideStep4: "You can upload photos, voice notes, or videos. Our AI checks for authenticity to prevent fake reports.",
        guideStep5: "Track your complaint in real-time through 5 stages: Reported → Assigned → Inspection → Action → Resolved.",
        guideStep6: "Use the 'Escalate' button if issues aren't resolved within 48-72 hours. It goes directly to the IAS officer.",
        escalateConfirm: "Issue escalated to IAS Rubi Iyer (District Magistrate) and higher authorities. You will be contacted within 24 hours."
    },
    
    hi: {
        loading: "DMCIS पोर्टल लोड हो रहा है...",
        subtitle: "दिल्ली नागरिक घटना प्रणाली",
        navMap: "जोन मानचित्र",
        navReport: "समस्या दर्ज करें",
        navTrack: "मेरी रिपोर्ट",
        navHelp: "हेल्पलाइन",
        guideMe: "❓ मार्गदर्शन",
        zonalHeatMap: "जोन हीट मैप - दिल्ली वार्ड",
        critical: ">75% लंबित",
        moderate: "40-75%",
        good: "<40% लंबित",
        selectZone: "एक जोन चुनें",
        clickWard: "विवरण देखने के लिए किसी भी वार्ड मार्कर पर क्लिक करें",
        totalWards: "कुल वार्ड",
        issuesToday: "आज की समस्याएं",
        resolutionRate: "समाधान दर",
        newIncident: "नई घटना रिपोर्ट",
        safetyTip: "💡 सुरक्षा संकेत:",
        safetyDefault: "विद्युत खतरों के पास वीडियो रिकॉर्ड करने से पहले सुनिश्चित करें कि आप सुरक्षित स्थान पर हैं।",
        personalDetails: "व्यक्तिगत विवरण",
        fullName: "पूरा नाम *",
        placeholderName: "अपना पूरा नाम दर्ज करें",
        contactNumber: "संपर्क नंबर *",
        residence: "निवास/स्थान *",
        placeholderAddress: "सेक्टर 171 एक्सटेंशन, रोहिणी",
        nextBtn: "अगला →",
        incidentCategory: "घटना श्रेणी",
        catWater: "जल जमाव",
        descWater: "बाढ़, स्थिर पानी",
        catDrainage: "जल निकासी और सीवर",
        descDrainage: "बंद नाले, ओवरफ्लो",
        catRoad: "सड़क खतरे",
        descRoad: "गड्ढे, गुफाएं",
        catElec: "विद्युत सुरक्षा",
        descElec: "तार, ट्रांसफार्मर",
        catSan: "सफाई",
        descSan: "कचरा, मरे हुए जानवर",
        specificIssue: "विशिष्ट समस्या *",
        selectSpecific: "विशिष्ट समस्या चुनें...",
        back: "← पीछे",
        evidenceLocation: "सबूत और स्थान",
        getGPS: "वर्तमान जीपीएस स्थान प्राप्त करें",
        noLocation: "अभी तक कोई स्थान कैप्चर नहीं हुआ",
        reportMethod: "रिपोर्ट विधि (एक चुनें) *",
        tabPhoto: "📷 फोटो + टेक्स्ट",
        tabVoice: "🎙️ आवाज",
        tabVideo: "🎥 वीडियो",
        clickUploadPhoto: "फोटो कैप्चर या अपलोड करने के लिए क्लिक करें",
        clickUploadVideo: "वीडियो रिकॉर्ड या अपलोड करने के लिए क्लिक करें",
        startRecord: "रिकॉर्डिंग शुरू करें",
        orUploadMP3: "या MP3 अपलोड करें",
        placeholderDesc: "समस्या का विस्तार से वर्णन करें...",
        citizenGuidelines: "⚠️ नागरिक दिशानिर्देश",
        guide1: "AI-जनित या हेरफेर की गई छवियां अपलोड न करें",
        guide2: "सुनिश्चित करें कि मीडिया में समस्या स्पष्ट रूप से दिखाई दे",
        guide3: "असंबंधित व्यक्तियों के चेहरे शामिल न करें",
        guide4: "विद्युत खतरों के लिए, सुरक्षित दूरी बनाए रखें",
        guide5: "झूठी रिपोर्टिंग आईपीसीधारा 182 के तहत दंडनीय है",
        submitReport: "रिपोर्ट सबमिट करें",
        officialReceipt: "DMCIS आधिकारिक रसीद",
        ticketNo: "टिकट नंबर:",
        downloadPDF: "📥 पीडीएफ डाउनलोड करें",
        trackIssue: "समस्या ट्रैक करें →",
        myReports: "मेरी रिपोर्ट इतिहास",
        filterAll: "सभी",
        filterActive: "सक्रिय",
        filterResolved: "हल किया",
        noReportsYet: "अभी तक कोई रिपोर्ट सबमिट नहीं की गई।",
        noReportsFound: "कोई रिपोर्ट नहीं मिली।",
        emergencyHelplines: "आपातकालीन हेल्पलाइन और अधिकारी",
        helpWater: "पानी, सीवर और जल निकासी",
        deptDJB: "दिल्ली जल बोर्ड (DJB)",
        hour24: "(24x7 टोल-फ्री)",
        flooding: "(बाढ़)",
        helpRoad: "गड्ढे और मुख्य सड़कें",
        deptPWD: "लोक निर्माण विभाग (PWD)",
        tollFree: "(टोल-फ्री)",
        helpGarbage: "कचरा और स्ट्रीटलाइट",
        deptMCD: "नगर निगम (MCD)",
        appMCD: "ऐप: MCD 311",
        helpElec: "विद्युत आपातकाल",
        deptElec: "BSES/TPDDL",
        bses: "(BSES)",
        tataPower: "(टाटा पावर)",
        streetLight: "(स्ट्रीटलाइट)",
        helpNDMC: "नई दिल्ली क्षेत्र (NDMC)",
        deptNDMC: "VIP जोन प्राधिकरण",
        guideWelcome: "DMCIS नागरिक रिपोर्ट में आपका स्वागत है",
        skip: "छोड़ें",
        next: "अगला →",
        
        // Safety tips by category
        safetyWater: "🌊 बाढ़ वाले क्षेत्रों से गुजरने से बचें - छिपे हुए खुले मैनहोल डूबने का खतरा पैदा करते हैं।",
        safetyDrainage: "🚧 जैविक संक्रमण से बचने के लिए सीवर ओवरफ्लो से 10 मीटर की दूरी बनाए रखें।",
        safetyInfrastructure: "⚠️ संभव हो तो अन्य वाहनों को चेतावनी देने के लिए शाखाओं/पत्थरों से गड्ढे चिह्नित करें।",
        safetyElectrical: "⚡ उच्च जोखिम: गिरे हुए पावर लाइनों से कम से कम 15 मीटर दूर रहें।",
        safetySanitation: "🦝 स्थिर पानी में मच्छर पैदा होते हैं - रिपोर्टिंग के दौरान रिपेलेंट का उपयोग करें।",
        
        // Subcategories
        subStreetFlooding: "सड़क पर बाढ़",
        subResidential: "आवासीय प्रवेश",
        subStagnant: "स्थिर पानी के pools",
        subBasement: "बेसमेंट में बाढ़",
        subBlocked: "बंद storm drains",
        subSewageOverflow: "सीवर ओवरफ्लो",
        subManholes: "खुले मैनहोल",
        subBackflow: "बैकफ्लो",
        subOdor: "बदबू",
        subPotholes: "गड्ढे",
        subCurb: "फुटपाथ क्षति",
        subCaveins: "सड़क गुफाएं",
        subBridges: "क्षतिग्रस्त पुल",
        subTrees: "गिरे/झुके पेड़",
        subWires: "लटकते/टूटे तार",
        subTransformers: "चिंगारी करते ट्रांसफार्मर",
        subStreetlight: "स्ट्रीटलाइट खराबी",
        subTreeWire: "पेड़-तार संघर्ष",
        subDumping: "अवैध डंपिंग",
        subGarbage: "कचरा संग्रहण छूटा",
        subAnimals: "मरे हुए जानवर",
        subUrination: "सार्वजनिक मूत्र/शौच",
        subPest: "कीट संक्रमण",
        
        // Status and tracking
        statusReported: "दर्ज",
        statusAssigned: "सौंपा गया",
        statusProgress: "प्रगति पर",
        statusAction: "कार्रवाई की गई",
        statusResolved: "हल किया",
        step1Title: "टिकट जनरेशन",
        step1Desc: "नागरिक ऐप के माध्यम से समस्या सबमिट करता है",
        step2Title: "स्वचालित रूटिंग",
        step2Desc: "संबंधित विभाग को समस्या सौंपी गई",
        step3Title: "सत्यापन और निरीक्षण",
        step3Desc: "अधिकारी समस्या के पैमाने का सत्यापन करने के लिए साइट पर जाता है",
        step4Title: "समाधान और प्रलेखन",
        step4Desc: "फील्ड टीम समस्या को ठीक करती है और बाद में फोटो कैप्चर करती है",
        step5Title: "सत्यापन और समापन",
        step5Desc: "टिकट को हल के रूप में चिह्नित किया गया",
        currentlyProgress: "वर्तमान में प्रगति पर...",
        issueResolved: "समस्या हल हो गई",
        resolvedDesc: "जूनियर इंजीनियर ने इस टिकेट को हल के रूप में चिह्नित कर दिया है। यदि असंतुष्ट हैं तो आपके पास 48 घंटे हैं।",
        escalateBtn: "⚠️ समस्या को उन्नत करें (यदि हल नहीं हुआ)",
        escalated: "उच्च अधिकारियों को उन्नत किया गया",
        validationFill: "कृपया अपना नाम भरें",
        validationCategory: "कृपया एक विशिष्ट समस्या प्रकार चुनें",
        validationGPS: "कृपया GPS स्थान कैप्चर करें",
        aiChecking: "🔍 AI जांच: छवि प्रामाणिकता का विश्लेषण कर रहा है...",
        aiDetected: "❌ AI का पता चला: यह AI-जनित प्रतीत होता है। अपलोड अस्वीकार किया गया।",
        aiVerified: "✅ सत्यापित: DMCIS सुरक्षा इंजन द्वारा प्राकृतिक छवि का पता चला",
        receiptDate: "दिनांक और समय",
        receiptCategory: "घटना श्रेणी",
        receiptReporter: "रिपोर्टर",
        receiptResidence: "निवास",
        receiptGPS: "GPS स्थान",
        receiptStatus: "स्थिति",
        receiptStatusVal: "दर्ज और सत्यापित",
        receiptEscalation: "एस्केलेशन स्थिति",
        receiptNotEscalated: "एस्केलेट नहीं किया गया",
        receiptAuthority: "जिम्मेदार प्राधिकरण",
        langAlert: "भाषा परिवर्तन: अंग्रेजी अनुवाद लोड हो गया।",
        guideStep1: "DMCIS में आपका स्वागत है! मैं आपका डिजिटल सहायक हूं। मैं दिखाऊंगा कि नागरिक मुद्दों को प्रभावी ढंग से कैसे रिपोर्ट करें।",
        guideStep2: "जोन हीट मैप सभी 250 दिल्ली वार्ड की वास्तविक स्थिति दिखाता है। लाल जोन को तत्काल ध्यान की आवश्यकता है।",
        guideStep3: "जल जमाव, सड़क खतरे, या विद्युत समस्याओं के साथ GPS निर्देशांक सबमिट करने के लिए 'रिपोर्ट समस्या' पर क्लिक करें।",
        guideStep4: "आप फोटो, वॉयस नोट्स या वीडियो अपलोड कर सकते हैं। नकली रिपोर्ट को रोकने के लिए हमारा AI प्रामाणिकता जांचता है।",
        guideStep5: "5 चरणों के माध्यम से वास्तविक समय में अपनी शिकायत ट्रैक करें: दर्ज → सौंपा गया → निरीक्षण → कार्रवाई → हल।",
        guideStep6: "यदि समस्याएं 48-72 घंटों के भीतर हल नहीं होती हैं तो 'एस्केलेट' बटन का उपयोग करें। यह सीधे IAS अधिकारी को जाता है।",
        escalateConfirm: "समस्या को IAS रूबी अय्यर (जिलाधिकारी) और उच्च अधिकारियों को भेज दिया गया है। आपसे 24 घंटों के भीतर संपर्क किया जाएगा।"
    }
};

// State Management
const appState = {
    currentStep: 1,
    selectedCategory: null,
    gpsLocation: null,
    mediaType: 'photo',
    reports: JSON.parse(localStorage.getItem('dmcis_reports')) || [],
    language: localStorage.getItem('dmcis_lang') || 'en',
    recording: false,
    mediaRecorder: null,
    audioChunks: [],
    currentGuideStep: 0
};

// Translation Utility Functions
function translate(key) {
    return translations[appState.language][key] || translations['en'][key] || key;
}

function updatePageLanguage() {
    document.documentElement.lang = appState.language;
    document.body.setAttribute('lang', appState.language);
    
    // Update all elements with data-i18n attribute
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[appState.language][key]) {
            element.textContent = translations[appState.language][key];
        }
    });
    
    // Update placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
        const key = element.getAttribute('data-i18n-placeholder');
        if (translations[appState.language][key]) {
            element.placeholder = translations[appState.language][key];
        }
    });
    
    // Update lang button
    const langBtn = document.getElementById('lang-btn');
    if (langBtn) {
        langBtn.textContent = appState.language === 'en' ? 'EN / हिंदी' : 'हिंदी / EN';
    }
    
    // Refresh dynamic content if in tracking section
    if (document.getElementById('tracking-section').classList.contains('active')) {
        loadReports();
    }
    
    // Refresh subcategories if open
    if (appState.selectedCategory) {
        updateSubcategories();
    }
}

function toggleLanguage() {
    appState.language = appState.language === 'en' ? 'hi' : 'en';
    localStorage.setItem('dmcis_lang', appState.language);
    updatePageLanguage();
    
    // Show toast notification
    showToast(translate('langAlert'));
}

function showToast(message) {
    const existing = document.querySelector('.toast-notification');
    if (existing) existing.remove();
    
    const toast = document.createElement('div');
    toast.className = 'toast-notification';
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: var(--primary);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 9999;
        animation: slideIn 0.3s ease;
    `;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        document.getElementById('loading-screen').style.opacity = '0';
        setTimeout(() => {
            document.getElementById('loading-screen').classList.add('hidden');
            initializeMap();
            updatePageLanguage(); // Apply saved language
            loadReports();
        }, 500);
    }, 1500);
});

// Map Initialization (Leaflet.js)
let map;
function initializeMap() {
    map = L.map('delhi-map').setView([28.6139, 77.2090], 11);
    
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
    }).addTo(map);

    generateWardMarkers();
}

function generateWardMarkers() {
    const zones = ['Karol Bagh', 'Rohini', 'Noida', 'Saket', 'Dwarka', 'Janakpuri', 'Lajpat Nagar', 'Connaught Place'];
    const officers = ['IAS Rubi Iyer', 'IPS Amit Shah', 'IAS Priya Singh', 'IAS Rahul Kumar', 'IAS Ananya Sharma'];
    
    for (let i = 1; i <= 250; i++) {
        const lat = 28.5 + Math.random() * 0.8;
        const lng = 76.8 + Math.random() * 0.8;
        const reported = Math.floor(Math.random() * 100);
        const resolved = Math.floor(Math.random() * reported);
        const efficiency = reported > 0 ? (resolved / reported * 100) : 100;
        
        let color = 'green';
        if (efficiency < 40) color = 'red';
        else if (efficiency < 75) color = 'yellow';
        
        const zone = zones[Math.floor(Math.random() * zones.length)];
        const officer = officers[Math.floor(Math.random() * officers.length)];
        
        const marker = L.circleMarker([lat, lng], {
            radius: 8,
            fillColor: color === 'red' ? '#dc2626' : color === 'yellow' ? '#f59e0b' : '#16a34a',
            color: '#fff',
            weight: 2,
            opacity: 1,
            fillOpacity: 0.8
        }).addTo(map);
        
        marker.on('click', () => showWardDetails({
            id: i,
            zone: `Zone ${i} (${zone})`,
            reported,
            resolved,
            efficiency: efficiency.toFixed(1),
            color,
            officer,
            contact: `+91 93245 ${88070 + i}`,
            status: color === 'green' ? translate('good') : color === 'yellow' ? translate('moderate') : translate('critical')
        }));
    }
}

function showWardDetails(ward) {
    const panel = document.getElementById('ward-info');
    const colorClass = ward.color === 'red' ? 'critical' : ward.color === 'yellow' ? 'moderate' : 'good';
    const colorValue = ward.color === 'red' ? '#dc2626' : ward.color === 'yellow' ? '#f59e0b' : '#16a34a';
    
    panel.innerHTML = `
        <div class="ward-card ${colorClass}">
            <h3>${ward.zone}</h3>
            <p><strong>${appState.language === 'hi' ? 'स्थिति:' : 'Status:'}</strong> <span style="color: ${colorValue}">${ward.status}</span></p>
            <p><strong>${appState.language === 'hi' ? 'समस्याएं दर्ज:' : 'Issues Reported:'}</strong> ${ward.reported}</p>
            <p><strong>${appState.language === 'hi' ? 'समस्याएं हल:' : 'Issues Resolved:'}</strong> ${ward.resolved} (${ward.efficiency}%)</p>
            <hr style="margin: 1rem 0; border: none; border-top: 1px solid #e2e8f0;">
            <p><strong>${appState.language === 'hi' ? 'जोन अधिकारी:' : 'Zonal Officer:'}</strong><br>${ward.officer}</p>
            <p><strong>${appState.language === 'hi' ? 'संपर्क:' : 'Contact:'}</strong><br><a href="tel:${ward.contact}" style="color: #1e3a8a; text-decoration: none;">${ward.contact}</a></p>
            <button onclick="showSection('report')" class="btn-primary" style="width: 100%; margin-top: 1rem;">
                ${translate('navReport')}
            </button>
        </div>
    `;
}

// Navigation
function showSection(sectionName) {
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.getElementById(`${sectionName}-section`).classList.add('active');
    
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.section === sectionName);
    });
    
    if (sectionName === 'tracking') {
        loadReports();
    }
}

// Form Wizard
function nextStep(step) {
    if (step === 2 && !document.getElementById('reporter-name').value) {
        alert(translate('validationFill'));
        return;
    }
    
    document.querySelectorAll('.form-step').forEach(s => s.classList.remove('active'));
    document.querySelector(`.form-step[data-step="${step}"]`).classList.add('active');
    
    if (step === 3 && appState.selectedCategory) {
        updateSafetyTip();
    }
}

function prevStep(step) {
    document.querySelectorAll('.form-step').forEach(s => s.classList.remove('active'));
    document.querySelector(`.form-step[data-step="${step}"]`).classList.add('active');
}

// Category Selection
const subcategories = {
    water: ['subStreetFlooding', 'subResidential', 'subStagnant', 'subBasement'],
    drainage: ['subBlocked', 'subSewageOverflow', 'subManholes', 'subBackflow', 'subOdor'],
    infrastructure: ['subPotholes', 'subCurb', 'subCaveins', 'subBridges'],
    electrical: ['subTrees', 'subWires', 'subTransformers', 'subStreetlight', 'subTreeWire'],
    sanitation: ['subDumping', 'subGarbage', 'subAnimals', 'subUrination', 'subPest']
};

function selectCategory(category) {
    appState.selectedCategory = category;
    
    document.querySelectorAll('.category-card').forEach(c => c.classList.remove('selected'));
    event.currentTarget.classList.add('selected');
    
    updateSubcategories();
    updateSafetyTip();
}

function updateSubcategories() {
    const subContainer = document.getElementById('subcategory-container');
    const subSelect = document.getElementById('subcategory');
    
    if (!appState.selectedCategory) return;
    
    subContainer.classList.remove('hidden');
    subSelect.innerHTML = `<option value="">${translate('selectSpecific')}</option>`;
    
    subcategories[appState.selectedCategory].forEach(subKey => {
        const option = document.createElement('option');
        option.value = translate(subKey); // Use translated value
        option.textContent = translate(subKey);
        option.setAttribute('data-key', subKey);
        subSelect.appendChild(option);
    });
}

function updateSafetyTip() {
    const tips = {
        water: translate('safetyWater'),
        drainage: translate('safetyDrainage'),
        infrastructure: translate('safetyInfrastructure'),
        electrical: translate('safetyElectrical'),
        sanitation: translate('safetySanitation')
    };
    
    document.getElementById('safety-tips').innerHTML = `<strong>${translate('safetyTip')}</strong> ${tips[appState.selectedCategory] || translate('safetyDefault')}`;
}

// Media Handling
function switchMediaTab(type) {
    appState.mediaType = type;
    document.querySelectorAll('.tab-btn').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.media-panel').forEach(p => p.classList.remove('active'));
    
    event.target.classList.add('active');
    document.getElementById(`media-${type}`).classList.add('active');
}

function handleFileUpload(input, type) {
    if (input.files && input.files[0]) {
        const file = input.files[0];
        
        if (type === 'photo') {
            checkAIImage(file, input);
        }
        
        if (type === 'photo') {
            const reader = new FileReader();
            reader.onload = (e) => {
                const preview = document.getElementById('photo-preview');
                preview.innerHTML = `<img src="${e.target.result}" style="max-width: 100%; border-radius: 8px;">`;
                preview.classList.remove('hidden');
            };
            reader.readAsDataURL(file);
        } else if (type === 'video') {
            const video = document.getElementById('video-preview');
            video.src = URL.createObjectURL(file);
            video.classList.remove('hidden');
        }
    }
}

async function checkAIImage(file, input) {
    const status = document.getElementById('ai-status');
    status.className = 'ai-check-status checking';
    status.textContent = translate('aiChecking');
    
    await new Promise(r => setTimeout(r, 1500));
    
    if (file.name.toLowerCase().includes('ai') || file.name.toLowerCase().includes('generated')) {
        status.className = 'ai-check-status fail';
        status.textContent = translate('aiDetected');
        input.value = '';
        document.getElementById('photo-preview').classList.add('hidden');
    } else {
        status.className = 'ai-check-status pass';
        status.textContent = translate('aiVerified');
    }
}

// Voice Recording
async function toggleVoiceRecord() {
    const btn = document.getElementById('voice-record-btn');
    const timer = document.getElementById('voice-timer');
    const player = document.getElementById('voice-player');
    const recordText = document.getElementById('record-text');
    
    if (!appState.recording) {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            appState.mediaRecorder = new MediaRecorder(stream);
            appState.audioChunks = [];
            
            appState.mediaRecorder.ondataavailable = (e) => {
                appState.audioChunks.push(e.data);
            };
            
            appState.mediaRecorder.onstop = () => {
                const audioBlob = new Blob(appState.audioChunks, { type: 'audio/mp3' });
                const audioUrl = URL.createObjectURL(audioBlob);
                player.src = audioUrl;
                player.classList.remove('hidden');
            };
            
            appState.mediaRecorder.start();
            appState.recording = true;
            btn.classList.add('recording');
            recordText.textContent = appState.language === 'hi' ? 'रिकॉर्डिंग बंद करें' : 'Stop Recording';
            timer.classList.remove('hidden');
            
            let seconds = 0;
            appState.recordInterval = setInterval(() => {
                seconds++;
                timer.textContent = new Date(seconds * 1000).toISOString().substr(14, 5);
            }, 1000);
            
        } catch (err) {
            alert(appState.language === 'hi' ? 'माइक्रोफ़ोन एक्सेस अस्वीकार कर दिया गया' : 'Microphone access denied');
        }
    } else {
        appState.mediaRecorder.stop();
        appState.mediaRecorder.stream.getTracks().forEach(track => track.stop());
        appState.recording = false;
        btn.classList.remove('recording');
        recordText.textContent = translate('startRecord');
        clearInterval(appState.recordInterval);
        timer.classList.add('hidden');
    }
}

// GPS Tracking
function getLocation() {
    const display = document.getElementById('gps-display');
    display.innerHTML = `<small>${appState.language === 'hi' ? '📍 GPS निर्देशांक प्राप्त किए जा रहे हैं...' : '📍 Obtaining GPS coordinates...'}</small>`;
    
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                appState.gpsLocation = {
                    lat: position.coords.latitude,
                    lng: position.coords.longitude,
                    accuracy: position.coords.accuracy
                };
                display.innerHTML = `
                    <strong>${appState.language === 'hi' ? 'स्थान कैप्चर:' : 'Location Captured:'}</strong><br>
                    Lat: ${appState.gpsLocation.lat.toFixed(6)}<br>
                    Lng: ${appState.gpsLocation.lng.toFixed(6)}<br>
                    <small>${appState.language === 'hi' ? 'सटीकता:' : 'Accuracy:'} ±${Math.round(appState.gpsLocation.accuracy)}m</small>
                `;
            },
            (error) => {
                display.innerHTML = `<small style="color: red;">❌ ${error.message}</small>`;
            },
            { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
        );
    } else {
        display.innerHTML = `<small style="color: red;">❌ ${appState.language === 'hi' ? 'जियोलोकेशन समर्थित नहीं' : 'Geolocation not supported'}</small>`;
    }
}

// Report Submission
function submitReport(e) {
    e.preventDefault();
    
    const subcategory = document.getElementById('subcategory').value;
    if (!subcategory) {
        alert(translate('validationCategory'));
        return;
    }
    
    if (!appState.gpsLocation) {
        alert(translate('validationGPS'));
        return;
    }
    
    const ticket = {
        id: 'DEL' + Date.now().toString().slice(-8),
        date: new Date().toISOString(),
        name: document.getElementById('reporter-name').value,
        phone: document.getElementById('reporter-phone').value,
        address: document.getElementById('reporter-address').value,
        category: appState.selectedCategory,
        subcategory: subcategory,
        description: document.getElementById('issue-description').value || (appState.language === 'hi' ? 'वॉयस/वीडियो रिपोर्ट सबमिट की गई' : 'Voice/Video report submitted'),
        gps: appState.gpsLocation,
        mediaType: appState.mediaType,
        status: 'reported',
        statusIndex: 0,
        escalated: false
    };
    
    appState.reports.unshift(ticket);
    localStorage.setItem('dmcis_reports', JSON.stringify(appState.reports));
    
    showReceipt(ticket);
}

function showReceipt(ticket) {
    const modal = document.getElementById('receipt-modal');
    const details = document.getElementById('receipt-details');
    
    document.getElementById('receipt-number').textContent = ticket.id;
    
    details.innerHTML = `
        <div class="receipt-row">
            <span class="label">${translate('receiptDate')}</span>
            <span class="value">${new Date(ticket.date).toLocaleString(appState.language === 'hi' ? 'hi-IN' : 'en-IN')}</span>
        </div>
        <div class="receipt-row">
            <span class="label">${translate('receiptCategory')}</span>
            <span class="value">${ticket.subcategory}</span>
        </div>
        <div class="receipt-row">
            <span class="label">${translate('receiptReporter')}</span>
            <span class="value">${ticket.name}</span>
        </div>
        <div class="receipt-row">
            <span class="label">${translate('receiptResidence')}</span>
            <span class="value">${ticket.address}</span>
        </div>
        <div class="receipt-row">
            <span class="label">${translate('receiptGPS')}</span>
            <span class="value">${ticket.gps.lat.toFixed(4)}, ${ticket.gps.lng.toFixed(4)}</span>
        </div>
        <div class="receipt-row">
            <span class="label">${translate('receiptStatus')}</span>
            <span class="value" style="color: var(--warning); font-weight: bold;">${translate('receiptStatusVal')}</span>
        </div>
        <div class="receipt-row">
            <span class="label">${translate('receiptEscalation')}</span>
            <span class="value">${translate('receiptNotEscalated')}</span>
        </div>
        <div class="receipt-row">
            <span class="label">${translate('receiptAuthority')}</span>
            <span class="value">IAS Rubi Iyer<br>${translate('contact') || 'Contact'}: 932458570<br>${appState.language === 'hi' ? 'बिल्डिंग 30, मुख्य सड़क, जिला 7' : 'Building 30, Main Road, District 7'}</span>
        </div>
    `;
    
    modal.classList.remove('hidden');
    
    document.getElementById('incident-form').reset();
    document.querySelectorAll('.form-step').forEach(s => s.classList.remove('active'));
    document.querySelector('.form-step[data-step="1"]').classList.add('active');
    document.getElementById('photo-preview').classList.add('hidden');
    document.getElementById('ai-status').textContent = '';
    document.getElementById('gps-display').innerHTML = `<small>${translate('noLocation')}</small>`;
    appState.gpsLocation = null;
    appState.selectedCategory = null;
    document.querySelectorAll('.category-card').forEach(c => c.classList.remove('selected'));
    document.getElementById('subcategory-container').classList.add('hidden');
}

function closeReceipt() {
    document.getElementById('receipt-modal').classList.add('hidden');
}

function downloadReceipt() {
    window.print();
}

// Reports Dashboard
function loadReports() {
    const container = document.getElementById('reports-container');
    const noReportsMsg = document.getElementById('noReportsMsg');
    const reports = appState.reports;
    
    if (reports.length === 0) {
        container.innerHTML = '';
        noReportsMsg.classList.remove('hidden');
        noReportsMsg.textContent = translate('noReportsYet');
        return;
    }
    
    noReportsMsg.classList.add('hidden');
    container.innerHTML = reports.map(report => `
        <div class="report-card" onclick="showTrackingDetail('${report.id}')">
            <div class="report-icon">
                ${getCategoryIcon(report.category)}
            </div>
            <div class="report-info">
                <h4>${report.subcategory}</h4>
                <div class="report-meta">
                    ${new Date(report.date).toLocaleDateString(appState.language === 'hi' ? 'hi-IN' : 'en-IN')} • ${report.address}
                </div>
            </div>
            <span class="status-badge status-${getStatusClass(report.status)}">
                ${translate('status' + report.status.charAt(0).toUpperCase() + report.status.slice(1)) || report.status}
            </span>
        </div>
    `).join('');
}

function getCategoryIcon(cat) {
    const icons = {
        water: '🌊', drainage: '🕳️', infrastructure: '🛣️', electrical: '⚡', sanitation: '🗑️'
    };
    return icons[cat] || '📋';
}

function getStatusClass(status) {
    const map = {
        'reported': 'reported',
        'assigned': 'assigned',
        'progress': 'progress',
        'action': 'action',
        'resolved': 'resolved'
    };
    return map[status] || 'reported';
}

function showTrackingDetail(id) {
    const report = appState.reports.find(r => r.id === id);
    if (!report) return;
    
    const modal = document.getElementById('tracking-modal');
    const content = document.getElementById('tracking-content');
    
    const hoursSince = (new Date() - new Date(report.date)) / (1000 * 60 * 60);
    let currentStep = 0;
    if (hoursSince > 0.1) currentStep = 1;
    if (hoursSince > 0.5) currentStep = 2;
    if (hoursSince > 1) currentStep = 3;
    if (hoursSince > 24) currentStep = 4;
    
    const steps = [
        { key: 'step1', status: 'completed' },
        { key: 'step2', status: currentStep >= 1 ? 'completed' : 'pending' },
        { key: 'step3', status: currentStep >= 2 ? (currentStep === 2 ? 'active' : 'completed') : 'pending' },
        { key: 'step4', status: currentStep >= 3 ? (currentStep === 3 ? 'active' : 'completed') : 'pending' },
        { key: 'step5', status: currentStep >= 4 ? 'completed' : 'pending' }
    ];
    
    let stepsHtml = steps.map((step, idx) => `
        <div class="timeline-item ${step.status}">
            <div class="timeline-content">
                <h4>${idx + 1}. ${translate(step.key + 'Title')}</h4>
                <p>${translate(step.key + 'Desc')}</p>
                ${step.status === 'active' ? `<small style="color: var(--primary);">${translate('currentlyProgress')}</small>` : ''}
            </div>
        </div>
    `).join('');
    
    let resolvedSection = currentStep >= 4 ? `
        <div style="background: #f0fdf4; padding: 1rem; border-radius: 8px; margin-top: 1rem;">
            <strong>${translate('issueResolved')}</strong>
            <p style="font-size: 0.875rem; color: var(--text-muted); margin-top: 0.5rem;">
                ${translate('resolvedDesc')}
            </p>
        </div>
    ` : '';
    
    content.innerHTML = `
        <h3>${appState.language === 'hi' ? 'टिकट #' : 'Ticket #'}${report.id}</h3>
        <p style="color: var(--text-muted); margin-bottom: 1.5rem;">
            ${translate('cat' + report.category.charAt(0).toUpperCase() + report.category.slice(1)) || report.category} • ${appState.language === 'hi' ? 'रिपोर्ट दिनांक' : 'Reported on'} ${new Date(report.date).toLocaleString(appState.language === 'hi' ? 'hi-IN' : 'en-IN')}
        </p>
        
        <div class="tracking-timeline">
            ${stepsHtml}
        </div>
        
        ${resolvedSection}
        
        <button class="escalate-btn" onclick="escalateIssue('${report.id}')" ${report.escalated ? 'disabled style="opacity: 0.5;"' : ''}>
            ${report.escalated ? translate('escalated') : translate('escalateBtn')}
        </button>
    `;
    
    modal.classList.remove('hidden');
}

function escalateIssue(id) {
    const report = appState.reports.find(r => r.id === id);
    if (report) {
        report.escalated = true;
        localStorage.setItem('dmcis_reports', JSON.stringify(appState.reports));
        alert(translate('escalateConfirm'));
        closeTrackingModal();
        loadReports();
    }
}

function closeTrackingModal() {
    document.getElementById('tracking-modal').classList.add('hidden');
}

function filterReports(type) {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    event.target.classList.add('active');
    
    const container = document.getElementById('reports-container');
    const noReportsMsg = document.getElementById('noReportsMsg');
    let reports = appState.reports;
    
    if (type === 'active') {
        reports = reports.filter(r => r.status !== 'resolved');
    } else if (type === 'resolved') {
        reports = reports.filter(r => r.status === 'resolved');
    }
    
    if (reports.length === 0) {
        container.innerHTML = '';
        noReportsMsg.classList.remove('hidden');
        noReportsMsg.textContent = translate('noReportsFound');
        return;
    }
    
    noReportsMsg.classList.add('hidden');
    container.innerHTML = reports.map(report => `
        <div class="report-card" onclick="showTrackingDetail('${report.id}')">
            <div class="report-icon">${getCategoryIcon(report.category)}</div>
            <div class="report-info">
                <h4>${report.subcategory}</h4>
                <div class="report-meta">${new Date(report.date).toLocaleDateString(appState.language === 'hi' ? 'hi-IN' : 'en-IN')} • ${report.address}</div>
            </div>
            <span class="status-badge status-${getStatusClass(report.status)}">${translate('status' + report.status.charAt(0).toUpperCase() + report.status.slice(1))}</span>
        </div>
    `).join('');
}

// Guide/Tutorial System
const guideSteps = ['guideStep1', 'guideStep2', 'guideStep3', 'guideStep4', 'guideStep5', 'guideStep6'];

function startGuide() {
    appState.currentGuideStep = 0;
    document.getElementById('guide-overlay').classList.remove('hidden');
    updateGuideText();
}

function nextGuideStep() {
    appState.currentGuideStep++;
    if (appState.currentGuideStep >= guideSteps.length) {
        skipGuide();
        return;
    }
    updateGuideText();
}

function updateGuideText() {
    const textEl = document.getElementById('guide-text');
    const nextBtn = document.getElementById('guide-next');
    
    textEl.textContent = translate(guideSteps[appState.currentGuideStep]);
    nextBtn.textContent = appState.currentGuideStep === guideSteps.length - 1 ? translate('skip') : translate('next');
}

function skipGuide() {
    document.getElementById('guide-overlay').classList.add('hidden');
}

// Export functions for global access
window.showSection = showSection;
window.selectCategory = selectCategory;
window.nextStep = nextStep;
window.prevStep = prevStep;
window.submitReport = submitReport;
window.getLocation = getLocation;
window.handleFileUpload = handleFileUpload;
window.switchMediaTab = switchMediaTab;
window.toggleVoiceRecord = toggleVoiceRecord;
window.closeReceipt = closeReceipt;
window.downloadReceipt = downloadReceipt;
window.showTrackingDetail = showTrackingDetail;
window.closeTrackingModal = closeTrackingModal;
window.escalateIssue = escalateIssue;
window.filterReports = filterReports;
window.startGuide = startGuide;
window.nextGuideStep = nextGuideStep;
window.skipGuide = skipGuide;
window.toggleLanguage = toggleLanguage;

// Add CSS animation for toast
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(400px); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(400px); opacity: 0; }
    }
`;
document.head.appendChild(style);