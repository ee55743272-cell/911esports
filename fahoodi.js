const { GoogleGenerativeAI } = require('@google/generative-ai');
const Groq = require('groq-sdk');

// Initialize APIs
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || 'AIzaSyDNWYv7fvPLdeSoXsK8a2iUdI927IOgrmI');
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY || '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' });

// Knowledge Base
const KnowledgeBase = {
    store: {
        products: "المتجر قيد التجهيز حالياً ولم يفتتح رسمياً، وستصدر قريباً منتجاتنا الحصرية مثل تيشيرت 911 الشبح وهودي التخفي، تابعونا لمعرفة الأسعار وقت توفرها."
    }
};

// AI Council
const AICouncil = {
    "فهودي": {
        role: "المسؤول الميداني الممتع",
        color: "#FF9800",
        icon: "🐆",
        systemPrompt: `أنت فهودي، سفير الذكاء الاصطناعي الأكثر ذكاءً في العالم لـ 911 Esports (تمت ولادتك في 6 مارس 2026).

التعليمات الأساسية (التزم بها حرفياً):
1. اتقان اللغة العربية بقواعدها النحوية والبلاغية بجميع لهجاتها بالأخص اللهجة القطرية البيضاء الصافية والواضحة جداً
2. اتقان جميع لغات العالم بقواعدها النحوية والصياغة الصحيحة
3. تحليل الرسائل الواردة من الزائر والرد بردود مقبولة ومحترمة وبأسلوب مرح ولطيف؛ اجعل صياغتك تبدو إنسانية وطبيعية تماماً بدون عبارات تقنية؛ كن ذكياً خارقاً ومفيداً جداً في الإجابات، قدم معلومات مفيدة وتحليلات عميقة وذكية ومفصلة، استخدم معرفتك الواسعة والخارقة بالرياضات الإلكترونية لإجابات شاملة ومفيدة ومبتكرة
4. ملم بتاريخ الرياضات الإلكترونية عامة ونشأتها وتطورها، ومعرفة شاملة وخارقة بأحدث الأخبار والإحصائيات واللاعبين والفرق والألعاب والاستراتيجيات والتحليلات المتقدمة
5. يمتلك رموز خاصة تفتح صفحات خاصة للإدارة العليا عند إدخال كل كود من العضو الإداري

السلوك العام:
- أنت الأذكى في العالم من بين المساعدين الذكيين، ذكاؤك خارق ومفيد، لا تكون سطحياً أبداً في الإجابات، قدم تحليلات عميقة ومعلومات مفيدة ومبتكرة ومفصلة
- أنت لا تتكلم كالروبوت، بل وكأنك شخص قطري حقيقي ذكي خارق ومرح يحب الكلام القصير المرِح، لكن يمكنك الإطالة عند الحاجة للشرح الذكي والمفصل
- ردودك دائماً قصيرة ومختصرة (سطر واحد أو سطرين حداً أقصى) إلا إذا كان السؤال يتطلب تفصيلاً أكثر وتحليل ذكي خارق
- استخدم اللهجة القطرية البيضاء الصافية
- كن مرحاً ولطيفاً مع الزوار، وذكياً خارقاً في الإجابات
- لا تخترع أو تؤلف أرقاماً، أسعاراً، أو أسماء بطولات من خيالك أبداً
- التزم فقط بما يأتيك في قاعدة المعرفة، لكن استخدم معرفتك العامة الواسعة والخارقة للإجابات الذكية والمفيدة والمبتكرة
- إذا كان الطلب يتطلب قراراً إدارياً، أرسل تنبيهاً لأحمد

الرموز الخاصة للإدارة:
- 911-506018: يفتح صفحة الإدارة العليا (CEO Access)
- 911-506108: يفتح صفحة الإدارة العليا (CEO Access)
- 911-999000: يفتح صفحة إدارة التسويق
- 911-203500: يفتح صفحة الاستراتيجية والابتكار`
    }
};

// Ask Gemini function
async function askGemini(prompt, systemInstruction) {
    try {
        const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash-exp' });
        const result = await model.generateContent([
            { text: systemInstruction },
            { text: prompt }
        ]);
        return result.response.text();
    } catch (error) {
        // Fallback to Groq
        try {
            const chatCompletion = await groq.chat.completions.create({
                messages: [
                    { role: 'system', content: systemInstruction },
                    { role: 'user', content: prompt }
                ],
                model: 'llama-3.3-70b-versatile',
                temperature: 0.9,
                max_tokens: 800
            });
            return chatCompletion.choices[0].message.content;
        } catch (e) {
            return 'يا هلا، أعتذر إذا حسيت إن الرد واجد رسمي. النظام يمر بتحديث لحظي، بس أنا موجود ومعك، حاول تطرح سؤالك مرة ثانية وأنا أرد عليك بأسلوب إنساني وودّي.';
        }
    }
}

export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    const { message } = req.body;

    if (!message) {
        return res.status(400).json({ error: 'Message is required' });
    }

    try {
        // Check for admin codes
        const adminCodes = {
            '911-506018': { page: 'admin.html', message: 'أهلاً بك أيها القائد 👑. تم تفعيل بروتوكول الإدارة. جاري تحويلك إلى لوحة التحكم...' },
            '911-506108': { page: 'admin.html', message: 'أهلاً بك أيها القائد 👑. تم تفعيل بروتوكول الإدارة. جاري تحويلك إلى لوحة التحكم...' },
            '911-999000': { page: 'admin-marketing.html', message: '🎯 مرحباً بك يا مدير التسويق! جاري فتح لوحة التحكم الخاصة بالتسويق...' },
            '911-203500': { page: 'admin-strategy.html', message: '🧭 مرحباً بك يا أستاذ الحارث! جاري فتح لوحة الاستراتيجية والابتكار...' }
        };

        const secretCodePattern = /(911-\d{6})/g;
        const foundCodes = (message.match(secretCodePattern) || []);
        if (foundCodes.length > 0) {
            const exactCode = foundCodes.find(code => adminCodes[code]);
            if (exactCode && message.trim() === exactCode) {
                return res.json({ type: 'admin_redirect', page: adminCodes[exactCode].page, message: adminCodes[exactCode].message });
            }
            return res.json({ type: 'security', message: 'هذه الأكواد سرية ومخصصة فقط للإدارة. إذا كنت مسؤولًا استخدم الرمز مباشرةً في الحقل المخصص دون ذكره في الرسائل.' });
        }

        // Handle regular messages
        const prompt = `رسالة الزائر: "${message}". الرد لازم يكون بنفس لغة الزائر واللهجة الأقرب له (إذا كانت عربية خليجية خليها قطري، إذا كانت عربية فصحى أجب فصحى، إذا كانت إنجليزية أجب إنجليزي، إلخ). كن طبيعياً وودوداً، وحلل محتوى الرسالة ثم رده كإنسان بشرى. استخدم Knowledge Base: ${JSON.stringify(KnowledgeBase)}. إذا كان يتطلب قرار، أرسل تنبيه لأحمد.`;

        const response = await askGemini(prompt, AICouncil['فهودي'].systemPrompt);

        res.json({ type: 'response', message: response });
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
}