const fs = require('fs');

const translationsAr = {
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
    about_quote: '"رؤية تبدأ بشغف، وطموح يعانق السماء!"',
    about_p1: "من قلب الدوحة، انطلقت 911 E-sports لترسم ملامح جديدة للرياضات الإلكترونية في المنطقة. نحن لسنا مجرد فريق للمنافسة، بل نحن عرين يجمع بين الموهبة الفطرية والاحترافية العالية.",
    about_p2: "في 911، نؤمن بأن الرحلة تبدأ بالشغف وتستمر بالانضباط. اخترنا الفهد شعاراً لنا لأنه يمثل السرعة والذكاء، وجعلنا من الفهد تميمتنا ليكون رمزاً للجيل الجديد الذي ينمو ويتطور داخل أسوارنا. نحن هنا لنبني مجتمعاً رياضياً يفخر به الجميع، ولنقدم لجمهورنا تجربة استثنائية تجمع بين رقي الهوية وقوة الأداء.",
    about_p3: "911.. حيث تصنع المواهب، وتكتب الحكايات.",
    about_goals_title: "أهدافنا (Our Goals)",
    about_goal1_title: "صناعة جيل محترف:",
    about_goal1_desc: "اكتشاف المواهب الواعدة وتوفير البيئة المناسبة لتطويرهم، ليكونوا واجهة مشرفة للرياضات الإلكترونية في قطر والمنطقة.",
    about_goal2_title: "تطوير ثقافة الجيمننج:",
    about_goal2_desc: "ترسيخ مفهوم الاحترافية والانضباط في اللعب، ونشر روح التنافس الشريف بين مجتمعات اللاعبين.",
    about_goal3_title: "الريادة التقنية:",
    about_goal3_desc: "دمج أحدث التقنيات والذكاء الاصطناعي في التدريب والإدارة، لضمان بقاء فريقنا دائماً في طليعة التطور الرقمي.",
    about_goal4_title: "الاستدامة والنمو:",
    about_goal4_desc: "بناء كيان مؤسسي مستدام يدعم لاعبيه على المدى الطويل، ويخلق فرصاً حقيقية للمبدعين في كافة مجالات الرياضة الإلكترونية.",
    section_gear: "العتاد",
    product_jersey_title: "تيشيرت 911 الشبح",
    product_jersey_desc: "أقمشة نخبوية منسوجة بتقنيات متقدمة مع تطريز ذهبي يعكس الفخامة والقوة. انقر للتفاصيل والشراء.",
    tag_pro_only: "للمحترفين فقط / ليس للبيع",
    product_chair_title: "كرسي القيادة 911",
    product_chair_desc: "تصميم هندسي يوفر الراحة والسيطرة التامة أثناء المنافسات الشرسة.",
    section_recruit: "الإنضمام",
    recruit_text: "هل تمتلك المهارة والولاء لتكون جزءاً من العرين ؟",
    btn_join_team: "انضم إلى الفريق",
    tag_coming_soon: "إصدار قادم / Coming Soon",
    product_price_tbd: "السعر: لم يحدد بعد",
    product_jersey_desc_long: "صُمم خصيصاً للمهيمنين في ساحة المعركة. أقمشة نخبوية منسوجة بتقنيات متقدمة للتهوية مع تطريز ذهبي يعكس الفخامة والقوة. ارتده واجعل حضورك مرعباً.",
    label_size: "المقاس:",
    label_quantity: "الكمية:",
    btn_available_soon: "يتوفر قريباً للتسوق",
    text_stay_tuned: "🌟 ترقبوا الإعلان الرسمي",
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
    panel_traffic_desc: "🚨 هذه البيانات يتم جمعها بشكل حقيقي من زيارات الأجهزة التي تفتح الموقع باستخدام (IP Geolocation API).",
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
    fahoody_name: "فهودي",
    fahoody_greeting: "أهلاً بك في عرين 911 المهيب. أنا فهودي، مساعدك الذكي القنّاص؛ هنا لأرشدك لأقوى أدواتنا وأندر أسرارنا.",
    fahoody_placeholder: "اسأل فهودي..."
};

const hardcodedTranslations = {
    // English-Arabic fallbacks for tags that don't have data-i18n
    "('F*8'1 E3*,/'* A1JB 'D.(1'!...": "بانتظار مستجدات فريق الخبراء...",
    "*3,JD 'D.1H,": "تسجيل الخروج",
    "F8'E 'D%/'1) - H5HD 'DE/J1 (CEO)": "نظام الإدارة - وصول المدير (CEO)",
    "'D1&J3J)": "الرئيسية",
    "F(0) 9F'": "نبذة عنا",
    "'D9*'/": "العتاد",
    "'D%F6E'E": "الإنضمام",
    "(H'() 'DF.()": "بوابة النخبة"
};

const processHtmlFiles = () => {
    const files = fs.readdirSync(".").filter(f => f.endsWith(".html") || f.endsWith(".js"));
    files.forEach(f => {
        if(f === "fix_html.js" || f === "fix_win1252.js") return;
        
        let content = fs.readFileSync(f, "utf8");
        let initial = content;
        
        // 1. Restore data-i18n elements text
        for (const [key, arString] of Object.entries(translationsAr)) {
            // HTML content replacement
            const regex = new RegExp(`data-i18n="${key}">([^<]*)<`, "g");
            content = content.replace(regex, `data-i18n="${key}">${arString}<`);
        }
        
        // 2. Hardcoded specific string replacements (targeting the Windows-1256 gibberish exactly)
        for (const [gibberish, correct] of Object.entries(hardcodedTranslations)) {
            content = content.split(gibberish).join(correct);
        }
        
        if (initial !== content) {
            fs.writeFileSync(f, content, "utf8");
            console.log("Restored:", f);
        }
    });
};

processHtmlFiles();
console.log("Cleanup pass for HTML tags complete.");
