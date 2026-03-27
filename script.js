(function() {
    const getDohaNow = () => {
        const now = new Date();
        const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
        return new Date(utc + 3 * 60 * 60 * 1000);
    };

    const isMaintenanceActive = () => {
        // قم بإلغاء صفحة الصيانة بالكامل: رد فعل الموقع يعود طبيعي دائماً.
        return false;
    };

    const path = window.location.pathname.toLowerCase();
    if (isMaintenanceActive() && !path.includes('maintenance.html')) {
        window.location.href = 'maintenance.html';
        return;
    }
})();

document.addEventListener("DOMContentLoaded", () => {

    // --- Page Loader Logic ---
    const pageLoader = document.getElementById('page-loader');
    if (pageLoader) {
        // Add a slight delay to allow the animation to be seen
        setTimeout(() => {
            pageLoader.classList.add('loaded');
        }, 800);
    }

    // --- Multi-Language Support ---
    const translations = {
        ar: {
            nav_home: "الرئيسية",
            nav_about: "نبذة عنا",
            nav_gear: "العتاد",
            nav_recruit: "الإنضمام",
            nav_store: "متجر 911",
            hero_title: "911 E-SPORTS",
            hero_sub: "الإثارة تبدأ الآن. السيادة تبدأ من داخل العرين.",
            btn_gear: "استعرض العتاد",
            btn_join: "انضم إلى العرين",
            section_about: "نبذة عنا",
            about_quote: `"رؤية تبدأ بـشبل، وطموح يعانق السماء"`,
            about_p1: `من قلب الدوحة، انطلقت 911 E-sports لترسم ملامح جديدة للرياضات الإلكترونية في المنطقة. نحن لسنا مجرد فريق للمنافسة، بل نحن "عرين" يجمع بين الموهبة الفطرية والاحترافية العالية.`,
            about_p2: `في 911، نؤمن بأن الرحلة تبدأ بالشغف وتستمر بالانضباط. اخترنا "الفهد" شعاراً لنا لأنه يمثل السرعة والذكاء، وجعلنا من "فهودي" تميمتنا ليكون رمزاً للجيل الجديد الذي ينمو ويتطور داخل أسوارنا. نحن هنا لنبني مجتمعاً رياضياً يفخر به الجميع، ولنقدم لجمهورنا تجربة استثنائية تجمع بين رقيّ الهوية وقوة الأداء.`,
            about_p3: `911.. حيث تصنع المواهب، وتكتب الحكايات.`,
            about_goals_title: "أهدافنا (Our Goals)",
            about_goal1_title: "صناعة جيل محترف:",
            about_goal1_desc: "اكتشاف المواهب الواعدة وتوفير البيئة المناسبة لتطويرهم، ليكونوا واجهة مشرفة للرياضات الإلكترونية في قطر والمنطقة.",
            about_goal2_title: "تطوير ثقافة القيمنق:",
            about_goal2_desc: "ترسيخ مفهوم الاحترافية والانضباط في اللعب، ونشر روح التنافس الشريف بين مجتمعات اللاعبين.",
            about_goal3_title: "الريادة التقنية:",
            about_goal3_desc: "دمج أحدث التقنيات والذكاء الاصطناعي في التدريب والإدارة، لضمان بقاء فريقنا دايماً في طليعة التطور الرقمي.",
            about_goal4_title: "الاستدامة والنمو:",
            about_goal4_desc: "بناء كيان مؤسسي مستدام يدعم لاعبيه على المدى الطويل، ويخلق فرصاً حقيقية للمبدعين في كافة مجالات الرياضة الإلكترونية.",
            section_gear: "العتاد",
            product_jersey_title: "تيشيرت 911 الشبح",
            product_jersey_desc: "أقمشة نخبوية منسوجة بتقنيات متقدمة مع تطريز ذهبي يعكس الفخامة والقوة. انقر للتفاصيل والشراء.",
            tag_pro_only: "للمحترفين فقط / ليس للبيع",
            product_chair_title: "كرسي القيادة 911",
            product_chair_desc: "تصميم هندسي يوفر الراحة والسيطرة التامة أثناء المنافسات الشرسة.",
            section_recruit: "الإنضمام",
            recruit_text: "هل تمتلك المهارة والولاء لتكون جزءاً من العرين؟",
            btn_join_team: "انضم إلى الفريق",
            footer_copy: "© 2026 911 E-SPORTS. Directed by Ahmed Hisham-CEO.",
            // Store specific
            tag_coming_soon: "إصدار قادم / Coming Soon",
            product_price_tbd: "السعر: لم يحدد بعد",
            product_jersey_desc_long: "صُمم خصيصاً للمهيمنين في ساحة المعركة. أقمشة نخبوية منسوجة بتقنيات متقدمة للتهوية مع تطريز ذهبي يعكس الفخامة والقوة. ارتده واجعل حضورك مرعباً.",
            label_size: "المقاس:",
            label_quantity: "الكمية:",
            btn_available_soon: "يتوفر قريباً للتسوق",
            text_stay_tuned: "🌟 ترقبوا الإعلان الرسمي",
            // Join specific
            join_form_title: "نموذج تسجيل النخبة",
            join_form_subtitle: "أثبت جدارتك. املأ البيانات أدناه ليتم استعراض طلبك من قبل القيادة.",
            label_fullname: "الاسم الكامل:",
            label_age: "العمر:",
            label_country: "بلد الإقامة:",
            label_game: "اللعبة التي تحترفها:",
            option_choose_game: "اختر اللعبة...",
            option_other: "أخرى",
            label_platform: "منصة اللعب:",
            option_choose_platform: "اختر المنصة...",
            option_pc: "كمبيوتر شخصي (PC)",
            option_mobile: "جوال (Mobile)",
            label_email: "البريد الإلكتروني للتواصل:",
            btn_submit_join: "إرسال طلب الانضمام 🚀",
            msg_join_success: "تم إرسال طلبك بنجاح! سيتم مراجعته من قبل القيادة وقريباً يتم الرد عليك.",
            // Admin specific
            admin_title: "نظام الإدارة - وصول المدير (CEO)",
            admin_logout: "تسجيل الخروج",
            admin_role: "المدير التنفيذي (CEO)",
            admin_nav_stats: "📊 إحصائيات الموقع",
            admin_nav_players: "🎮 بيانات اللاعبين",
            admin_nav_settings: "⚙️ إعدادات النظام",
            admin_dashboard_title: "لوحة القيادة",
            stat_real_visits: "الزيارات الحقيقية",
            stat_real_visits_desc: "يتم تحديثها بالوقت الفعلي",
            stat_pending_req: "طلبات الانضمام المتراكمة",
            stat_pending_req_desc: "يتم الحفظ محلياً",
            panel_traffic_title: "أكثر الدول زيارة للموقع (إحصائيات حية بالوقت الفعلي)",
            panel_traffic_desc: "📊 هذه البيانات يتم جمعها بشكل حقيقي من زيارات الأجهزة التي تفتح الموقع باستخدام (IP Geolocation API).",
            panel_traffic_loading: "جاري تحليل البيانات الحقيقية من الخرائط الجغرافية...",
            panel_players_title: "مركز بيانات اللاعبين الجدد",
            table_req_id: "رقم الطلب",
            table_player_name: "اسم اللاعب",
            table_game_platform: "اللعبة / المنصة",
            table_country: "دولة الإقامة",
            table_status: "حالة الطلب",
            table_action: "إجراء",
            table_empty_req: "لا توجد طلبات انضمام جديدة حتى الآن.",
            badge_new_req: "طلب جديد",
            btn_review: "استعراض",
            traffic_no_data: "لا توجد بيانات زيارات فعلية مسجلة بعد. قم بزيارة الموقع من أجهزة أخرى.",
            label_visits: "زيارات",
            panel_add_player: "إضافة عضو جديد",
            btn_add_player: "إضافة العضو",
            placeholder_name: "اسم اللاعب",
            placeholder_game: "اللعبة (مثال: Valorant)",
            placeholder_platform: "المنصة (مثال: PC)",
            placeholder_country: "الدولة",
            placeholder_email: "البريد الإلكتروني",
            // Fahoody
            fahoody_name: "فهودي",
            fahoody_greeting: "يا هلا ومسهلا بك في عرين 911! أنا فهودي، مساعدك الذكي 🐆. وشلون أقدر أخدمك اليوم؟",
            fahoody_placeholder: "اسأل فهودي..."
        },
        en: {
            nav_home: "Home",
            nav_about: "About Us",
            nav_gear: "Gear",
            nav_recruit: "Recruitment",
            nav_store: "911 Store",
            hero_title: "911 E-SPORTS",
            hero_sub: "The thrill begins now. Dominance starts from within the den.",
            btn_gear: "Explore Gear",
            btn_join: "Join the Den",
            section_about: "About Us",
            about_quote: `"A vision starting with a cub, and an ambition embracing the sky"`,
            about_p1: `From the heart of Doha, 911 E-sports emerged to draw new features for esports in the region. We are not just a competing team; we are a "den" that combines innate talent with high professionalism.`,
            about_p2: `At 911, we believe the journey begins with passion and continues with discipline. We chose the "Cheetah" as our logo because it represents speed and intelligence, and made "Fahoody" our mascot to symbolize the new generation growing and evolving within our walls. We are here to build a sports community that everyone is proud of, and to offer our audience an exceptional experience that blends the elegance of identity with the power of performance.`,
            about_p3: `911.. where talents are made, and stories are written.`,
            about_goals_title: "Our Goals",
            about_goal1_title: "Creating a Professional Generation:",
            about_goal1_desc: "Discovering promising talents and providing the right environment to develop them, making them an honorable front for esports in Qatar and the region.",
            about_goal2_title: "Developing Gaming Culture:",
            about_goal2_desc: "Consolidating the concept of professionalism and discipline in play, and spreading the spirit of honorable competition among gaming communities.",
            about_goal3_title: "Tech Leadership:",
            about_goal3_desc: "Integrating the latest technologies and artificial intelligence in training and management, to ensure our team is always at the forefront of digital evolution.",
            about_goal4_title: "Sustainability and Growth:",
            about_goal4_desc: "Building a sustainable organizational entity that supports its players in the long term, and creates real opportunities for creators in all fields of esports.",
            section_gear: "Gear",
            product_jersey_title: "911 Ghost Jersey",
            product_jersey_desc: "Elite fabrics woven with advanced techniques and gold embroidery reflecting luxury and power. Click for details.",
            tag_pro_only: "Pros Only / Not For Sale",
            product_chair_title: "911 Command Chair",
            product_chair_desc: "Ergonomic design providing total comfort and control during fierce competitions.",
            section_recruit: "Recruitment",
            recruit_text: "Do you have the skill and loyalty to be part of the den?",
            btn_join_team: "Join the Team",
            footer_copy: "© 2026 911 E-SPORTS. Directed by Ahmed Hisham-CEO.",
            // Store specific
            tag_coming_soon: "Coming Soon",
            product_price_tbd: "Price: TBD",
            product_jersey_desc_long: "Designed specifically for dominators on the battlefield. Elite fabrics woven with advanced ventilation techniques and gold embroidery reflecting luxury. Wear it and make your presence terrifying.",
            label_size: "Size:",
            label_quantity: "Quantity:",
            btn_available_soon: "Available Soon",
            text_stay_tuned: "🌟 Stay tuned for the official announcement",
            // Join specific
            join_form_title: "Elite Registration Form",
            join_form_subtitle: "Prove your worth. Fill out the details below to have your request reviewed by command.",
            label_fullname: "Full Name:",
            label_age: "Age:",
            label_country: "Country of Residence:",
            label_game: "Your Main Game:",
            option_choose_game: "Choose Game...",
            option_other: "Other",
            label_platform: "Gaming Platform:",
            option_choose_platform: "Choose Platform...",
            option_pc: "Personal Computer (PC)",
            option_mobile: "Mobile",
            label_email: "Contact Email:",
            btn_submit_join: "Submit Request 🚀",
            msg_join_success: "Your request has been successfully submitted! It will be reviewed by command and we will reply soon.",
            // Admin specific
            admin_title: "Management System - CEO Access",
            admin_logout: "Logout",
            admin_role: "Chief Executive Officer (CEO)",
            admin_nav_stats: "📊 Site Statistics",
            admin_nav_players: "🎮 Player Data",
            admin_nav_settings: "⚙️ System Settings",
            admin_dashboard_title: "Dashboard",
            stat_real_visits: "Real Visits",
            stat_real_visits_desc: "Updated in real-time",
            stat_pending_req: "Pending Join Requests",
            stat_pending_req_desc: "Saved locally",
            panel_traffic_title: "Top Visiting Countries (Real-Time Stats)",
            panel_traffic_desc: "📊 This data is collected in real-time from devices accessing the site using the IP Geolocation API.",
            panel_traffic_loading: "Analyzing real geographic data...",
            panel_players_title: "New Player Data Center",
            table_req_id: "Request ID",
            table_player_name: "Player Name",
            table_game_platform: "Game / Platform",
            table_country: "Country of Residence",
            table_status: "Request Status",
            table_action: "Action",
            table_empty_req: "No new join requests yet.",
            badge_new_req: "New Request",
            btn_review: "Review",
            traffic_no_data: "No real visit data recorded yet. Please visit the site from other devices.",
            label_visits: "Visits",
            panel_add_player: "Add New Member",
            btn_add_player: "Add Member",
            placeholder_name: "Player Name",
            placeholder_game: "Game (e.g. Valorant)",
            placeholder_platform: "Platform (e.g. PC)",
            placeholder_country: "Country",
            placeholder_email: "Email Address",
            // Fahoody
            fahoody_name: "Fahoody",
            fahoody_greeting: "Welcome to the futuristic 911 den! I am Fahoody, your smart assistant 🐆. How can I help you today?",
            fahoody_placeholder: "Ask Fahoody..."
        },
        de: {
            nav_home: "Startseite",
            nav_about: "Über uns",
            nav_gear: "Ausrüstung",
            nav_recruit: "Rekrutierung",
            nav_store: "911 Geschäft",
            hero_title: "911 E-SPORTS",
            hero_sub: "Der Nervenkitzel beginnt jetzt. Dominanz beginnt in der Höhle.",
            btn_gear: "Ausrüstung",
            btn_join: "Der Höhle beitreten",
            section_about: "Über uns",
            about_quote: `"Eine Vision, die mit einem Jungen beginnt, und ein Ehrgeiz, der den Himmel umarmt"`,
            about_p1: `Aus dem Herzen von Doha ist 911 E-sports hervorgegangen, um dem E-Sport in der Region neue Züge zu verleihen. Wir sind nicht nur ein konkurrierendes Team, wir sind eine "Höhle", die angeborenes Talent mit hoher Professionalität verbindet.`,
            about_p2: `Bei 911 glauben wir, dass die Reise mit Leidenschaft beginnt und mit Disziplin weitergeht. Wir haben den "Gepard" als unser Logo gewählt, weil er Geschwindigkeit und Intelligenz repräsentiert, und "Fahoody" zu unserem Maskottchen gemacht, um die neue Generation zu symbolisieren, die in unseren Mauern wächst. Wir sind hier, um eine Sportgemeinschaft aufzubauen, auf die jeder stolz ist, und unserem Publikum ein außergewöhnliches Erlebnis zu bieten, das die Eleganz der Identität mit der Kraft der Leistung verbindet.`,
            about_p3: `911.. wo Talente gemacht und Geschichten geschrieben werden.`,
            about_goals_title: "Unsere Ziele",
            about_goal1_title: "Eine professionelle Generation schaffen:",
            about_goal1_desc: "Vielversprechende Talente entdecken und die richtige Umgebung für ihre Entwicklung bieten, um sie zu einem ehrenhaften Aushängeschild für den E-Sport in Katar und der Region zu machen.",
            about_goal2_title: "Entwicklung der Gaming-Kultur:",
            about_goal2_desc: "Festigung des Konzepts von Professionalität und Disziplin beim Spielen und Verbreitung des Geistes des ehrenhaften Wettbewerbs in Gaming-Communities.",
            about_goal3_title: "Technologische Führung:",
            about_goal3_desc: "Integration der neuesten Technologien und künstlicher Intelligenz in Training und Management, um sicherzustellen, dass unser Team immer an der Spitze der digitalen Entwicklung steht.",
            about_goal4_title: "Nachhaltigkeit und Wachstum:",
            about_goal4_desc: "Aufbau einer nachhaltigen organisatorischen Einheit, die ihre Spieler langfristig unterstützt und echte Chancen für Schöpfer in allen Bereichen des E-Sports schafft.",
            section_gear: "Ausrüstung",
            product_jersey_title: "911 Ghost Trikot",
            product_jersey_desc: "Elitestoffe mit fortschrittlichen Techniken gewebt und Goldstickerei. Klicken Sie für Details.",
            tag_pro_only: "Nur Profis / Nicht zum Verkauf",
            product_chair_title: "911 Kommandostuhl",
            product_chair_desc: "Ergonomisches Design für absoluten Komfort und Kontrolle.",
            section_recruit: "Rekrutierung",
            recruit_text: "Hast du das Können und die Loyalität, um Teil der Höhle zu sein?",
            btn_join_team: "Tritt dem Team bei",
            footer_copy: "© 2026 911 E-SPORTS. Directed by Ahmed Hisham-CEO.",
            // Store specific
            tag_coming_soon: "Demnächst",
            product_price_tbd: "Preis: TBD",
            product_jersey_desc_long: "Speziell für Dominatoren auf dem Schlachtfeld entwickelt. Elitestoffe mit fortschrittlichen Belüftungstechniken und Goldstickerei, die Luxus widerspiegelt. Trage es und mache deine Präsenz furchteinflößend.",
            label_size: "Größe:",
            label_quantity: "Menge:",
            btn_available_soon: "Bald verfügbar",
            text_stay_tuned: "🌟 Bleiben Sie dran für die offizielle Ankündigung",
            // Join specific
            join_form_title: "Elite Registrierungsformular",
            join_form_subtitle: "Beweise deinen Wert. Fülle die untenstehenden Details aus.",
            label_fullname: "Vollständiger Name:",
            label_age: "Alter:",
            label_country: "Wohnsitzland:",
            label_game: "Dein Hauptspiel:",
            option_choose_game: "Spiel wählen...",
            option_other: "Andere",
            label_platform: "Gaming-Plattform:",
            option_choose_platform: "Plattform wählen...",
            option_pc: "Personalcomputer (PC)",
            option_mobile: "Mobil",
            label_email: "Kontakt-Email:",
            btn_submit_join: "Anfrage senden 🚀",
            msg_join_success: "Deine Anfrage wurde erfolgreich gesendet! Sie wird vom Kommando geprüft.",
            // Admin specific
            admin_title: "Verwaltungssystem - CEO-Zugang",
            admin_logout: "Abmelden",
            admin_role: "Geschäftsführer (CEO)",
            admin_nav_stats: "📊 Seitenstatistik",
            admin_nav_players: "🎮 Spielerdaten",
            admin_nav_settings: "⚙️ Systemeinstellungen",
            admin_dashboard_title: "Dashboard",
            stat_real_visits: "Echte Besuche",
            stat_real_visits_desc: "Wird in Echtzeit aktualisiert",
            stat_pending_req: "Ausstehende Beitrittsanfragen",
            stat_pending_req_desc: "Lokal gespeichert",
            panel_traffic_title: "Top-Besucherländer (Echtzeitstatistiken)",
            panel_traffic_desc: "📊 Diese Daten werden in Echtzeit erfasst.",
            panel_traffic_loading: "Geografische Echtzeitdaten werden analysiert...",
            panel_players_title: "Neues Spieler-Rechenzentrum",
            table_req_id: "Anfrage-ID",
            table_player_name: "Spielername",
            table_game_platform: "Spiel / Plattform",
            table_country: "Wohnsitzland",
            table_status: "Anfragestatus",
            table_action: "Aktion",
            table_empty_req: "Bisher keine neuen Beitrittsanfragen.",
            badge_new_req: "Neue Anfrage",
            btn_review: "Überprüfen",
            traffic_no_data: "Noch keine echten Besuchsdaten aufgezeichnet.",
            label_visits: "Besuche",
            panel_add_player: "Neues Mitglied hinzufügen",
            btn_add_player: "Mitglied hinzufügen",
            placeholder_name: "Spielername",
            placeholder_game: "Spiel (z.B. Valorant)",
            placeholder_platform: "Plattform (z.B. PC)",
            placeholder_country: "Land",
            placeholder_email: "E-Mail-Adresse",
            // Fahoody
            fahoody_name: "Fahoody",
            fahoody_greeting: "Willkommen in der futuristischen 911-Höhle! Ich bin Fahoody, Ihr intelligenter Assistent 🐆. Wie kann ich Ihnen heute helfen?",
            fahoody_placeholder: "Frag Fahoody..."
        },
        fr: {
            nav_home: "Accueil",
            nav_about: "À propos",
            nav_gear: "Équipement",
            nav_recruit: "Recrutement",
            nav_store: "Boutique 911",
            hero_title: "911 E-SPORTS",
            hero_sub: "Le frisson commence maintenant. La domination commence de l'intérieur.",
            btn_gear: "Explorer l'équipement",
            btn_join: "Rejoindre la Tanière",
            section_about: "À propos",
            about_quote: `"Une vision qui commence par un lionceau, et une ambition qui embrasse le ciel"`,
            about_p1: `Du cœur de Doha, 911 E-sports a émergé pour dessiner de nouveaux traits pour l'e-sport dans la région. Nous ne sommes pas seulement une équipe compétitive, nous sommes une "tanière" qui combine le talent inné avec un grand professionnalisme.`,
            about_p2: `Chez 911, nous croyons que le voyage commence par la passion et se poursuit par la discipline. Nous avons choisi le "Guépard" comme logo car il représente la vitesse et l'intelligence, et avons fait de "Fahoody" notre mascotte pour symboliser la nouvelle génération qui grandit et évolue entre nos murs. Nous sommes ici pour bâtir une communauté sportive dont tout le monde est fier et pour offrir à notre public une expérience exceptionnelle qui mêle l'élégance de l'identité à la puissance de la performance.`,
            about_p3: `911.. où les talents se forgent, et les histoires s'écrivent.`,
            about_goals_title: "Nos Objectifs",
            about_goal1_title: "Créer une génération professionnelle :",
            about_goal1_desc: "Découvrir des talents prometteurs et fournir l'environnement adéquat pour les développer, afin d'en faire une vitrine honorable pour l'e-sport au Qatar et dans la région.",
            about_goal2_title: "Développer la culture du jeu :",
            about_goal2_desc: "Consolider le concept de professionnalisme et de discipline dans le jeu, et diffuser l'esprit de compétition honorable au sein des communautés de joueurs.",
            about_goal3_title: "Leadership technologique :",
            about_goal3_desc: "Intégrer les dernières technologies et l'intelligence artificielle dans la formation et la gestion, pour s'assurer que notre équipe soit toujours à la pointe de l'évolution numérique.",
            about_goal4_title: "Durabilité et croissance :",
            about_goal4_desc: "Bâtir une entité organisationnelle durable qui soutient ses joueurs à long terme et crée de véritables opportunités pour les créateurs dans tous les domaines de l'e-sport.",
            section_gear: "Équipement",
            product_jersey_title: "Maillot 911 Ghost",
            product_jersey_desc: "Tissus d'élite tissés avec des techniques avancées et des broderies dorées. Cliquez pour les détails.",
            tag_pro_only: "Pros Uniquement / Pas à Vendre",
            product_chair_title: "Chaise de Commandement 911",
            product_chair_desc: "Design ergonomique offrant un confort et un contrôle totaux lors de compétitions féroces.",
            section_recruit: "Recrutement",
            recruit_text: "Avez-vous les compétences et la loyauté nécessaires pour faire partie de la tanière?",
            btn_join_team: "Rejoindre l'équipe",
            footer_copy: "© 2026 911 E-SPORTS. Directed by Ahmed Hisham-CEO.",
            // Store specific
            tag_coming_soon: "Bientôt disponible",
            product_price_tbd: "Prix : À déterminer",
            product_jersey_desc_long: "Conçu spécifiquement pour les dominateurs sur le champ de bataille. Des tissus d'élite tissés avec des techniques de ventilation avancées. Portez-le et rendez votre présence terrifiante.",
            label_size: "Taille:",
            label_quantity: "Quantité:",
            btn_available_soon: "Bientôt disponible",
            text_stay_tuned: "🌟 Restez à l'écoute pour l'annonce officielle",
            // Join specific
            join_form_title: "Formulaire d'inscription Élite",
            join_form_subtitle: "Prouvez votre valeur. Remplissez les détails ci-dessous.",
            label_fullname: "Nom Complet:",
            label_age: "Âge:",
            label_country: "Pays de Résidence:",
            label_game: "Votre jeu principal:",
            option_choose_game: "Choisir un jeu...",
            option_other: "Autre",
            label_platform: "Plateforme de jeu:",
            option_choose_platform: "Choisir une plateforme...",
            option_pc: "Ordinateur Personnel (PC)",
            option_mobile: "Mobile",
            label_email: "Email de Contact:",
            btn_submit_join: "Soumettre la demande 🚀",
            msg_join_success: "Votre demande a été soumise avec succès! Elle sera examinée par notre commande.",
            // Admin specific
            admin_title: "Système de Gestion - Accès PDG",
            admin_logout: "Se déconnecter",
            admin_role: "Directeur Général (PDG)",
            admin_nav_stats: "📊 Statistiques du Site",
            admin_nav_players: "🎮 Données des Joueurs",
            admin_nav_settings: "⚙️ Paramètres du Système",
            admin_dashboard_title: "Tableau de Bord",
            stat_real_visits: "Visites Réelles",
            stat_real_visits_desc: "Mis à jour en temps réel",
            stat_pending_req: "Demandes Tanière en attente",
            stat_pending_req_desc: "Enregistré localement",
            panel_traffic_title: "Top Pays Visiteurs (Statistiques en temps réel)",
            panel_traffic_desc: "📊 Ces données sont collectées en temps réel à partir des visites.",
            panel_traffic_loading: "Analyse des données géographiques réelles...",
            panel_players_title: "Centre de Données des Nouveaux Joueurs",
            table_req_id: "ID Demande",
            table_player_name: "Nom du Joueur",
            table_game_platform: "Jeu / Plateforme",
            table_country: "Pays de Résidence",
            table_status: "Statut de la Demande",
            table_action: "Action",
            table_empty_req: "Aucune nouvelle demande d'inscription pour le moment.",
            badge_new_req: "Nouvelle Demande",
            btn_review: "Examiner",
            traffic_no_data: "Aucune donnée de visite réelle enregistrée pour le moment.",
            label_visits: "Visites",
            panel_add_player: "Ajouter un nouveau membre",
            btn_add_player: "Ajouter le membre",
            placeholder_name: "Nom du joueur",
            placeholder_game: "Jeu (ex. Valorant)",
            placeholder_platform: "Plateforme (ex. PC)",
            placeholder_country: "Pays",
            placeholder_email: "Adresse e-mail",
            // Fahoody
            fahoody_name: "Fahoody",
            fahoody_greeting: "Bienvenue dans la tanière futuriste 911 ! Je suis Fahoody, votre assistant intelligent 🐆. Comment puis-je vous aider aujourd'hui ?",
            fahoody_placeholder: "Demandez à Fahoody..."
        }
    };

    const setLanguage = (lang) => {
        document.documentElement.lang = lang;
        if (lang === 'ar') {
            document.documentElement.dir = 'rtl';
        } else {
            document.documentElement.dir = 'ltr';
        }

        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang] && translations[lang][key]) {
                el.textContent = translations[lang][key];
            }
        });

        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            if (translations[lang] && translations[lang][key]) {
                el.placeholder = translations[lang][key];
            }
        });

        // Update the select dropdown visually across pages
        const switchers = document.querySelectorAll('.lang-select');
        switchers.forEach(s => s.value = lang);
    };

    // Initialize language from local storage or default to Arabic
    const savedLang = localStorage.getItem('site_lang') || 'ar';
    setLanguage(savedLang);

    // Handle language switching
    const langSwitchers = document.querySelectorAll('.lang-select');
    langSwitchers.forEach(switcher => {
        switcher.addEventListener('change', (e) => {
            const newLang = e.target.value;
            localStorage.setItem('site_lang', newLang);
            setLanguage(newLang);
        });
    });

    // --- Dynamic Country Loading ---
    const loadCountries = () => {
        const countrySelect = document.getElementById('country');
        if (countrySelect && countrySelect.tagName === 'SELECT') {
            const countries = [
                "🇺🇸 الولايات المتحدة +1", "🇨🇦 كندا +1", "🇰🇳 سانت كيتس ونيفيس +1-869", "🇻🇨 سانت فينسنت والغرينادين +1-784",
                "🇱🇨 سانت لوسيا +1-758", "🇩🇲 دومينيكا +1-767", "🇬🇩 غرينادا +1-473", "🇦🇬 أنتيغوا وباربودا +1-268",
                "🇧🇧 باربادوس +1-246", "🇧🇸 جزر البهاما +1-242", "🇹🇹 ترينيداد وتوباغو +1-868", "🇯🇲 جامايكا +1-876",
                "🇩🇴 جمهورية الدومينيكان +1-809", "🇪🇬 مصر +20", "🇸🇿 إسواتيني +268", "🇲🇦 المغرب +212",
                "🇩🇿 الجزائر +213", "🇬🇲 غامبيا +220", "🇸🇳 السنغال +221", "🇲🇷 موريتانيا +222",
                "🇲🇱 مالي +223", "🇬🇳 غينيا +224", "🇮🇨 ساحل العاج +225", "🇧🇫 بوركينا فاسو +226",
                "🇳🇪 النيجر +227", "🇹🇬 توغو +228", "🇧🇯 بنين +229", "🇲🇺 موريشيوس +230",
                "🇱🇷 ليبيريا +231", "🇸🇱 سيراليون +232", "🇬🇭 غانا +233", "🇳🇬 نيجيريا +234",
                "🇹🇩 تشاد +235", "🇨🇫 أفريقيا الوسطى +236", "🇨🇲 الكاميرون +237", "🇨🇻 كابو فيردي +238",
                "🇸🇹 ساو تومي وبرينسيبي +239", "🇬🇶 غينيا الاستوائية +240", "🇬🇦 الغابون +241", "🇨🇬 الكونغو +242",
                "🇨🇩 الكونغو الديمقراطية +243", "🇦🇴 أنغولا +244", "🇬🇼 غينيا بيساو +245", "🇸🇨 سيشل +248",
                "🇸🇩 السودان +249", "🇷🇼 رواندا +250", "🇪🇹 إثيوبيا +251", "🇸🇴 الصومال +252",
                "🇩🇯 جيبوتي +253", "🇰🇪 كينيا +254", "🇹🇿 تنزانيا +255", "🇺🇬 أوغندا +256",
                "🇧🇮 بوروندي +257", "🇲🇿 موزمبيق +258", "🇿🇲 زامبيا +260", "🇲🇬 مدغشقر +261",
                "🇿🇼 زيمبابوي +263", "🇳🇦 ناميبيا +264", "🇲🇼 ملاوي +265", "🇱🇸 ليسوتو +266",
                "🇧🇼 بوتسوانا +267", "🇰🇲 جزر القمر +269", "🇿🇦 جنوب أفريقيا +27", "🇪🇷 إريتريا +291",
                "🇬🇷 اليونان +30", "🇳🇱 هولندا +31", "🇧🇪 بلجيكا +32", "🇫🇷 فرنسا +33",
                "🇪🇸 إسبانيا +34", "🇭🇺 المجر +36", "🇱🇮 ليختنشتاين +423", "🇻🇦 الفاتيكان +39",
                "🇮🇹 إيطاليا +39", "🇷🇴 رومانيا +40", "🇨🇭 سويسرا +41", "🇦🇹 النمسا +43",
                "🇬🇧 المملكة المتحدة +44", "🇩🇰 الدنمارك +45", "🇸🇪 السويد +46", "🇳🇴 النرويج +47",
                "🇵🇱 بولندا +48", "🇩🇪 ألمانيا +49", "🇵🇪 بيرو +51", "🇲🇽 المكسيك +52",
                "🇨🇺 كوبا +53", "🇦🇷 الأرجنتين +54", "🇧🇷 البرازيل +55", "🇨🇱 تشيلي +56",
                "🇨🇴 كولومبيا +57", "🇻🇪 فنزويلا +58", "🇧🇴 بوليفيا +591", "🇬🇾 غيانا +592",
                "🇪🇨 الإكوادور +593", "🇵🇾 باراغواي +595", "🇸🇷 سورينام +597", "🇺🇾 أوروغواي +598",
                "🇲🇾 ماليزيا +60", "🇦🇺 أستراليا +61", "🇮🇩 إندونيسيا +62", "🇵🇭 الفلبين +63",
                "🇳🇿 نيوزيلندا +64", "🇸🇬 سنغافورة +65", "🇹🇭 تايلاند +66", "🇹🇱 تيمور الشرقية +670",
                "🇧🇳 بروناي +673", "🇳🇷 ناورو +674", "🇵🇬 بابوا غينيا الجديدة +675", "🇹🇴 تونغا +676",
                "🇸🇧 جزر سليمان +677", "🇻🇺 فانواتو +678", "🇫🇯 فيجي +679", "🇵🇼 بالاو +680",
                "🇼🇸 ساموا +685", "🇰🇮 كيريباتي +686", "🇹🇻 توفالو +688", "🇫🇲 ميكرونيزيا +691",
                "🇲🇭 جزر مارشال +692", "🇷🇺 روسيا +7", "🇰🇿 كازاخستان +7", "🇯🇵 اليابان +81",
                "🇰🇷 كوريا الجنوبية +82", "🇻🇳 فيتنام +84", "🇰🇵 كوريا الشمالية +850", "🇭🇰 هونج كونج +852",
                "🇲🇴 ماكاو +853", "🇰🇭 كمبوديا +855", "🇱🇦 لاوس +856", "🇨🇳 الصين +86",
                "🇧🇩 بنغلاديش +880", "🇹🇷 تركيا +90", "🇮🇳 الهند +91", "🇵🇰 باكستان +92",
                "🇦🇫 أفغانستان +93", "🇱🇰 سريلانكا +94", "🇲🇲 ميانمار +95", "🇲🇻 جزر المالديف +960",
                "🇱🇧 لبنان +961", "🇯🇴 الأردن +962", "🇸🇾 سوريا +963", "🇮🇶 العراق +964",
                "🇰🇼 الكويت +965", "🇸🇦 السعودية +966", "🇾🇪 اليمن +967", "🇴🇲 عمان +968",
                "🇵🇸 فلسطين +970", "🇦🇪 الإمارات +971", "🇧🇭 البحرين +973", "🇶🇦 قطر +974",
                "🇧🇹 بوتان +975", "🇲🇳 منغوليا +976", "🇳🇵 نيبال +977", "🇹🇯 طاجيكستان +992",
                "🇹🇲 تركمانستان +993", "🇦🇿 أذربيجان +994", "🇬🇪 جورجيا +995", "🇰🇬 قيرغيزستان +996",
                "🇺🇿 أوزبكستان +998"
            ];
            
            countries.forEach(countryText => {
                const option = document.createElement('option');
                option.value = countryText;
                option.textContent = countryText;
                option.style.background = "var(--bg-color)";
                option.style.color = "var(--text-light)";
                countrySelect.appendChild(option);
            });
        }
    };
    loadCountries();

    // Fade-in animations on scroll
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach(el => observer.observe(el));

    // Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    const navbar = document.querySelector('.navbar');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            navLinks.classList.toggle('active');
        });

        // Close menu when clicking on nav links
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
            });
        });

        // Close menu when clicking outside navbar
        document.addEventListener('click', (e) => {
            if (navLinks.classList.contains('active')) {
                // Check if click is outside navbar entirely
                if (!navbar.contains(e.target)) {
                    navLinks.classList.remove('active');
                }
            }
        });

        // Close menu on window resize above mobile breakpoint
        window.addEventListener('resize', () => {
            if (window.innerWidth > 768 && navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
            }
        });
    }

    // Smooth Scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                if (navLinks.classList.contains('active')) {
                    navLinks.classList.remove('active');
                }

                window.scrollTo({
                    top: targetElement.offsetTop - 80, // offset for fixed header
                    behavior: 'smooth'
                });
            }
        });
    });

    // Theme Toggle Logic
    const themeBtn = document.getElementById('theme-toggle');
    const currentTheme = localStorage.getItem('theme');
    const sunIcon = '☀️';
    const moonIcon = '🌙';

    // Check saved theme
    if (currentTheme) {
        document.body.setAttribute('data-theme', currentTheme);
        if (currentTheme === 'light') {
            themeBtn.innerHTML = moonIcon;
        } else {
            themeBtn.innerHTML = sunIcon;
        }
    }

    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            let theme = document.body.getAttribute('data-theme');

            if (theme === 'light') {
                document.body.removeAttribute('data-theme');
                localStorage.setItem('theme', 'dark');
                themeBtn.innerHTML = sunIcon;
            } else {
                document.body.setAttribute('data-theme', 'light');
                localStorage.setItem('theme', 'light');
                themeBtn.innerHTML = moonIcon;
            }
        });
    }

    // --- Store Page Logic ---
    const sizeBtns = document.querySelectorAll('.size-btn');
    const minusBtn = document.querySelector('.qty-btn.minus');
    const plusBtn = document.querySelector('.qty-btn.plus');
    const qtyInput = document.getElementById('qty-input');
    const buyNowBtn = document.getElementById('buy-now-btn');

    // Size Selection
    if (sizeBtns.length > 0) {
        sizeBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                sizeBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
            });
        });
    }

    // Quantity Selection
    if (minusBtn && plusBtn && qtyInput) {
        minusBtn.addEventListener('click', () => {
            let currentValue = parseInt(qtyInput.value);
            if (currentValue > 1) {
                qtyInput.value = currentValue - 1;
            }
        });

        plusBtn.addEventListener('click', () => {
            let currentValue = parseInt(qtyInput.value);
            if (currentValue < 10) {
                qtyInput.value = currentValue + 1;
            }
        });
    }

    // Buy Now Button Simulation
    if (buyNowBtn) {
        buyNowBtn.addEventListener('click', () => {
            const selectedSize = document.querySelector('.size-btn.active').textContent;
            const quantity = qtyInput.value;

            // Revert original text later
            const originalText = buyNowBtn.textContent;
            buyNowBtn.textContent = 'جارِ المعالجة...';
            buyNowBtn.style.opacity = '0.7';
            buyNowBtn.style.pointerEvents = 'none';

            setTimeout(() => {
                buyNowBtn.textContent = `تم الطلب - مقاس ${selectedSize} (الكمية: ${quantity})`;
                buyNowBtn.style.backgroundColor = '#4CAF50';
                buyNowBtn.style.borderColor = '#4CAF50';
                buyNowBtn.style.color = 'white';

                setTimeout(() => {
                    buyNowBtn.textContent = originalText;
                    buyNowBtn.style.opacity = '1';
                    buyNowBtn.style.pointerEvents = 'auto';
                    buyNowBtn.style.backgroundColor = '';
                    buyNowBtn.style.borderColor = '';
                    buyNowBtn.style.color = '';
                    // Uncomment below to redirect or open a real payment link:
                    // window.open('https://your-payment-link.com', '_blank');
                }, 3000);
            }, 1500);
        });
    }

    // --- Fahoody AI Chatbot Logic ---
    const fahoodyIcon = document.getElementById('fahoody-toggle');
    const fahoodyChat = document.getElementById('fahoody-chat');
    const fahoodyClose = document.getElementById('fahoody-close');
    const fahoodyInput = document.getElementById('fahoody-input');
    const fahoodySend = document.getElementById('fahoody-send');
    const fahoodyMessages = document.getElementById('fahoody-messages');

    // Accept multiple CEO access codes (legacy + current)
    const CEO_CODES = ['911-506018', '911-506108'];

    if (fahoodyIcon && fahoodyChat) {
        // Toggle Chat
        fahoodyIcon.addEventListener('click', () => {
            fahoodyChat.classList.add('open');
            fahoodyInput.focus();
        });

        fahoodyClose.addEventListener('click', () => {
            fahoodyChat.classList.remove('open');
        });

        // Chat logic
        const addMessage = (text, sender) => {
            const msgDiv = document.createElement('div');
            msgDiv.classList.add('fahoody-msg', sender === 'user' ? 'fahoody-msg-user' : 'fahoody-msg-bot');
            msgDiv.textContent = text;
            fahoodyMessages.appendChild(msgDiv);
            fahoodyMessages.scrollTop = fahoodyMessages.scrollHeight;
        };

        // Removed duplicate socket event handlers here; index.html and store.html manage their own streaming socket logic directly.

        const handleSend = (e) => {
            const text = fahoodyInput.value.trim();
            // CEO access code (bypass)
            if (CEO_CODES.includes(text)) {
                if(e) { e.preventDefault(); e.stopPropagation(); }
                sessionStorage.setItem('ceoAccessGranted', 'true');
                addMessage('أهلاً بك أيها القائد 👑. تم تفعيل بروتوكول الإدارة. جاري تحويلك إلى لوحة التحكم...', 'bot');
                fahoodyInput.value = ''; // Clear it before index.html fires
                setTimeout(() => {
                    window.location.href = 'admin.html';
                }, 1500);
            }
            // Marketing Director access code
            else if (text === '911-999000') {
                if(e) { e.preventDefault(); e.stopPropagation(); }
                addMessage('🎯 مرحباً بك يا مدير التسويق! جاري فتح لوحة التحكم الخاصة بالتسويق...', 'bot');
                fahoodyInput.value = '';
                setTimeout(() => {
                    window.location.href = 'admin-marketing.html';
                }, 1500);
            }            // Strategy & Innovation Director access code
            else if (text === '911-203500') {
                if(e) { e.preventDefault(); e.stopPropagation(); }
                addMessage('🧭 مرحباً بك يا أستاذ الحارث! جاري فتح لوحة الاستراتيجية والابتكار...', 'bot');
                fahoodyInput.value = '';
                setTimeout(() => {
                    window.location.href = 'admin-strategy.html';
                }, 1500);
            }        };

        fahoodySend.addEventListener('click', handleSend, true); // true = capture phase
        fahoodyInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') handleSend(e);
        }, true);
    }

    // -----------------------------------------------------
    // Real Analytics Data Collection System
    // -----------------------------------------------------
    const collectVisitorData = async () => {
        // Prevent collecting data if we are already on the admin page to avoid skewing stats
        if (window.location.href.includes('admin.html')) return;

        let hasVisited = sessionStorage.getItem('911_session_visit');

        if (!hasVisited) {
            sessionStorage.setItem('911_session_visit', 'true');

            try {
                // 1. Fetch Real User Country via IP
                const geoRes = await fetch('https://ipapi.co/json/');
                if (geoRes.ok) {
                    const geoData = await geoRes.json();

                    // Create a simple visitor record
                    const visitor = {
                        ip: geoData.ip,
                        country: geoData.country_name,
                        countryCode: geoData.country_code,
                        city: geoData.city,
                        timestamp: new Date().toISOString()
                    };

                    // Save to local storage simulated DB array
                    let trafficData = JSON.parse(localStorage.getItem('911_real_traffic')) || [];

                    // Prevent saving the exact same IP multiple times if desired, or keep all for total logs
                    // Here we just keep appending for real live tracking simulation
                    trafficData.push(visitor);

                    // Keep the array manageable (e.g. last 1000 visits)
                    if (trafficData.length > 1000) trafficData.shift();

                    localStorage.setItem('911_real_traffic', JSON.stringify(trafficData));
                }
            } catch (error) {
                console.log("Could not fetch geolocation for analytics.");
            }
        }
    };

    // Run collector after a small delay to not block page load
    setTimeout(collectVisitorData, 1500);
});
