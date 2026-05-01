
(function () {
    'use strict';

    // ══════════════════════════════════════════
    //  INTERNATIONALIZATION (i18n) ENGINE
    //  10 Languages for global accessibility
    // ══════════════════════════════════════════

    const TRANSLATIONS = {
        en: {
            skip_to_content: 'Skip to content',
            nav_classify: 'Classify', nav_history: 'History', nav_analytics: 'Analytics',
            nav_how: 'How It Works', nav_faq: 'FAQ', nav_safety: 'Safety Tips',
            hero_badge: 'AI-Powered Protection',
            hero_title_1: 'Detect Email Spam', hero_title_2: 'Instantly with AI',
            hero_subtitle: 'Trained on 78,000+ real emails via Naive Bayes ML + Heuristic Analysis. Detect spam, phishing, and scam emails with threat-level scoring. 100% private — your data never leaves your browser.',
            hero_cta: 'Try It Now — Free', hero_install: 'Install App',
            hero_analyzed: 'Emails Analyzed', hero_caught: 'Spam Caught', hero_accuracy: 'Accuracy',
            feat_ml: 'Naive Bayes ML', feat_heuristic: 'Heuristic Analysis', feat_threat: 'Threat Scoring', feat_offline: 'Works Offline', feat_languages: '10 Languages',
            trust_private: '100% Private', trust_free: 'Free Forever', trust_noserver: 'No Server Required', trust_accessible: 'Accessible',
            msb_docs: 'Training Docs', msb_features: 'Word Features', msb_bigrams: 'Bigrams', msb_client: '100% Client-Side',
            cls_title_1: 'Email', cls_title_2: 'Classifier', cls_subtitle: 'Paste your email content below and let our AI analyze it',
            mode_single: 'Single', mode_bulk: 'Bulk Mode',
            input_title: 'Email Content', input_placeholder: 'Paste your email content here or drag & drop a file above...\n\nExample: Congratulations! You\'ve won a $1000 gift card.',
            drop_title: 'Drag & drop an email file here', drop_subtitle: '.eml, .txt, or .msg files', drop_active: 'Drop it to analyze!',
            btn_analyze: 'Analyze Email', btn_clear: 'Clear', btn_export: 'Export', btn_copy: 'Copy', btn_share: 'Share',
            btn_bulk: 'Analyze All', btn_details: 'Show Details', btn_hide_details: 'Hide Details', btn_clear_all: 'Clear All',
            bulk_placeholder: 'Paste multiple emails separated by --- (three dashes on their own line)',
            sample_label: 'Try a sample:',
            result_title: 'Analysis Result', result_placeholder: 'Enter an email and click Analyze to see results',
            threat_title: 'Threat Level', threat_safe: 'This email appears safe',
            confidence_label: 'confidence', spam_prob: 'Spam Probability', ham_prob: 'Ham Probability', top_keywords: 'Top Keywords',
            url_title: 'Detected URLs', verdict_title: 'Why this result?',
            bulk_title: 'Bulk Analysis Results',
            th_snippet: 'Email Snippet', th_result: 'Result', th_confidence: 'Confidence', th_threat: 'Threat', th_date: 'Date',
            hist_title_1: 'Classification', hist_title_2: 'History', hist_subtitle: 'Review your previously analyzed emails',
            hist_empty: 'No emails classified yet. Start analyzing!',
            filter_all: 'All', filter_spam: 'Spam', filter_ham: 'Ham',
            analytics_title_1: 'Live', analytics_title_2: 'Analytics', analytics_subtitle: 'Real-time statistics from your classifications',
            stat_total: 'Total Classified', stat_spam: 'Spam Detected', stat_ham: 'Legitimate Emails', stat_rate: 'Spam Rate',
            chart_dist: 'Distribution', chart_conf: 'Confidence Breakdown', chart_empty: 'Classify some emails to see the chart',
            tips_title_1: 'Email', tips_title_2: 'Safety Tips', tips_subtitle: 'Protect yourself from phishing, scams, and malicious emails',
            tip1_title: 'Check URLs Before Clicking', tip1_desc: 'Hover over links to see the actual URL. Legitimate companies use their own domain.',
            tip2_title: 'Watch for Generic Greetings', tip2_desc: '"Dear Customer" instead of your name? Real companies usually know who you are.',
            tip3_title: 'Beware of Urgency Tactics', tip3_desc: '"Act NOW!" — Scammers create panic to stop you from thinking clearly.',
            tip4_title: 'Never Open Suspicious Attachments', tip4_desc: 'Unexpected .exe, .zip, or .js files could contain malware.',
            tip5_title: "Verify the Sender's Email", tip5_desc: 'Check the actual email address, not just the display name.',
            tip6_title: 'Never Share Passwords via Email', tip6_desc: 'No legitimate company will ever ask for your password through email.',
            how_title_1: 'How It', how_title_2: 'Works', how_subtitle: 'The multi-layered science behind our spam detection',
            step1_title: 'Tokenization', step1_desc: 'Email is broken into words and bigrams. Stop words and noise are removed.',
            step2_title: 'Probability Scoring', step2_desc: 'Trained on 78K+ emails — word and bigram features scored with Laplace smoothing.',
            step3_title: 'Heuristic Analysis', step3_desc: 'Rule-based scoring detects caps, punctuation, URLs, money patterns, and more.',
            step4_title: 'Ensemble Verdict', step4_desc: 'Bayes and heuristic scores combine in a 70/30 weighted ensemble.',
            faq_title_1: 'Frequently Asked', faq_title_2: 'Questions', faq_subtitle: 'Everything you need to know about SpamShield',
            faq1_q: 'Is my email data sent to any server?', faq1_a: 'Absolutely not. SpamShield runs 100% in your browser. Your email content never leaves your device.',
            faq2_q: 'How accurate is the spam detection?', faq2_a: 'Our model achieves ~98% accuracy using Naive Bayes + 10+ heuristic rules on 78,402 training documents.',
            faq3_q: 'Does it work offline?', faq3_a: 'Yes! SpamShield is a Progressive Web App. Once loaded, it works fully offline.',
            faq4_q: 'What languages are supported?', faq4_a: 'The interface supports 10 languages. The spam model works best with English but detects common patterns in any language.',
            faq5_q: 'Can I install SpamShield on my phone?', faq5_a: 'Yes! Use "Add to Home Screen" in your browser. It works like a native app.',
            faq6_q: 'Is SpamShield free to use?', faq6_a: 'Yes, completely free, no ads, no premium tiers, no hidden costs.',
            shortcuts_title: 'Keyboard Shortcuts', shortcut_analyze: 'Analyze Email', shortcut_clear: 'Clear Input', shortcut_export: 'Export Report', shortcut_toggle: 'Toggle This Panel',
            footer_product: 'Product', footer_resources: 'Resources', footer_legal: 'Legal',
            footer_privacy: 'Privacy Policy', footer_terms: 'Terms of Use', footer_rights: 'All rights reserved.',
            footer_desc: 'CSV-Trained Naive Bayes + Heuristic Ensemble Classifier. Client-side only — your emails never leave your browser.',
            scan_text: 'Analyzing email content...', scan_subtext: 'Running Naive Bayes + Heuristic Analysis',
            toast_spam: 'Spam detected!', toast_ham: 'Legitimate email', toast_empty: 'Please enter email content to analyze',
            toast_copied: 'Result copied to clipboard!', toast_exported: 'Report downloaded successfully',
            toast_file_loaded: 'File loaded successfully', toast_bulk: 'spam detected',
            share_title: 'SpamShield Analysis', share_text: 'I just analyzed an email with SpamShield AI',
            sr_spam: 'Analysis complete. This email is classified as spam with confidence', sr_ham: 'Analysis complete. This email is classified as legitimate with confidence',
        },
        es: {
            skip_to_content: 'Saltar al contenido',
            nav_classify: 'Clasificar', nav_history: 'Historial', nav_analytics: 'Analíticas',
            nav_how: 'Cómo Funciona', nav_faq: 'Preguntas', nav_safety: 'Seguridad',
            hero_badge: 'Protección con IA',
            hero_title_1: 'Detecta Spam', hero_title_2: 'Al Instante con IA',
            hero_subtitle: 'Entrenado con más de 78,000 correos reales. Detecta spam, phishing y estafas. 100% privado — tus datos nunca salen de tu navegador.',
            hero_cta: 'Pruébalo Gratis', hero_install: 'Instalar App',
            hero_analyzed: 'Correos Analizados', hero_caught: 'Spam Detectado', hero_accuracy: 'Precisión',
            feat_ml: 'ML Naive Bayes', feat_heuristic: 'Análisis Heurístico', feat_threat: 'Nivel de Amenaza', feat_offline: 'Sin Conexión', feat_languages: '10 Idiomas',
            trust_private: '100% Privado', trust_free: 'Gratis Siempre', trust_noserver: 'Sin Servidor', trust_accessible: 'Accesible',
            cls_title_1: 'Clasificador', cls_title_2: 'de Email', cls_subtitle: 'Pega el contenido de tu correo y deja que la IA lo analice',
            btn_analyze: 'Analizar', btn_clear: 'Limpiar', btn_export: 'Exportar', btn_copy: 'Copiar', btn_share: 'Compartir',
            result_title: 'Resultado', result_placeholder: 'Ingresa un correo y haz clic en Analizar',
            threat_title: 'Nivel de Amenaza', confidence_label: 'confianza', spam_prob: 'Prob. Spam', ham_prob: 'Prob. Legítimo',
            hist_title_1: 'Historial de', hist_title_2: 'Clasificación', hist_empty: 'No hay correos clasificados aún.',
            faq_title_1: 'Preguntas', faq_title_2: 'Frecuentes',
            scan_text: 'Analizando contenido...', scan_subtext: 'Ejecutando Naive Bayes + Análisis Heurístico',
            toast_spam: '¡Spam detectado!', toast_ham: 'Correo legítimo', toast_empty: 'Ingresa contenido para analizar',
        },
        fr: {
            skip_to_content: 'Aller au contenu',
            nav_classify: 'Classifier', nav_history: 'Historique', nav_analytics: 'Analyses',
            nav_how: 'Comment ça marche', nav_faq: 'FAQ', nav_safety: 'Sécurité',
            hero_badge: 'Protection par IA',
            hero_title_1: 'Détectez le Spam', hero_title_2: 'Instantanément avec l\'IA',
            hero_subtitle: 'Entraîné sur plus de 78 000 emails réels. Détectez spam, phishing et arnaques. 100% privé — vos données ne quittent jamais votre navigateur.',
            hero_cta: 'Essayer Gratuitement', hero_install: 'Installer',
            hero_analyzed: 'Emails Analysés', hero_caught: 'Spam Détecté', hero_accuracy: 'Précision',
            cls_title_1: 'Classificateur', cls_title_2: 'd\'Email', cls_subtitle: 'Collez le contenu de votre email et laissez notre IA l\'analyser',
            btn_analyze: 'Analyser', btn_clear: 'Effacer', btn_export: 'Exporter', btn_copy: 'Copier', btn_share: 'Partager',
            result_title: 'Résultat', scan_text: 'Analyse en cours...', toast_spam: 'Spam détecté!', toast_ham: 'Email légitime',
        },
        de: {
            skip_to_content: 'Zum Inhalt springen',
            nav_classify: 'Klassifizieren', nav_history: 'Verlauf', nav_analytics: 'Analysen',
            nav_how: 'Wie es funktioniert', nav_faq: 'FAQ', nav_safety: 'Sicherheit',
            hero_title_1: 'Spam Erkennen', hero_title_2: 'Sofort mit KI',
            hero_subtitle: 'Trainiert mit über 78.000 echten E-Mails. 100% privat — Ihre Daten verlassen nie Ihren Browser.',
            hero_cta: 'Jetzt Testen — Kostenlos', hero_install: 'App Installieren',
            btn_analyze: 'Analysieren', btn_clear: 'Löschen', result_title: 'Ergebnis',
            scan_text: 'E-Mail wird analysiert...', toast_spam: 'Spam erkannt!', toast_ham: 'Legitime E-Mail',
        },
        pt: {
            skip_to_content: 'Pular para conteúdo',
            nav_classify: 'Classificar', nav_history: 'Histórico', nav_analytics: 'Análises',
            hero_title_1: 'Detecte Spam', hero_title_2: 'Instantaneamente com IA',
            hero_subtitle: 'Treinado com mais de 78.000 emails reais. 100% privado — seus dados nunca saem do seu navegador.',
            hero_cta: 'Experimente Grátis',
            btn_analyze: 'Analisar', btn_clear: 'Limpar', result_title: 'Resultado',
            scan_text: 'Analisando conteúdo...', toast_spam: 'Spam detectado!', toast_ham: 'Email legítimo',
        },
        hi: {
            skip_to_content: 'सामग्री पर जाएं',
            nav_classify: 'वर्गीकरण', nav_history: 'इतिहास', nav_analytics: 'विश्लेषिकी',
            nav_how: 'कैसे काम करता है', nav_faq: 'सवाल-जवाब', nav_safety: 'सुरक्षा',
            hero_badge: 'AI-संचालित सुरक्षा',
            hero_title_1: 'ईमेल स्पैम का', hero_title_2: 'तुरंत पता लगाएं',
            hero_subtitle: '78,000+ असली ईमेल पर प्रशिक्षित। स्पैम, फिशिंग और धोखाधड़ी का पता लगाएं। 100% निजी — आपका डेटा कभी आपके ब्राउज़र से बाहर नहीं जाता।',
            hero_cta: 'अभी आज़माएं — मुफ़्त', hero_install: 'ऐप इंस्टॉल करें',
            btn_analyze: 'विश्लेषण करें', btn_clear: 'साफ़ करें', result_title: 'परिणाम',
            scan_text: 'विश्लेषण हो रहा है...', toast_spam: 'स्पैम पाया गया!', toast_ham: 'वैध ईमेल',
        },
        ar: {
            skip_to_content: 'انتقل إلى المحتوى',
            nav_classify: 'تصنيف', nav_history: 'السجل', nav_analytics: 'التحليلات',
            nav_how: 'كيف يعمل', nav_faq: 'الأسئلة', nav_safety: 'الأمان',
            hero_badge: 'حماية بالذكاء الاصطناعي',
            hero_title_1: 'اكتشف البريد المزعج', hero_title_2: 'فوراً بالذكاء الاصطناعي',
            hero_subtitle: 'مدرب على أكثر من 78,000 بريد حقيقي. اكتشف البريد المزعج والتصيد والاحتيال. خاص 100% — بياناتك لا تغادر متصفحك أبداً.',
            hero_cta: 'جربه مجاناً',
            btn_analyze: 'تحليل', btn_clear: 'مسح', result_title: 'النتيجة',
            scan_text: 'جاري التحليل...', toast_spam: 'تم اكتشاف بريد مزعج!', toast_ham: 'بريد شرعي',
        },
        zh: {
            skip_to_content: '跳到内容',
            nav_classify: '分类', nav_history: '历史', nav_analytics: '分析',
            nav_how: '工作原理', nav_faq: '常见问题', nav_safety: '安全提示',
            hero_badge: 'AI驱动保护',
            hero_title_1: '检测垃圾邮件', hero_title_2: 'AI即时识别',
            hero_subtitle: '基于78,000+真实邮件训练。检测垃圾邮件、网络钓鱼和诈骗。100%隐私 — 您的数据永远不会离开浏览器。',
            hero_cta: '免费试用',
            btn_analyze: '分析邮件', btn_clear: '清除', result_title: '分析结果',
            scan_text: '正在分析...', toast_spam: '检测到垃圾邮件！', toast_ham: '合法邮件',
        },
        ja: {
            skip_to_content: 'コンテンツへスキップ',
            nav_classify: '分類', nav_history: '履歴', nav_analytics: '分析',
            nav_how: '仕組み', nav_faq: 'よくある質問', nav_safety: '安全のヒント',
            hero_badge: 'AI搭載保護',
            hero_title_1: 'スパムメール検出', hero_title_2: 'AIで瞬時に',
            hero_subtitle: '78,000件以上の実メールで学習。スパム、フィッシング、詐欺を検出。100%プライベート — データはブラウザから出ません。',
            hero_cta: '無料で試す',
            btn_analyze: '分析する', btn_clear: 'クリア', result_title: '分析結果',
            scan_text: '分析中...', toast_spam: 'スパム検出！', toast_ham: '正当なメール',
        },
        ru: {
            skip_to_content: 'Перейти к содержанию',
            nav_classify: 'Классификация', nav_history: 'История', nav_analytics: 'Аналитика',
            nav_how: 'Как работает', nav_faq: 'Вопросы', nav_safety: 'Безопасность',
            hero_badge: 'Защита с помощью ИИ',
            hero_title_1: 'Обнаруживайте спам', hero_title_2: 'Мгновенно с ИИ',
            hero_subtitle: 'Обучен на 78 000+ реальных письмах. Обнаруживает спам, фишинг и мошенничество. 100% конфиденциально — ваши данные никогда не покидают браузер.',
            hero_cta: 'Попробовать бесплатно', hero_install: 'Установить',
            btn_analyze: 'Анализ', btn_clear: 'Очистить', result_title: 'Результат',
            scan_text: 'Анализ содержимого...', toast_spam: 'Спам обнаружен!', toast_ham: 'Легитимное письмо',
        }
    };

    const RTL_LANGUAGES = ['ar'];

    let currentLang = localStorage.getItem('spamshield_lang') || detectBrowserLang();

    function detectBrowserLang() {
        const nav = navigator.language || navigator.userLanguage || 'en';
        const code = nav.split('-')[0].toLowerCase();
        return TRANSLATIONS[code] ? code : 'en';
    }

    function t(key) {
        return (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key]) || TRANSLATIONS.en[key] || key;
    }

    function translatePage() {
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            const text = t(key);
            if (text) el.textContent = text;
        });
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            const text = t(key);
            if (text) el.placeholder = text;
        });
        // Update HTML lang and dir
        const html = document.documentElement;
        html.setAttribute('lang', currentLang);
        html.setAttribute('dir', RTL_LANGUAGES.includes(currentLang) ? 'rtl' : 'ltr');
    }

    // ══════════════════════════════════════════
    //  CSV-TRAINED MODEL INTEGRATION
    // ══════════════════════════════════════════

    const FALLBACK_SPAM_WORDS = {
        'free': 0.92, 'winner': 0.95, 'won': 0.93, 'prize': 0.94, 'congratulations': 0.91,
        'cash': 0.88, 'money': 0.85, 'earn': 0.83, 'income': 0.80, 'profit': 0.82,
        'credit': 0.76, 'loan': 0.81, 'debt': 0.78, 'mortgage': 0.77, 'investment': 0.68,
        'million': 0.88, 'billion': 0.90, 'dollar': 0.80, 'dollars': 0.80,
        'bitcoin': 0.85, 'crypto': 0.82, 'cryptocurrency': 0.84,
        'urgent': 0.89, 'immediately': 0.78, 'instant': 0.75, 'hurry': 0.85,
        'limited': 0.85, 'expire': 0.72, 'deadline': 0.62,
        'verify': 0.70, 'confirm': 0.55, 'login': 0.60, 'password': 0.72,
        'credentials': 0.75, 'suspended': 0.78, 'unauthorized': 0.72,
        'click': 0.88, 'subscribe': 0.72, 'buy': 0.70, 'cheap': 0.82,
        'discount': 0.84, 'offer': 0.86, 'deal': 0.78,
        'viagra': 0.99, 'pharmacy': 0.96, 'pills': 0.94, 'enlargement': 0.97,
        'casino': 0.96, 'lottery': 0.97, 'jackpot': 0.96, 'gambling': 0.95,
        'prince': 0.88, 'barrister': 0.82, 'inheritance': 0.88,
        'guaranteed': 0.90, 'opportunity': 0.82, 'unsubscribe': 0.78,
        'claim': 0.90, 'exclusive': 0.80, 'bonus': 0.82, 'reward': 0.70
    };
    const FALLBACK_HAM_WORDS = {
        'meeting': 0.90, 'project': 0.92, 'report': 0.91, 'schedule': 0.89,
        'team': 0.88, 'discuss': 0.87, 'review': 0.85, 'feedback': 0.86,
        'please': 0.82, 'thanks': 0.88, 'regards': 0.90, 'sincerely': 0.85,
        'task': 0.88, 'sprint': 0.92, 'backlog': 0.90, 'roadmap': 0.88,
        'code': 0.85, 'repository': 0.92, 'commit': 0.90, 'deploy': 0.90,
        'research': 0.88, 'analysis': 0.87, 'thesis': 0.90,
        'family': 0.85, 'dinner': 0.88, 'weekend': 0.85, 'birthday': 0.88,
        'shipped': 0.82, 'delivered': 0.80, 'tracking': 0.78,
        'question': 0.82, 'clarify': 0.85, 'explain': 0.82,
        'strategy': 0.85, 'proposal': 0.85, 'draft': 0.87,
        'conference': 0.88, 'workshop': 0.87, 'training': 0.84
    };
    const FALLBACK_SPAM_BIGRAMS = {
        'click here': 0.95, 'act now': 0.92, 'limited time': 0.90, 'free money': 0.96,
        'wire transfer': 0.88, 'claim prize': 0.94, 'risk free': 0.90,
        'dear friend': 0.82, 'dear customer': 0.78, 'get rich': 0.94,
        'make money': 0.90, 'order now': 0.88, 'verify account': 0.82,
        'nigerian prince': 0.98, 'account suspended': 0.82
    };
    const FALLBACK_HAM_BIGRAMS = {
        'meeting tomorrow': 0.92, 'please review': 0.90, 'thank you': 0.88,
        'kind regards': 0.92, 'best regards': 0.92, 'looking forward': 0.88,
        'team meeting': 0.92, 'project update': 0.90, 'code review': 0.92,
        'pull request': 0.94, 'sprint planning': 0.92
    };

    function mergeModels(trained, fallback) {
        const merged = {};
        for (const [key, val] of Object.entries(fallback)) merged[key] = val;
        if (trained) for (const [key, val] of Object.entries(trained)) merged[key] = val;
        return merged;
    }

    const MODEL_AVAILABLE = typeof TRAINED_MODEL !== 'undefined';
    const SPAM_WORDS = MODEL_AVAILABLE ? mergeModels(TRAINED_MODEL.spamWords, FALLBACK_SPAM_WORDS) : FALLBACK_SPAM_WORDS;
    const HAM_WORDS = MODEL_AVAILABLE ? mergeModels(TRAINED_MODEL.hamWords, FALLBACK_HAM_WORDS) : FALLBACK_HAM_WORDS;
    const SPAM_BIGRAMS = MODEL_AVAILABLE ? mergeModels(TRAINED_MODEL.spamBigrams, FALLBACK_SPAM_BIGRAMS) : FALLBACK_SPAM_BIGRAMS;
    const HAM_BIGRAMS = MODEL_AVAILABLE ? mergeModels(TRAINED_MODEL.hamBigrams, FALLBACK_HAM_BIGRAMS) : FALLBACK_HAM_BIGRAMS;
    const MODEL_META = MODEL_AVAILABLE ? TRAINED_MODEL.metadata : { totalDocs: 0, spamDocs: 0, hamDocs: 0, priorSpam: 0.4, priorHam: 0.6 };

    if (MODEL_AVAILABLE) {
        console.log('%c[SpamShield v3.0] CSV-Trained Model Loaded ✓', 'color: #4ade80; font-weight: bold; font-size: 13px;');
        console.log(`  Training corpus: ${MODEL_META.totalDocs.toLocaleString()} documents`);
    }

    const STOP_WORDS = new Set([
        'a','an','the','is','it','in','on','at','to','for','of','and','or','but','not','with','by','from','as',
        'that','this','was','are','be','been','has','have','had','do','does','did','will','would','could','should',
        'may','might','can','shall','i','you','he','she','we','they','me','him','her','us','them','my','your',
        'his','its','our','their','what','which','who','whom','if','then','so','no','yes','up','out','about',
        'just','also','very','too','than','more','here','there','when','where','how','all','each','every','both',
        'few','some','any','other','into','over','after','before','between','under','again','further','once',
        'during','while','because','through','been','being','these','those','own','same','such'
    ]);

    const SAMPLE_EMAILS = {
        lottery: { label: '🎰 Lottery Scam', type: 'spam', text: `🎉 CONGRATULATIONS! You have been selected as the LUCKY WINNER of our $5,000,000 international lottery!\n\nTo claim your FREE prize money, click the link below IMMEDIATELY. This is a LIMITED TIME offer — act NOW before it expires tonight!\n\n👉 CLICK HERE to verify your identity and receive your cash reward via wire transfer to your bank account.\n\nNo purchase necessary. This exclusive offer is guaranteed. Don't miss this incredible opportunity!\n\nTo unsubscribe from future promotions, reply STOP.` },
        phishing: { label: '🔓 Phishing', type: 'spam', text: `URGENT SECURITY ALERT\n\nDear Customer,\n\nWe have detected unusual activity on your account. Your account has been temporarily SUSPENDED due to unauthorized login attempts.\n\nTo restore access, you must verify your identity IMMEDIATELY by clicking the link below and entering your username, password, and social security number.\n\n⚠️ CLICK HERE TO VERIFY YOUR ACCOUNT\n\nFailure to respond within 24 hours will result in permanent account closure.\n\n— Security Team` },
        nigerian: { label: '🌍 Advance Fee', type: 'spam', text: `Dear Sir/Madam,\n\nI am Barrister James Okonkwo, a solicitor representing the estate of a deceased diplomat. My late client left behind the sum of $15,500,000 in a private offshore bank account.\n\nAs his next of kin cannot be located, I am reaching out to you as a trusted beneficiary. If you agree to be the recipient of these funds, 40% will be your compensation.\n\nPlease provide your full name, bank account details, and telephone number.\n\nYours faithfully,\nBarrister James Okonkwo` },
        pharma: { label: '💊 Pharma Spam', type: 'spam', text: `★★★ INCREDIBLE PHARMACY DEALS ★★★\n\nBuy Viagra, Cialis, and all prescription medications at 90% DISCOUNT!\n\nNo prescription needed! FDA-approved pills shipped FREE worldwide.\n\n🔥 LIMITED TIME: Buy 2 Get 1 FREE\n🔥 Guaranteed results or your money back\n\nOrder NOW and receive a FREE bonus gift!\n\nClick here to browse our catalog of cheap medications.\n\nTo opt out, reply REMOVE.` },
        business: { label: '💼 Business', type: 'ham', text: `Hi Team,\n\nI wanted to follow up on our discussion from yesterday's meeting regarding the Q3 project timeline.\n\nI've attached the updated report with revised milestones. Please review the document and share your feedback by Friday so we can finalize the proposal.\n\nAlso, could we schedule a brief call tomorrow to discuss the budget allocation for the new sprint?\n\nThanks,\nSarah\nProject Manager` },
        personal: { label: '👋 Personal', type: 'ham', text: `Hey! Hope you're doing well!\n\nJust wanted to check if you're free this Saturday for dinner. I found this amazing new restaurant near downtown.\n\nAlso, don't forget about Mom's birthday next week — I was thinking we could plan something together.\n\nLet me know your thoughts when you get a chance!\n\nCheers,\nMike` },
        technical: { label: '💻 Technical', type: 'ham', text: `Hey team,\n\nI've just pushed the bug fix for issue #423 to the staging branch. The pull request is ready for code review.\n\nChanges include:\n- Fixed the database connection timeout\n- Refactored the authentication middleware\n- Updated the Docker configuration\n\nCould someone review and merge before our deployment window tomorrow?\n\nThanks,\nAlex\nSenior Developer` },
        ecommerce: { label: '📦 Order Confirm', type: 'ham', text: `Order Confirmation — Thank you for your purchase!\n\nHi Sarah,\n\nYour order #ORD-284719 has been confirmed.\n\nOrder Summary:\n- 1x Wireless Headphones — $79.99\n- 1x Phone Case — $24.99\nTotal: $104.98\n\nEstimated delivery: April 22-24, 2026\n\nIf you have any questions, contact our customer support team.\n\nBest regards,\nShopMax Customer Service` }
    };

    // ══════════════════════════════════════════
    //  TOKENIZER & CLASSIFIER ENGINE
    // ══════════════════════════════════════════

    function tokenize(text) {
        return text.toLowerCase().replace(/[^a-z\s]/g, ' ').split(/\s+/).filter(w => w.length > 2 && !STOP_WORDS.has(w));
    }

    function extractBigrams(text) {
        const words = text.toLowerCase().replace(/[^a-z\s]/g, ' ').split(/\s+/).filter(w => w.length > 1);
        const bigrams = [];
        for (let i = 0; i < words.length - 1; i++) bigrams.push(words[i] + ' ' + words[i + 1]);
        return bigrams;
    }

    function analyzeHeuristics(text) {
        const indicators = [];
        let heuristicScore = 0;
        const words = text.split(/\s+/).filter(w => w.length > 2);
        const capsWords = words.filter(w => w === w.toUpperCase() && /[A-Z]/.test(w));
        const capsRatio = words.length > 0 ? capsWords.length / words.length : 0;
        if (capsRatio > 0.3) { heuristicScore += 15; indicators.push({ icon: 'fa-font', label: 'Excessive ALL CAPS', detail: `${Math.round(capsRatio * 100)}% of words`, severity: 'high' }); }
        else if (capsRatio > 0.15) { heuristicScore += 8; indicators.push({ icon: 'fa-font', label: 'High CAPS usage', detail: `${Math.round(capsRatio * 100)}% of words`, severity: 'medium' }); }
        const exclamations = (text.match(/!/g) || []).length;
        if (exclamations > 5) { heuristicScore += 12; indicators.push({ icon: 'fa-exclamation', label: 'Excessive exclamation marks', detail: `${exclamations} found`, severity: 'high' }); }
        else if (exclamations > 2) { heuristicScore += 5; indicators.push({ icon: 'fa-exclamation', label: 'Multiple exclamation marks', detail: `${exclamations} found`, severity: 'low' }); }
        const urlPattern = /https?:\/\/[^\s]+|www\.[^\s]+|\b[a-z]+\.(com|net|org|io|xyz|info|biz|click|link|top)\b/gi;
        const urls = text.match(urlPattern) || [];
        if (urls.length > 3) { heuristicScore += 15; indicators.push({ icon: 'fa-link', label: 'Many URLs detected', detail: `${urls.length} links`, severity: 'high' }); }
        else if (urls.length > 0) { heuristicScore += 3; indicators.push({ icon: 'fa-link', label: 'Contains URLs', detail: `${urls.length} link(s)`, severity: 'low' }); }
        const moneyPattern = /\$[\d,]+\.?\d*|€[\d,]+\.?\d*|£[\d,]+\.?\d*|\b\d{1,3}(,\d{3})+(\.\d{2})?\b/g;
        const moneyMatches = text.match(moneyPattern) || [];
        if (moneyMatches.length > 2) { heuristicScore += 12; indicators.push({ icon: 'fa-dollar-sign', label: 'Multiple money references', detail: moneyMatches.slice(0, 3).join(', '), severity: 'high' }); }
        else if (moneyMatches.length > 0) { heuristicScore += 5; indicators.push({ icon: 'fa-dollar-sign', label: 'Money amounts mentioned', detail: moneyMatches[0], severity: 'medium' }); }
        const genericGreetings = /\b(dear friend|dear customer|dear sir|dear madam|dear user|dear member|dear valued|to whom it may concern)\b/i;
        if (genericGreetings.test(text)) { heuristicScore += 10; indicators.push({ icon: 'fa-user-secret', label: 'Generic greeting detected', detail: 'Non-personalized salutation', severity: 'medium' }); }
        const emojiPattern = /[\u{1F300}-\u{1F9FF}]|[\u{2600}-\u{26FF}]|[\u{2700}-\u{27BF}]|[★☆✓✔✗✘⚠️⭐🔥👉💰💵💲🎉🎰🏆]/gu;
        const emojis = text.match(emojiPattern) || [];
        if (emojis.length > 5) { heuristicScore += 10; indicators.push({ icon: 'fa-face-smile', label: 'Excessive emoji usage', detail: `${emojis.length} emojis`, severity: 'medium' }); }
        const wordCount = text.split(/\s+/).length;
        if (wordCount < 15) { heuristicScore += 5; indicators.push({ icon: 'fa-text-width', label: 'Very short email', detail: `${wordCount} words`, severity: 'low' }); }
        const phonePattern = /\b\d{3}[-.]?\d{3}[-.]?\d{4}\b/g;
        const phoneMatches = text.match(phonePattern) || [];
        if (phoneMatches.length > 0) { heuristicScore += 3; indicators.push({ icon: 'fa-phone', label: 'Phone numbers detected', detail: `${phoneMatches.length} found`, severity: 'low' }); }
        const sigPatterns = /\b(regards|sincerely|cheers|best wishes|warm regards|kind regards|respectfully|yours truly|yours faithfully)\b/i;
        if (sigPatterns.test(text)) { heuristicScore -= 8; indicators.push({ icon: 'fa-signature', label: 'Professional signature', detail: 'Formal closing detected', severity: 'safe' }); }
        const personalPatterns = /\b(hi \w+|hey \w+|hello \w+|dear \w+ \w+)\b/i;
        if (personalPatterns.test(text) && !genericGreetings.test(text)) { heuristicScore -= 6; indicators.push({ icon: 'fa-user', label: 'Personalized greeting', detail: 'Named recipient detected', severity: 'safe' }); }
        return { heuristicScore, indicators, detectedUrls: urls };
    }

    function classify(text) {
        const tokens = tokenize(text);
        const bigrams = extractBigrams(text);
        if (tokens.length === 0) return { isSpam: false, confidence: 50, spamProb: 50, hamProb: 50, keywords: [], threatLevel: 'low', indicators: [], heuristicScore: 0, detectedUrls: [] };
        const priorSpam = MODEL_META.priorSpam;
        const priorHam = MODEL_META.priorHam;
        const alpha = 1;
        let logSpam = Math.log(priorSpam);
        let logHam = Math.log(priorHam);
        const keywordScores = [];
        const uniqueTokens = [...new Set(tokens)];
        for (const token of uniqueTokens) {
            const rawSpam = SPAM_WORDS[token];
            const rawHam = HAM_WORDS[token];
            const pWordSpam = rawSpam !== undefined ? (rawSpam + alpha) / (1 + alpha * 2) : (0.4 + alpha) / (1 + alpha * 2);
            const pWordHam = rawHam !== undefined ? (rawHam + alpha) / (1 + alpha * 2) : (0.4 + alpha) / (1 + alpha * 2);
            logSpam += Math.log(pWordSpam);
            logHam += Math.log(pWordHam);
            const influence = Math.abs(Math.log(pWordSpam) - Math.log(pWordHam));
            if (rawSpam !== undefined || rawHam !== undefined) {
                keywordScores.push({ word: token, influence, type: (rawSpam || 0) > (rawHam || 0) ? 'spam' : 'ham' });
            }
        }
        const uniqueBigrams = [...new Set(bigrams)];
        for (const bigram of uniqueBigrams) {
            const spamBigramProb = SPAM_BIGRAMS[bigram];
            const hamBigramProb = HAM_BIGRAMS[bigram];
            if (spamBigramProb !== undefined) { logSpam += Math.log(spamBigramProb) * 1.5; keywordScores.push({ word: bigram, influence: Math.abs(Math.log(spamBigramProb)), type: 'spam' }); }
            if (hamBigramProb !== undefined) { logHam += Math.log(hamBigramProb) * 1.5; keywordScores.push({ word: bigram, influence: Math.abs(Math.log(hamBigramProb)), type: 'ham' }); }
        }
        const maxLog = Math.max(logSpam, logHam);
        const sumExp = Math.exp(logSpam - maxLog) + Math.exp(logHam - maxLog);
        let bayesSpamProb = Math.exp(logSpam - maxLog) / sumExp;
        let bayesHamProb = Math.exp(logHam - maxLog) / sumExp;
        const { heuristicScore, indicators, detectedUrls } = analyzeHeuristics(text);
        const heuristicNorm = 1 / (1 + Math.exp(-heuristicScore / 15));
        const combinedSpamProb = bayesSpamProb * 0.7 + heuristicNorm * 0.3;
        const combinedHamProb = bayesHamProb * 0.7 + (1 - heuristicNorm) * 0.3;
        const totalProb = combinedSpamProb + combinedHamProb;
        const finalSpamProb = combinedSpamProb / totalProb;
        const finalHamProb = combinedHamProb / totalProb;
        const isSpam = finalSpamProb > finalHamProb;
        const confidence = Math.min(Math.round(Math.max(finalSpamProb, finalHamProb) * 100), 99);
        keywordScores.sort((a, b) => b.influence - a.influence);
        let threatLevel = 'low';
        if (isSpam) {
            if (confidence >= 90) threatLevel = 'critical';
            else if (confidence >= 75) threatLevel = 'high';
            else if (confidence >= 60) threatLevel = 'medium';
        }
        return { isSpam, confidence, spamProb: Math.round(finalSpamProb * 100), hamProb: Math.round(finalHamProb * 100), keywords: keywordScores.slice(0, 6), threatLevel, indicators, heuristicScore, detectedUrls };
    }

    // ══════════════════════════════════════════
    //  STORAGE
    // ══════════════════════════════════════════

    const STORAGE_KEY = 'spamshield_history';
    function getHistory() { try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; } catch { return []; } }
    function saveHistory(history) { localStorage.setItem(STORAGE_KEY, JSON.stringify(history)); }
    function addToHistory(text, result) {
        const history = getHistory();
        history.unshift({ id: Date.now(), snippet: text.substring(0, 120), fullText: text.substring(0, 500), isSpam: result.isSpam, confidence: result.confidence, threatLevel: result.threatLevel, spamProb: result.spamProb, hamProb: result.hamProb, date: new Date().toLocaleString() });
        if (history.length > 100) history.pop();
        saveHistory(history);
        return history;
    }

    // ══════════════════════════════════════════
    //  DOM REFERENCES
    // ══════════════════════════════════════════

    const $ = (sel) => document.querySelector(sel);
    const $$ = (sel) => document.querySelectorAll(sel);

    const emailInput = $('#emailInput');
    const classifyBtn = $('#classifyBtn');
    const clearBtn = $('#clearBtn');
    const resultCard = $('#resultCard');
    const resultPlaceholder = $('#resultPlaceholder');
    const resultContent = $('#resultContent');
    const resultBadge = $('#resultBadge');
    const resultIcon = $('#resultIcon');
    const resultLabel = $('#resultLabel');
    const confidenceValue = $('#confidenceValue');
    const ringFill = $('#ringFill');
    const spamProbEl = $('#spamProb');
    const hamProbEl = $('#hamProb');
    const topKeywordsEl = $('#topKeywords');
    const historyBody = $('#historyBody');
    const historyEmpty = $('#historyEmpty');
    const clearHistoryBtn = $('#clearHistoryBtn');
    const themeToggle = $('#themeToggle');
    const toastContainer = $('#toastContainer');
    const statTotal = $('#statTotal');
    const statSpam = $('#statSpam');
    const statHam = $('#statHam');
    const statRate = $('#statRate');
    const heroTotalCount = $('#heroTotalCount');
    const heroSpamCaught = $('#heroSpamCaught');
    const threatMeter = $('#threatMeter');
    const threatFill = $('#threatFill');
    const threatLabel = $('#threatLabel');
    const threatDescription = $('#threatDescription');
    const breakdownPanel = $('#breakdownPanel');
    const breakdownBody = $('#breakdownBody');
    const breakdownToggle = $('#breakdownToggle');
    const bulkToggle = $('#bulkToggle');
    const bulkMode = $('#bulkMode');
    const singleMode = $('#singleMode');
    const bulkInput = $('#bulkInput');
    const bulkResults = $('#bulkResults');
    const bulkResultsBody = $('#bulkResultsBody');
    const bulkAnalyzeBtn = $('#bulkAnalyzeBtn');
    const exportBtn = $('#exportBtn');
    const liveIndicator = $('#liveIndicator');
    const liveIndicatorIcon = $('#liveIndicatorIcon');
    const liveIndicatorText = $('#liveIndicatorText');
    const shortcutsTooltip = $('#shortcutsTooltip');
    const dropZone = $('#dropZone');
    const scanOverlay = $('#scanOverlay');
    const copyResultBtn = $('#copyResultBtn');
    const shareBtn = $('#shareBtn');
    const verdictExplanation = $('#verdictExplanation');
    const verdictText = $('#verdictText');
    const hamburgerBtn = $('#hamburgerBtn');
    const mobileNav = $('#mobileNav');
    const mobileNavOverlay = $('#mobileNavOverlay');
    const mobileNavClose = $('#mobileNavClose');
    const scrollTopBtn = $('#scrollTopBtn');
    const mobileFab = $('#mobileFab');
    const urlSafety = $('#urlSafety');
    const urlList = $('#urlList');
    const srAnnounce = $('#srAnnounce');
    const confettiCanvas = $('#confettiCanvas');
    const cursorGlow = $('#cursorGlow');
    const langBtn = $('#langBtn');
    const langDropdown = $('#langDropdown');
    const langSelector = $('#langSelector');
    const installBtn = $('#installBtn');

    let distributionChart = null;
    let confidenceChartInstance = null;
    let lastResult = null;
    let lastEmailText = '';
    let currentFilter = 'all';

    // ══════════════════════════════════════════
    //  CONFETTI ANIMATION (for safe emails)
    // ══════════════════════════════════════════

    function launchConfetti() {
        if (!confettiCanvas) return;
        const ctx = confettiCanvas.getContext('2d');
        confettiCanvas.width = window.innerWidth;
        confettiCanvas.height = window.innerHeight;
        const particles = [];
        const colors = ['#4ade80', '#22d3ee', '#818cf8', '#f472b6', '#facc15', '#a78bfa'];
        for (let i = 0; i < 80; i++) {
            particles.push({
                x: Math.random() * confettiCanvas.width,
                y: -20 - Math.random() * 200,
                w: Math.random() * 8 + 4,
                h: Math.random() * 4 + 2,
                color: colors[Math.floor(Math.random() * colors.length)],
                vx: (Math.random() - 0.5) * 4,
                vy: Math.random() * 3 + 2,
                rot: Math.random() * 360,
                rotSpeed: (Math.random() - 0.5) * 10,
                opacity: 1
            });
        }
        let frame = 0;
        function animate() {
            ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
            let alive = false;
            particles.forEach(p => {
                if (p.opacity <= 0) return;
                alive = true;
                p.x += p.vx;
                p.y += p.vy;
                p.vy += 0.05;
                p.rot += p.rotSpeed;
                if (frame > 60) p.opacity -= 0.015;
                ctx.save();
                ctx.translate(p.x, p.y);
                ctx.rotate(p.rot * Math.PI / 180);
                ctx.globalAlpha = p.opacity;
                ctx.fillStyle = p.color;
                ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
                ctx.restore();
            });
            frame++;
            if (alive && frame < 200) requestAnimationFrame(animate);
            else ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
        }
        animate();
    }

    // ══════════════════════════════════════════
    //  CURSOR GLOW EFFECT
    // ══════════════════════════════════════════

    function initCursorGlow() {
        if (!cursorGlow || window.innerWidth < 768) return;
        let mouseX = 0, mouseY = 0;
        let currentX = 0, currentY = 0;
        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            cursorGlow.classList.add('active');
        });
        document.addEventListener('mouseleave', () => cursorGlow.classList.remove('active'));
        function updateGlow() {
            currentX += (mouseX - currentX) * 0.08;
            currentY += (mouseY - currentY) * 0.08;
            cursorGlow.style.left = currentX + 'px';
            cursorGlow.style.top = currentY + 'px';
            requestAnimationFrame(updateGlow);
        }
        updateGlow();
    }

    // ══════════════════════════════════════════
    //  RESULT DISPLAY
    // ══════════════════════════════════════════

    function showResult(result) {
        resultPlaceholder.style.display = 'none';
        resultContent.style.display = 'block';
        resultBadge.className = 'result-badge ' + (result.isSpam ? 'spam' : 'ham');
        resultIcon.className = result.isSpam ? 'fas fa-skull-crossbones result-icon' : 'fas fa-circle-check result-icon';
        resultLabel.textContent = result.isSpam ? 'SPAM' : 'LEGITIMATE';
        const circumference = 2 * Math.PI * 52;
        const offset = circumference - (result.confidence / 100) * circumference;
        ringFill.style.strokeDashoffset = circumference;
        requestAnimationFrame(() => { ringFill.style.strokeDashoffset = offset; });
        animateCounter(confidenceValue, result.confidence, '%');
        spamProbEl.textContent = result.spamProb + '%';
        hamProbEl.textContent = result.hamProb + '%';
        if (result.keywords.length > 0) {
            topKeywordsEl.innerHTML = result.keywords.map(k => `<span class="keyword-tag keyword-${k.type}">${k.word}</span>`).join(' ');
        } else { topKeywordsEl.textContent = '—'; }
        ringFill.style.stroke = result.isSpam ? 'var(--spam-color)' : 'var(--ham-color)';
        updateThreatMeter(result);
        renderBreakdown(result);
        renderUrlSafety(result);
        if (exportBtn) exportBtn.style.display = 'inline-flex';
        if (copyResultBtn) copyResultBtn.style.display = 'inline-flex';
        if (shareBtn && navigator.share) shareBtn.style.display = 'inline-flex';
        generateVerdict(result);

        // Screen reader announcement
        if (srAnnounce) {
            const srText = result.isSpam
                ? `${t('sr_spam')} ${result.confidence}%.`
                : `${t('sr_ham')} ${result.confidence}%.`;
            srAnnounce.textContent = srText;
        }

        // Confetti for safe emails
        if (!result.isSpam && result.confidence >= 70) launchConfetti();
    }

    function renderUrlSafety(result) {
        if (!urlSafety || !urlList || !result.detectedUrls || result.detectedUrls.length === 0) {
            if (urlSafety) urlSafety.style.display = 'none';
            return;
        }
        urlSafety.style.display = 'block';
        const suspiciousTLDs = ['xyz', 'click', 'link', 'top', 'info', 'biz', 'ru', 'cn'];
        urlList.innerHTML = result.detectedUrls.slice(0, 5).map(url => {
            const isSuspicious = suspiciousTLDs.some(tld => url.toLowerCase().includes('.' + tld)) || url.includes('bit.ly') || url.includes('tinyurl') || url.length > 80;
            return `<div class="url-item ${isSuspicious ? 'url-suspicious' : 'url-safe'}">
                <i class="fas ${isSuspicious ? 'fa-triangle-exclamation' : 'fa-circle-check'}"></i>
                <span class="url-text">${escapeHTML(url)}</span>
                <span class="url-badge ${isSuspicious ? 'suspicious' : 'ok'}">${isSuspicious ? 'SUSPICIOUS' : 'OK'}</span>
            </div>`;
        }).join('');
    }

    function generateVerdict(result) {
        if (!verdictExplanation || !verdictText) return;
        verdictExplanation.style.display = 'block';
        const conf = result.confidence;
        const kws = result.keywords.map(k => k.word).slice(0, 5);
        const indCount = result.indicators ? result.indicators.length : 0;
        let text = '';
        if (result.isSpam) {
            if (conf >= 90) text = `This email is almost certainly spam (${conf}% confidence). `;
            else if (conf >= 70) text = `This email has strong spam indicators (${conf}% confidence). `;
            else text = `This email shows moderate spam patterns (${conf}% confidence). `;
            if (kws.length > 0) text += `Key spam signals include: "${kws.join('", "')}". `;
            if (indCount > 0) { const details = result.indicators.slice(0, 3).map(i => i.label.toLowerCase()); text += `Additionally, ${indCount} heuristic rule${indCount > 1 ? 's' : ''} flagged: ${details.join(', ')}. `; }
            text += 'We recommend not clicking any links and marking it as spam.';
        } else {
            if (conf >= 85) text = `This email appears genuinely legitimate (${conf}% confidence). `;
            else if (conf >= 70) text = `This email is likely legitimate (${conf}% confidence). `;
            else text = `This email has some legitimate characteristics (${conf}% confidence), but exercise caution. `;
            if (kws.length > 0) text += `Legitimate indicators include: "${kws.join('", "')}". `;
            text += 'No significant threats were detected.';
        }
        verdictText.textContent = text;
    }

    function updateThreatMeter(result) {
        if (!threatMeter) return;
        threatMeter.style.display = 'block';
        const levels = {
            low: { width: '20%', color: 'var(--ham-color)', label: 'LOW', desc: t('threat_safe') },
            medium: { width: '50%', color: 'hsl(45, 100%, 55%)', label: 'MEDIUM', desc: 'Some suspicious patterns detected' },
            high: { width: '75%', color: 'hsl(25, 100%, 55%)', label: 'HIGH', desc: 'Multiple spam indicators found' },
            critical: { width: '95%', color: 'var(--spam-color)', label: 'CRITICAL', desc: 'Highly likely spam/phishing' }
        };
        const level = result.isSpam ? (levels[result.threatLevel] || levels.low) : levels.low;
        threatFill.style.width = level.width;
        threatFill.style.background = level.color;
        threatFill.style.boxShadow = `0 0 12px ${level.color}`;
        threatLabel.textContent = level.label;
        threatLabel.style.color = level.color;
        threatDescription.textContent = level.desc;
    }

    function renderBreakdown(result) {
        if (!breakdownBody) return;
        breakdownBody.innerHTML = '';
        if (result.keywords.length > 0) {
            const sec = document.createElement('div'); sec.className = 'breakdown-section';
            sec.innerHTML = `<div class="breakdown-section-title"><i class="fas fa-key"></i> Key Words & Phrases</div>
                <div class="breakdown-tags">${result.keywords.map(k => `<span class="breakdown-tag ${k.type}">${k.word} <small>(${k.type})</small></span>`).join('')}</div>`;
            breakdownBody.appendChild(sec);
        }
        if (result.indicators && result.indicators.length > 0) {
            const sec = document.createElement('div'); sec.className = 'breakdown-section';
            sec.innerHTML = `<div class="breakdown-section-title"><i class="fas fa-microscope"></i> Heuristic Analysis</div>
                <div class="breakdown-indicators">${result.indicators.map(ind => `
                    <div class="breakdown-indicator indicator-${ind.severity}"><i class="fas ${ind.icon}"></i>
                        <div class="indicator-info"><span class="indicator-label">${ind.label}</span><span class="indicator-detail">${ind.detail}</span></div>
                        <span class="indicator-severity severity-${ind.severity}">${ind.severity.toUpperCase()}</span></div>`).join('')}</div>`;
            breakdownBody.appendChild(sec);
        }
        const probSec = document.createElement('div'); probSec.className = 'breakdown-section';
        probSec.innerHTML = `<div class="breakdown-section-title"><i class="fas fa-chart-bar"></i> Probability Scores</div>
            <div class="prob-bars">
                <div class="prob-bar-row"><span class="prob-label">Spam</span><div class="prob-bar-track"><div class="prob-bar-fill prob-spam" style="width:${result.spamProb}%"></div></div><span class="prob-value">${result.spamProb}%</span></div>
                <div class="prob-bar-row"><span class="prob-label">Ham</span><div class="prob-bar-track"><div class="prob-bar-fill prob-ham" style="width:${result.hamProb}%"></div></div><span class="prob-value">${result.hamProb}%</span></div>
            </div>`;
        breakdownBody.appendChild(probSec);
    }

    function animateCounter(el, target, suffix = '') {
        if (!el) return;
        let current = 0; const step = Math.max(1, Math.floor(target / 30));
        const interval = setInterval(() => { current += step; if (current >= target) { current = target; clearInterval(interval); } el.textContent = current + suffix; }, 20);
    }

    function showToast(message, type) {
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        const icons = { spam: 'fa-skull-crossbones', ham: 'fa-circle-check', info: 'fa-info-circle', success: 'fa-circle-check', warning: 'fa-triangle-exclamation' };
        toast.innerHTML = `<i class="fas ${icons[type] || 'fa-info-circle'}"></i><span>${message}</span>`;
        toastContainer.appendChild(toast);
        setTimeout(() => { toast.style.animation = 'slideOutRight 0.3s ease forwards'; setTimeout(() => toast.remove(), 300); }, 3000);
    }

    function escapeHTML(str) { const div = document.createElement('div'); div.textContent = str; return div.innerHTML; }

    // ══════════════════════════════════════════
    //  HISTORY & STATS
    // ══════════════════════════════════════════

    function renderHistory() {
        const history = getHistory();
        const filtered = currentFilter === 'all' ? history : history.filter(h => currentFilter === 'spam' ? h.isSpam : !h.isSpam);
        historyBody.innerHTML = '';
        if (filtered.length === 0) { historyEmpty.style.display = 'flex'; $('#historyTable').style.display = 'none'; return; }
        historyEmpty.style.display = 'none'; $('#historyTable').style.display = 'table';
        filtered.forEach((item, i) => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td style="color:var(--text-muted);font-weight:600;">${i + 1}</td>
                <td class="snippet" title="${item.snippet.replace(/"/g, '&quot;')}">${escapeHTML(item.snippet)}</td>
                <td><span class="${item.isSpam ? 'badge-spam' : 'badge-ham'}"><i class="fas ${item.isSpam ? 'fa-skull-crossbones' : 'fa-circle-check'}"></i> ${item.isSpam ? 'SPAM' : 'HAM'}</span></td>
                <td style="font-weight:700;">${item.confidence}%</td>
                <td><span class="threat-badge threat-${item.threatLevel || 'low'}">${(item.threatLevel || 'low').toUpperCase()}</span></td>
                <td style="color:var(--text-muted);font-size:0.8rem;">${item.date}</td>`;
            historyBody.appendChild(tr);
        });
    }

    function updateStats() {
        const history = getHistory();
        const total = history.length;
        const spamCount = history.filter(h => h.isSpam).length;
        const hamCount = total - spamCount;
        const rate = total > 0 ? Math.round((spamCount / total) * 100) : 0;
        statTotal.textContent = total; statSpam.textContent = spamCount;
        statHam.textContent = hamCount; statRate.textContent = rate + '%';
        heroTotalCount.textContent = total; heroSpamCaught.textContent = spamCount;
        updateCharts(spamCount, hamCount);
    }

    function updateCharts(spamCount, hamCount) {
        const total = spamCount + hamCount;
        const ce = $('#chartEmpty'); const ce2 = $('#chartEmpty2');
        if (total === 0) {
            if (ce) ce.style.display = 'flex'; if (ce2) ce2.style.display = 'flex';
            if (distributionChart) { distributionChart.destroy(); distributionChart = null; }
            if (confidenceChartInstance) { confidenceChartInstance.destroy(); confidenceChartInstance = null; }
            return;
        }
        if (ce) ce.style.display = 'none'; if (ce2) ce2.style.display = 'none';
        const ctxD = $('#distributionChart');
        if (ctxD) {
            if (distributionChart) distributionChart.destroy();
            distributionChart = new Chart(ctxD.getContext('2d'), {
                type: 'doughnut', data: { labels: ['Spam', 'Legitimate'], datasets: [{ data: [spamCount, hamCount], backgroundColor: ['hsla(0,85%,60%,0.8)', 'hsla(145,70%,50%,0.8)'], borderColor: ['hsl(0,85%,60%)', 'hsl(145,70%,50%)'], borderWidth: 2, hoverOffset: 8 }] },
                options: { responsive: true, maintainAspectRatio: false, cutout: '65%', plugins: { legend: { position: 'bottom', labels: { color: getComputedStyle(document.documentElement).getPropertyValue('--text-secondary').trim(), font: { family: 'Inter', size: 12, weight: 500 }, padding: 20, usePointStyle: true } } } }
            });
        }
        const history = getHistory();
        const last10 = history.slice(0, 10).reverse();
        const ctxC = $('#confidenceChart');
        if (ctxC) {
            if (confidenceChartInstance) confidenceChartInstance.destroy();
            confidenceChartInstance = new Chart(ctxC.getContext('2d'), {
                type: 'bar', data: { labels: last10.map((_, i) => `#${i + 1}`), datasets: [{ label: 'Confidence %', data: last10.map(h => h.confidence), backgroundColor: last10.map(h => h.isSpam ? 'hsla(0,85%,60%,0.6)' : 'hsla(145,70%,50%,0.6)'), borderColor: last10.map(h => h.isSpam ? 'hsl(0,85%,60%)' : 'hsl(145,70%,50%)'), borderWidth: 1, borderRadius: 6, maxBarThickness: 36 }] },
                options: { responsive: true, maintainAspectRatio: false, scales: { y: { beginAtZero: true, max: 100, ticks: { color: getComputedStyle(document.documentElement).getPropertyValue('--text-muted').trim(), font: { family: 'Inter', size: 11 } }, grid: { color: 'hsla(225,20%,30%,0.15)' } }, x: { ticks: { color: getComputedStyle(document.documentElement).getPropertyValue('--text-muted').trim(), font: { family: 'Inter', size: 11 } }, grid: { display: false } } }, plugins: { legend: { display: false } } }
            });
        }
    }

    // ══════════════════════════════════════════
    //  BULK ANALYSIS
    // ══════════════════════════════════════════

    function performBulkAnalysis() {
        if (!bulkInput) return;
        const text = bulkInput.value.trim();
        if (!text) { bulkInput.focus(); return; }
        const emails = text.split(/\n---\n|\n-{3,}\n/).map(e => e.trim()).filter(e => e.length > 0);
        if (emails.length === 0) return;
        const results = emails.map((email, i) => { const result = classify(email); addToHistory(email, result); return { index: i + 1, snippet: email.substring(0, 80), ...result }; });
        if (bulkResultsBody) {
            bulkResultsBody.innerHTML = results.map(r => `<tr>
                <td style="color:var(--text-muted);font-weight:600;">${r.index}</td>
                <td class="snippet">${escapeHTML(r.snippet)}</td>
                <td><span class="${r.isSpam ? 'badge-spam' : 'badge-ham'}"><i class="fas ${r.isSpam ? 'fa-skull-crossbones' : 'fa-circle-check'}"></i> ${r.isSpam ? 'SPAM' : 'HAM'}</span></td>
                <td style="font-weight:700;">${r.confidence}%</td>
                <td><span class="threat-badge threat-${r.threatLevel}">${r.threatLevel.toUpperCase()}</span></td></tr>`).join('');
        }
        if (bulkResults) bulkResults.style.display = 'block';
        renderHistory(); updateStats();
        const sc = results.filter(r => r.isSpam).length;
        showToast(`Bulk analysis: ${sc}/${results.length} ${t('toast_bulk')}`, sc > 0 ? 'spam' : 'ham');
    }

    // ══════════════════════════════════════════
    //  EXPORT & SHARE
    // ══════════════════════════════════════════

    function exportReport() {
        if (!lastResult) return;
        const report = `═══════════════════════════════════════════
  SPAMSHIELD v3.0 — CLASSIFICATION REPORT
═══════════════════════════════════════════

Date: ${new Date().toISOString()}
Classification: ${lastResult.isSpam ? 'SPAM' : 'LEGITIMATE'}
Confidence: ${lastResult.confidence}%
Threat Level: ${lastResult.threatLevel.toUpperCase()}

─── Probabilities ───
Spam: ${lastResult.spamProb}%
Ham:  ${lastResult.hamProb}%

─── Top Keywords ───
${lastResult.keywords.map((k, i) => `  ${i + 1}. ${k.word} (${k.type})`).join('\n')}

─── Heuristic Indicators ───
${lastResult.indicators.length > 0 ? lastResult.indicators.map((ind, i) => `  ${i + 1}. ${ind.label}: ${ind.detail} [${ind.severity}]`).join('\n') : '  No additional indicators'}

─── Email Snippet ───
${lastEmailText.substring(0, 300)}...

─── Analysis Method ───
${MODEL_AVAILABLE ? `Naive Bayes (CSV-trained on ${MODEL_META.totalDocs.toLocaleString()} docs) + Heuristic Ensemble` : 'Naive Bayes + Heuristic Ensemble'}

═══════════════════════════════════════════`;
        const blob = new Blob([report], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a'); a.href = url; a.download = `spamshield-report-${Date.now()}.txt`; a.click();
        URL.revokeObjectURL(url);
        showToast(t('toast_exported'), 'success');
    }

    async function shareResult() {
        if (!lastResult || !navigator.share) return;
        try {
            await navigator.share({
                title: t('share_title'),
                text: `${t('share_text')}: ${lastResult.isSpam ? 'SPAM' : 'LEGITIMATE'} (${lastResult.confidence}% confidence)`,
                url: window.location.href
            });
        } catch { /* cancelled */ }
    }

    // ══════════════════════════════════════════
    //  LIVE TYPING INDICATOR
    // ══════════════════════════════════════════

    let liveDebounceTimer = null;
    function handleLiveTyping() {
        if (!liveIndicator) return;
        clearTimeout(liveDebounceTimer);
        const text = emailInput.value.trim();
        if (text.length < 10) { liveIndicator.style.display = 'none'; return; }
        liveDebounceTimer = setTimeout(() => {
            const result = classify(text);
            liveIndicator.style.display = 'flex';
            if (result.isSpam) {
                liveIndicator.className = 'live-indicator live-spam';
                if (liveIndicatorIcon) liveIndicatorIcon.className = 'fas fa-exclamation-triangle';
                if (liveIndicatorText) liveIndicatorText.textContent = `Spam likely (${result.confidence}%)`;
            } else {
                liveIndicator.className = 'live-indicator live-ham';
                if (liveIndicatorIcon) liveIndicatorIcon.className = 'fas fa-shield-halved';
                if (liveIndicatorText) liveIndicatorText.textContent = `Looks safe (${result.confidence}%)`;
            }
        }, 300);
    }

    // ══════════════════════════════════════════
    //  PARTICLES
    // ══════════════════════════════════════════

    function createParticles() {
        const container = $('#bgParticles');
        if (!container) return;
        const colors = ['var(--accent-1)', 'var(--accent-2)', 'var(--accent-3)'];
        for (let i = 0; i < 15; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            const size = Math.random() * 250 + 50;
            particle.style.width = size + 'px'; particle.style.height = size + 'px';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.background = colors[Math.floor(Math.random() * colors.length)];
            particle.style.animationDuration = (Math.random() * 20 + 15) + 's';
            particle.style.animationDelay = (Math.random() * 10) + 's';
            container.appendChild(particle);
        }
    }

    // ══════════════════════════════════════════
    //  THEME
    // ══════════════════════════════════════════

    function initTheme() {
        const saved = localStorage.getItem('spamshield_theme');
        if (saved === 'light') { document.documentElement.setAttribute('data-theme', 'light'); themeToggle.innerHTML = '<i class="fas fa-sun"></i>'; }
        else if (saved === 'high-contrast') { document.documentElement.setAttribute('data-theme', 'high-contrast'); themeToggle.innerHTML = '<i class="fas fa-eye"></i>'; }
    }

    themeToggle.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme');
        if (!current || current === 'dark') {
            document.documentElement.setAttribute('data-theme', 'light'); themeToggle.innerHTML = '<i class="fas fa-sun"></i>'; localStorage.setItem('spamshield_theme', 'light');
        } else if (current === 'light') {
            document.documentElement.removeAttribute('data-theme'); themeToggle.innerHTML = '<i class="fas fa-moon"></i>'; localStorage.setItem('spamshield_theme', 'dark');
        } else {
            document.documentElement.removeAttribute('data-theme'); themeToggle.innerHTML = '<i class="fas fa-moon"></i>'; localStorage.setItem('spamshield_theme', 'dark');
        }
    });

    // ══════════════════════════════════════════
    //  EVENT LISTENERS
    // ══════════════════════════════════════════

    // Classify with scan overlay
    classifyBtn.addEventListener('click', async () => {
        const text = emailInput.value.trim();
        if (!text) { showToast(t('toast_empty'), 'warning'); emailInput.focus(); emailInput.style.borderColor = 'var(--spam-color)'; setTimeout(() => emailInput.style.borderColor = '', 1500); return; }
        if (scanOverlay) scanOverlay.classList.add('active');
        await new Promise(r => setTimeout(r, 800));
        const result = classify(text);
        lastResult = result; lastEmailText = text;
        showResult(result); addToHistory(text, result); renderHistory(); updateStats();
        if (scanOverlay) scanOverlay.classList.remove('active');
        if (result.isSpam) showToast(`${t('toast_spam')} ${result.confidence}% — ${result.threatLevel.toUpperCase()}`, 'spam');
        else showToast(`${t('toast_ham')} — ${result.confidence}%`, 'ham');
        resultCard.style.animation = 'none'; requestAnimationFrame(() => { resultCard.style.animation = 'pulse 0.4s ease'; });
        if (window.innerWidth < 768) resultCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    clearBtn.addEventListener('click', () => {
        emailInput.value = ''; resultPlaceholder.style.display = 'flex'; resultContent.style.display = 'none';
        if (threatMeter) threatMeter.style.display = 'none'; if (exportBtn) exportBtn.style.display = 'none';
        if (copyResultBtn) copyResultBtn.style.display = 'none'; if (shareBtn) shareBtn.style.display = 'none';
        if (liveIndicator) liveIndicator.style.display = 'none'; if (urlSafety) urlSafety.style.display = 'none';
        if (verdictExplanation) verdictExplanation.style.display = 'none';
        lastResult = null; lastEmailText = ''; emailInput.focus();
    });

    $$('.sample-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const key = btn.dataset.sample;
            const sample = SAMPLE_EMAILS[key];
            if (sample) {
                if (bulkMode && bulkMode.style.display !== 'none') { if (bulkInput) bulkInput.value = sample.text; }
                else { emailInput.value = sample.text; emailInput.focus(); handleLiveTyping(); }
            }
        });
    });

    $$('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => { $$('.filter-btn').forEach(b => b.classList.remove('active')); btn.classList.add('active'); currentFilter = btn.dataset.filter; renderHistory(); });
    });

    clearHistoryBtn.addEventListener('click', () => { if (confirm('Clear all classification history?')) { localStorage.removeItem(STORAGE_KEY); renderHistory(); updateStats(); } });

    if (bulkToggle) {
        bulkToggle.addEventListener('change', () => {
            const isBulk = bulkToggle.checked;
            if (singleMode) singleMode.style.display = isBulk ? 'none' : 'block';
            if (bulkMode) bulkMode.style.display = isBulk ? 'block' : 'none';
            if (bulkResults) bulkResults.style.display = 'none';
        });
    }
    if (bulkAnalyzeBtn) bulkAnalyzeBtn.addEventListener('click', performBulkAnalysis);
    if (exportBtn) exportBtn.addEventListener('click', exportReport);
    if (shareBtn) shareBtn.addEventListener('click', shareResult);

    if (breakdownToggle) {
        breakdownToggle.addEventListener('click', () => {
            if (!breakdownPanel) return;
            const isOpen = breakdownPanel.classList.contains('open');
            if (isOpen) { breakdownPanel.classList.remove('open'); breakdownToggle.innerHTML = `<i class="fas fa-chevron-down"></i> ${t('btn_details')}`; breakdownToggle.setAttribute('aria-expanded', 'false'); }
            else { breakdownPanel.classList.add('open'); breakdownToggle.innerHTML = `<i class="fas fa-chevron-up"></i> ${t('btn_hide_details')}`; breakdownToggle.setAttribute('aria-expanded', 'true'); }
        });
    }

    emailInput.addEventListener('input', handleLiveTyping);

    // Copy result
    if (copyResultBtn) {
        copyResultBtn.addEventListener('click', () => {
            if (!lastResult) return;
            const text = [`SpamShield Analysis Result`, `Classification: ${lastResult.isSpam ? 'SPAM' : 'LEGITIMATE'}`, `Confidence: ${lastResult.confidence}%`, `Threat Level: ${lastResult.threatLevel.toUpperCase()}`, `Key Words: ${lastResult.keywords.map(k => k.word).join(', ') || 'None'}`, `Analyzed at: ${new Date().toLocaleString()}`].join('\n');
            navigator.clipboard.writeText(text).then(() => {
                showToast(t('toast_copied'), 'success');
                copyResultBtn.innerHTML = '<i class="fas fa-check"></i> <span>Copied!</span>';
                setTimeout(() => { copyResultBtn.innerHTML = `<i class="fas fa-copy"></i> <span>${t('btn_copy')}</span>`; }, 2000);
            }).catch(() => showToast('Copy failed', 'warning'));
        });
    }

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        if (e.ctrlKey && e.key === 'Enter') { e.preventDefault(); classifyBtn.click(); }
        if (e.ctrlKey && e.key === 'l') { e.preventDefault(); clearBtn.click(); }
        if (e.ctrlKey && e.key === 'e') { e.preventDefault(); if (lastResult) exportReport(); }
        if (e.key === '?' && !e.ctrlKey && document.activeElement !== emailInput && document.activeElement !== bulkInput) {
            if (shortcutsTooltip) shortcutsTooltip.classList.toggle('visible');
        }
    });

    // ══════════════════════════════════════════
    //  LANGUAGE SELECTOR
    // ══════════════════════════════════════════

    if (langBtn && langSelector) {
        langBtn.addEventListener('click', (e) => { e.stopPropagation(); langSelector.classList.toggle('open'); });
        document.addEventListener('click', () => langSelector.classList.remove('open'));
        langDropdown.addEventListener('click', (e) => e.stopPropagation());
        $$('.lang-option').forEach(opt => {
            opt.addEventListener('click', () => {
                const lang = opt.dataset.lang;
                currentLang = lang;
                localStorage.setItem('spamshield_lang', lang);
                $$('.lang-option').forEach(o => { o.classList.remove('active'); o.setAttribute('aria-selected', 'false'); });
                opt.classList.add('active'); opt.setAttribute('aria-selected', 'true');
                $('#langCurrent').textContent = lang.toUpperCase();
                langSelector.classList.remove('open');
                translatePage();
            });
        });
        // Set initial language
        $$('.lang-option').forEach(o => {
            if (o.dataset.lang === currentLang) { o.classList.add('active'); o.setAttribute('aria-selected', 'true'); $('#langCurrent').textContent = currentLang.toUpperCase(); }
            else { o.classList.remove('active'); o.setAttribute('aria-selected', 'false'); }
        });
    }

    // ══════════════════════════════════════════
    //  FAQ ACCORDION
    // ══════════════════════════════════════════

    $$('.faq-question').forEach(btn => {
        btn.addEventListener('click', () => {
            const item = btn.closest('.faq-item');
            const wasOpen = item.classList.contains('open');
            // Close all
            $$('.faq-item').forEach(i => { i.classList.remove('open'); i.querySelector('.faq-question').setAttribute('aria-expanded', 'false'); });
            // Open clicked if it was closed
            if (!wasOpen) { item.classList.add('open'); btn.setAttribute('aria-expanded', 'true'); }
        });
    });

    // ══════════════════════════════════════════
    //  MOBILE FEATURES
    // ══════════════════════════════════════════

    function initMobileNav() {
        if (!hamburgerBtn || !mobileNav || !mobileNavOverlay) return;
        function openNav() { hamburgerBtn.classList.add('active'); hamburgerBtn.setAttribute('aria-expanded', 'true'); mobileNav.classList.add('active'); mobileNavOverlay.classList.add('active'); document.body.style.overflow = 'hidden'; }
        function closeNav() { hamburgerBtn.classList.remove('active'); hamburgerBtn.setAttribute('aria-expanded', 'false'); mobileNav.classList.remove('active'); mobileNavOverlay.classList.remove('active'); document.body.style.overflow = ''; }
        hamburgerBtn.addEventListener('click', () => { mobileNav.classList.contains('active') ? closeNav() : openNav(); });
        if (mobileNavClose) mobileNavClose.addEventListener('click', closeNav);
        mobileNavOverlay.addEventListener('click', closeNav);
        mobileNav.querySelectorAll('.mobile-nav-link').forEach(link => link.addEventListener('click', closeNav));
        document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && mobileNav.classList.contains('active')) closeNav(); });
    }

    // Mobile FAB
    if (mobileFab) {
        mobileFab.addEventListener('click', () => {
            document.getElementById('classifier').scrollIntoView({ behavior: 'smooth' });
            setTimeout(() => emailInput.focus(), 500);
        });
    }

    function initScrollTop() {
        if (!scrollTopBtn) return;
        window.addEventListener('scroll', () => { scrollTopBtn.classList.toggle('visible', window.scrollY > 500); }, { passive: true });
        scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    }

    function initScrollAnimations() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } });
        }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
        $$('.animate-on-scroll').forEach(el => observer.observe(el));
        $$('.section-header').forEach(el => { el.classList.add('animate-on-scroll'); observer.observe(el); });
        $$('.step-card').forEach((el, i) => { el.classList.add('animate-on-scroll'); el.style.transitionDelay = `${i * 0.1}s`; observer.observe(el); });
        $$('.stat-card').forEach((el, i) => { el.classList.add('animate-on-scroll'); el.style.transitionDelay = `${i * 0.08}s`; observer.observe(el); });
    }

    // ══════════════════════════════════════════
    //  DRAG & DROP
    // ══════════════════════════════════════════

    function initDragDrop() {
        if (!dropZone) return;
        dropZone.addEventListener('click', () => { const input = document.createElement('input'); input.type = 'file'; input.accept = '.eml,.txt,.msg,.mbox'; input.addEventListener('change', (e) => { if (e.target.files[0]) handleFile(e.target.files[0]); }); input.click(); });
        dropZone.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); dropZone.click(); } });
        ['dragenter', 'dragover'].forEach(evt => { dropZone.addEventListener(evt, (e) => { e.preventDefault(); e.stopPropagation(); dropZone.classList.add('dragover'); }); });
        ['dragleave', 'drop'].forEach(evt => { dropZone.addEventListener(evt, (e) => { e.preventDefault(); e.stopPropagation(); dropZone.classList.remove('dragover'); }); });
        dropZone.addEventListener('drop', (e) => { const file = e.dataTransfer.files[0]; if (file) handleFile(file); });
        document.addEventListener('dragover', (e) => e.preventDefault());
        document.addEventListener('drop', (e) => { e.preventDefault(); const file = e.dataTransfer.files[0]; if (file && (file.name.endsWith('.eml') || file.name.endsWith('.txt') || file.name.endsWith('.msg'))) handleFile(file); });
    }

    function handleFile(file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            let content = e.target.result;
            if (file.name.endsWith('.eml')) content = extractEmailBody(content);
            emailInput.value = content;
            showToast(`${t('toast_file_loaded')}: "${file.name}"`, 'success');
            document.getElementById('classifier').scrollIntoView({ behavior: 'smooth' });
            handleLiveTyping();
        };
        reader.readAsText(file);
    }

    function extractEmailBody(rawEmail) {
        const parts = rawEmail.split(/\r?\n\r?\n/);
        if (parts.length > 1) {
            let body = parts.slice(1).join('\n\n');
            body = body.replace(/=\r?\n/g, '');
            body = body.replace(/=([0-9A-Fa-f]{2})/g, (_, hex) => String.fromCharCode(parseInt(hex, 16)));
            if (body.includes('<html') || body.includes('<HTML')) body = body.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
            return body.trim();
        }
        return rawEmail;
    }

    // ══════════════════════════════════════════
    //  PWA INSTALL
    // ══════════════════════════════════════════

    let deferredPrompt = null;
    window.addEventListener('beforeinstallprompt', (e) => {
        e.preventDefault();
        deferredPrompt = e;
        if (installBtn) installBtn.style.display = 'inline-flex';
    });

    if (installBtn) {
        installBtn.addEventListener('click', async () => {
            if (!deferredPrompt) return;
            deferredPrompt.prompt();
            const { outcome } = await deferredPrompt.userChoice;
            if (outcome === 'accepted') showToast('SpamShield installed!', 'success');
            deferredPrompt = null;
            installBtn.style.display = 'none';
        });
    }

    // ══════════════════════════════════════════
    //  MODEL STATS BADGE
    // ══════════════════════════════════════════

    function populateModelStats() {
        if (!MODEL_AVAILABLE) return;
        const msbDocs = $('#msbDocs'); const msbFeatures = $('#msbFeatures'); const msbBigrams = $('#msbBigrams');
        if (msbDocs) msbDocs.textContent = MODEL_META.totalDocs.toLocaleString();
        if (msbFeatures) msbFeatures.textContent = (Object.keys(SPAM_WORDS).length + Object.keys(HAM_WORDS).length).toLocaleString();
        if (msbBigrams) msbBigrams.textContent = (Object.keys(SPAM_BIGRAMS).length + Object.keys(HAM_BIGRAMS).length).toLocaleString();
    }

    // ══════════════════════════════════════════
    //  INITIALIZATION
    // ══════════════════════════════════════════

    function init() {
        createParticles();
        initTheme();
        translatePage();
        renderHistory();
        updateStats();
        if (exportBtn) exportBtn.style.display = 'none';
        if (copyResultBtn) copyResultBtn.style.display = 'none';
        if (shareBtn) shareBtn.style.display = 'none';
        if (bulkMode) bulkMode.style.display = 'none';
        if (bulkResults) bulkResults.style.display = 'none';
        initDragDrop();
        initMobileNav();
        initScrollTop();
        initScrollAnimations();
        initCursorGlow();
        populateModelStats();

        // Register service worker
        if ('serviceWorker' in navigator) {
            navigator.serviceWorker.register('./sw.js').then(() => {
                console.log('%c[SpamShield] Service Worker registered — offline ready ✓', 'color: #22d3ee; font-weight: bold;');
            }).catch(() => {});
        }
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();

})();
