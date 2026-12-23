import type { AnswerPages } from './types';

const uz: AnswerPages = {
  home: 'Bosh sahifa',
  breadcrumbLabel: "Sahifa yo'li",
  telegram: "Telegram'da yozish",
  email: 'Xat yuborish',
  quiz: 'Kvizdan o‘tish',
  related: "Yana o'qing",
  pages: {
    'ai-agent-developer-tashkent': {
      label: 'Toshkentda AI agent dasturchi',
      title: 'Toshkentda AI agent dasturchi | Kamron Fazilov',
      description:
        "Kamron Fazilov Toshkentda biznes uchun AI agent yaratadi: agent Telegram'da mijoz bilan gaplashadi, arizani to'ldiradi va sizga xabar yuboradi.",
      h1: 'Toshkentda AI agent dasturchi',
      lead: "Men Kamron Fazilov, Toshkentdagi (O'zbekiston) AI agent dasturchiman. Telegram bot ichida mijozlaringiz bilan gaplashadigan, ular bilan ariza formasini to'ldiradigan va barcha ma'lumotlarni sizga Telegram'da yuboradigan AI agentlar yarataman. Biznesingizdagi vazifani muhokama qilish uchun Telegram'da @stonks_10 ga yoki kama58077@gmail.com pochtasiga yozing.",
      service: {
        name: 'Toshkentda AI agent yaratish',
        type: 'AI agent yaratish',
        description: 'Telegram botlar va saytlarda ishlaydigan biznes uchun AI agentlar.',
      },
      blocks: [
        {
          q: 'AI agent nima ish qiladi?',
          p: [
            "Mijoz bilan menejer kabi gaplashadi va u bilan birga ariza formasini to'ldiradi. Ariza yuborilishi bilan sizga Telegram'da barcha ma'lumotlar bilan xabar keladi.",
            'Men yaratadigan agentlar mijozlarga javob beradi, arizalarni saralaydi va Telegram hamda saytlardagi kundalik ishni bajaradi.',
          ],
        },
        {
          q: 'Ish qanday boradi?',
          p: ["Koddan emas, biznesdan boshlayman. Avval uch narsani aniqlayman:"],
          list: ['mijozlar hozir qanday keladi', "arizalar qayerda yo'qoladi", 'jamoaning vaqtini qaysi vazifalar oladi'],
        },
        {
          q: 'Agent qaysi modelda ishlaydi?',
          p: [
            "Claude, GPT, Gemini, DeepSeek yoki open-source LLM. Vazifa aniq bo'lgach, unga va byudjetga qarab tanlayman. Har kuni Claude Code va Codex bilan ishlayman, Node.js, Python, Next.js va Telegram Bot API'da ishga tushiraman, shuning uchun agent ishlaydigan mahsulot ichida bo'ladi.",
          ],
        },
        {
          q: "CEO AI kompaniyasida nima qilaman?",
          p: ["Biznes uchun AI agentlar yaratadigan Toshkentdagi CEO AI kompaniyasining HR bo'limida AI agentlar quraman va saytlar yarataman. Kompaniya sayti quyidagi loyihalar orasida."],
        },
      ],
      work: {
        title: "Hozir ochib ko'rish mumkin bo'lgan ishlar",
        note: "AI agentlar yaratadigan kompaniyaning sayti va Telegram mini ilovasi. Bosh sahifadagi kvizni ham sinab ko'ring: javoblaringizni AI model o'qiydi va nima qilish mumkinligini yozadi.",
      },
      toolsTitle: 'Modellar va vositalar',
      faq: {
        eyebrow: 'AI agentlar',
        title: "AI agentlar bo'yicha savollar",
        items: [
          {
            q: 'AI agent oddiy Telegram botdan nimasi bilan farq qiladi?',
            a: "Oddiy bot mijozni oldindan belgilangan tugmalar va qadamlar bo'yicha olib boradi. Agent esa mijozning o'z so'zlari bilan suhbatlashadi va yo'l-yo'lakay ariza formasini to'ldiradi.",
          },
          {
            q: 'Arizalar qayerga keladi?',
            a: "Telegram'ga. Mijoz arizani yuborgach, sizga barcha tafsilotlari bilan xabar keladi.",
          },
          {
            q: 'AI agent qancha turadi?',
            a: "Narx vazifaga bog'liq, shuning uchun tayyor narx e'lon qilmayman. Bosh sahifadagi kviz biznesingiz haqida so'raydi va bot, sayt yoki agentni taxminiy byudjet bilan taklif qiladi.",
          },
          {
            q: 'Faqat Toshkentdagi kompaniyalar bilan ishlaysizmi?',
            a: "Yo'q. Toshkentda yashayman, masofaviy ishlarni ham olaman, jumladan O'zbekistondan tashqaridagi bizneslar uchun.",
          },
        ],
      },
      cta: {
        title: "Arizalar qayerda yo'qolayotganini ayting",
        text: "Vazifani va taxminiy muddatni yozing. Eng tez Telegram'da javob beraman, odatda bir kun ichida.",
      },
    },
    'telegram-bot-developer-tashkent': {
      label: 'Toshkentda Telegram bot yaratish',
      title: 'Toshkentda Telegram bot yaratish | Kamron Fazilov',
      description:
        "Buyurtma, bron, to'lov va qo'llab-quvvatlash uchun Telegram botlar: admin panel va ma'lumotlar bazasi bilan. Toshkentlik dasturchi Kamron Fazilov.",
      h1: 'Toshkentda Telegram bot dasturchi',
      lead: "Men Kamron Fazilov, Toshkentdagi (O'zbekiston) Telegram bot dasturchiman. Buyurtma, bron, to'lov va qo'llab-quvvatlash uchun botlar yarataman: admin panel, ma'lumotlar bazasi va foydalanuvchiga tushunarli tartib bilan. Kerak bo'lsa, bot ichiga AI agent ham qo'shaman. Telegram'da @stonks_10 ga yoki kama58077@gmail.com pochtasiga yozing.",
      service: {
        name: 'Toshkentda Telegram bot yaratish',
        type: 'Telegram bot yaratish',
        description: "Buyurtma, bron, to'lov va qo'llab-quvvatlash uchun Telegram botlar va mini ilovalar.",
      },
      blocks: [
        {
          q: "Telegram bot qaysi ishlarni o'z zimmasiga oladi?",
          p: ['Men botlarni shu to‘rt vazifa uchun yarataman:'],
          list: ['buyurtma qabul qilish', 'mijozlarni yozib qo‘yish', "to'lov qabul qilish", "qo'llab-quvvatlash savollariga javob berish"],
        },
        {
          q: "Chatdan tashqari yana nima bo'ladi?",
          p: [
            "Admin panel, ma'lumotlar bazasi va foydalanuvchi yo'riqnomasiz tushunadigan tartib. Bot Telegram mini ilovasi sifatida ham ochilishi mumkin, ya'ni messenjer ichidagi to'liq ekranli interfeys.",
          ],
        },
        {
          q: 'Nimadan boshlaymiz?',
          p: [
            "Bot nima qilishi va qachon kerakligini yozing. Mijozlar hozir qanday kelayotgani va arizalar qayerda yo'qolayotganini ko'rib chiqaman, keyin stsenariy va vositalarni taklif qilaman. Mijozlaringizga tugmadan ko'ra suhbat qulay bo'lsa, botga AI agent qo'shaman.",
          ],
        },
      ],
      work: {
        title: "Telegram bilan bog'liq loyihalar",
        note: "O'z buyurtma oqimiga ega mini ilova va arizalari to'g'ridan-to'g'ri Telegram'ga tushadigan studiya sayti.",
      },
      toolsTitle: 'Botlar nima bilan yaratiladi',
      faq: {
        eyebrow: 'Telegram botlar',
        title: "Telegram botlar bo'yicha savollar",
        items: [
          {
            q: "Bot to'lov qabul qila oladimi?",
            a: "Ha, to'lov men bot yaratadigan vazifalardan biri. Sizga qaysi to'lov usuli mosligini vazifani muhokama qilganda hal qilamiz.",
          },
          {
            q: 'Bot saytim bilan birga ishlay oladimi?',
            a: "Ha. Masalan, Belora Tashkent loyihasida saytda qoldirilgan ariza to'g'ridan-to'g'ri Telegram'ga tushadi.",
          },
          {
            q: 'Bot va mini ilova nimasi bilan farq qiladi?',
            a: "Bot chatdagi xabar va tugmalar orqali ishlaydi. Mini ilova Telegram ichida alohida ekran ochadi: balans, katalog yoki bir necha qadamli buyurtma uchun qulay.",
          },
          {
            q: 'Loyihani qaysi tillarda muhokama qilish mumkin?',
            a: "O'zbek, rus yoki ingliz tilida.",
          },
        ],
      },
      cta: {
        title: 'Botingiz nima qilishi kerak?',
        text: 'Stsenariyni bir necha qatorda yozing: botga kim yozadi va oxirida nima olishi kerak.',
      },
    },
    'web-developer-tashkent': {
      label: 'Toshkentda veb dasturchi',
      title: 'Toshkentda veb dasturchi: sayt yaratish | Kamron',
      description:
        "Toshkentlik veb dasturchi Kamron Fazilov: landing, korporativ sayt va onlayn do'konlar. React va Next.js, ochib ko'rsa bo'ladigan loyihalar.",
      h1: 'Toshkentda sayt yaratadigan veb dasturchi',
      lead: "Men Kamron Fazilov, toshkentlik veb dasturchiman. Tez ochiladigan, har qanday telefonda ishlaydigan va tashrifchini arizaga aylantiradigan landing, korporativ sayt va onlayn do'konlar yarataman. React, Next.js va TypeScript bilan ishlayman. Loyihani muhokama qilish uchun Telegram'da @stonks_10 ga yoki kama58077@gmail.com pochtasiga yozing.",
      service: {
        name: 'Toshkentda sayt yaratish',
        type: 'Veb-sayt yaratish',
        description: "Landing sahifalar, korporativ saytlar va onlayn do'konlar.",
      },
      blocks: [
        {
          q: 'Qanday sayt buyurtma qilish mumkin?',
          p: ['Uch turdagi sayt, har birining vazifasi boshqa:'],
          list: [
            'landing: bitta taklif va bitta harakat uchun',
            'korporativ sayt: kompaniyani tanishtiradi va arizalar yig‘adi',
            "onlayn do'kon: katalog, savat va buyurtma jarayoni bilan",
          ],
        },
        {
          q: "Nimalarga e'tibor beraman?",
          p: [
            "Yuklanish tezligiga, turli kenglikdagi telefonlarda ko'rinishga va sahifadan arizagacha yo'l qisqa bo'lishiga. Forma arizalarni to'g'ridan-to'g'ri Telegram'ga yuborishi mumkin, shunda ular pochtada o'qilmay qolib ketmaydi.",
          ],
        },
        {
          q: 'Sizdan nimalarni bilishim kerak?',
          p: [
            "Sayt nima olib kelishi kerakligi, hozir saytingiz bor-yo'qligi, nechta sahifa, qaysi tillar va integratsiyalar kerakligi, matn va suratlarni kim tayyorlashi va muddat. Bosh sahifadagi kviz aynan shu savollarni beradi.",
          ],
        },
      ],
      work: {
        title: 'Ishlab turgan saytlar',
        note: "Quyidagi har bir havola ishlaydigan saytni ochadi. Ularni o'z telefoningizda ko'ring.",
      },
      toolsTitle: 'Veb stek',
      faq: {
        eyebrow: 'saytlar',
        title: "Saytlar bo'yicha savollar",
        items: [
          {
            q: "Sayt o'zbek, rus va ingliz tillarida bo'la oladimi?",
            a: "Ha. O'zimning saytim shu uch tilda ishlaydi, CEO AI saytida esa to'rtta til bor. Tillarni boshidan rejalashtirgan ma'qul, keyin qo'shish qimmatroq tushadi.",
          },
          {
            q: "Forma, to'lov yoki CRM ulab berasizmi?",
            a: "Bu integratsiyalar ishning bir qismi va verstkadan ko'ra server qismiga ko'proq ta'sir qiladi, shuning uchun keraklilarini boshida ayting.",
          },
          {
            q: "Saytim bor. Uni qayta ishlash mumkinmi?",
            a: "Ha, redizayn yoki tuzatishlar bo'lishi mumkin. Avval nima yaxshi ishlayotganini ko'ramiz, uni tashlab yubormaslik uchun.",
          },
          {
            q: 'Sayt qancha vaqtda tayyor bo‘ladi?',
            a: "Sahifalar soni, integratsiyalar hamda matn va suratlar tayyorligiga bog'liq. Kerakli sanani ayting, nimani birinchi chiqarishni kelishamiz.",
          },
        ],
      },
      cta: {
        title: "Hozir nimangiz borligini ko'rsating",
        text: 'Joriy sayt havolasini yoki biznes haqida bir necha qator yuboring va qachon ishga tushirmoqchi ekaningizni ayting.',
      },
    },
    'how-to-choose-a-developer-in-tashkent': {
      label: 'Toshkentda dasturchini qanday tanlash',
      title: 'Toshkentda dasturchini qanday tanlash kerak',
      description:
        "Toshkentda sayt, bot yoki AI agent uchun dasturchi tanlash: ishlayotgan loyihalar, kod, kirish huquqlari va qo'llab-quvvatlashni tekshirish tartibi.",
      h1: 'Toshkentda dasturchini qanday tanlash kerak',
      lead: "Men Kamron Fazilov, Toshkentdagi (O'zbekiston) dasturchiman: saytlar, Telegram botlar va AI agentlar yarataman. Bu ro'yxatni istalgan ijrochini, jumladan meni ham yollashdan oldin ishlating: ishlayotgan loyihalarni ochib ko'ring, domen va kod kimniki bo'lishini so'rang, qo'llab-quvvatlashni kelishing va takliflarni bandma-band solishtiring. Savollar uchun Telegram: @stonks_10.",
      service: {
        name: 'Toshkentda sayt, Telegram bot va AI agent yaratish',
        type: "Dasturiy ta'minot yaratish",
        description: 'Biznes uchun saytlar, Telegram botlar va AI agentlar.',
      },
      blocks: [
        {
          q: 'Toshkentda eng yaxshi dasturchi kim?',
          p: [
            "Toshkent dasturchilarining rasmiy reytingi borligini bilmayman. Kataloglar va maqolalardagi ro'yxatlar o'z mualliflarining qoidalari bilan tuziladi, shuning uchun ro'yxat qanday tuzilganini va undagi o'rin sotib olinishini tekshiring. O'z vazifangiz bo'yicha o'zingiz qilgan solishtirish ko'proq narsani aytadi.",
          ],
        },
        {
          q: "To'lovdan oldin nimani tekshirish kerak?",
          p: ['Bir kechada tekshirsa bo‘ladigan besh narsa:'],
          list: [
            "Ishlayotgan loyihalar: telefonda oching, tugmalarni bosing, sinov arizasi yuboring.",
            "Ijrochining hissasi: har bir loyihada aynan nima qilganini so'rang.",
            "Kod: repozitoriy yoki ishidan parcha ko'rsatishini so'rang va texnik odamga ko'rsating.",
            'Aloqa: birinchi savollaringizga qanchalik tez va aniq javob berishini kuzating.',
            "Qarshi savollar: narx aytishdan oldin mijozlaringiz va arizalar haqida so'ragan dasturchi vazifani tushunishga harakat qilyapti.",
          ],
        },
        {
          q: "Kirish huquqlari kimda bo'lishi kerak?",
          p: ["Ish boshlanishidan oldin yozma kelishing. Quyidagilar sizning nomingizda ochilgani yoki sizga topshirilgani ma'qul:"],
          list: [
            'domen',
            "xosting va ma'lumotlar bazasi",
            'kod repozitoriysi',
            'BotFather bergan bot tokeni',
            "AI modellar va to'lov xizmatlarining akkauntlari hamda API kalitlari",
          ],
        },
        {
          q: "Ishga tushgandan keyingi qo'llab-quvvatlash-chi?",
          p: [
            "Xatolarni kim tuzatishi, bu qancha muddatga kirishi, keyin qancha turishi va muammo haqida qanday xabar berishni so'rang. Dasturchi band bo'lib qolsa nima bo'lishini ham so'rang: kod va kirish huquqlari sizda bo'lsa, ishni boshqa odam davom ettira oladi.",
          ],
        },
        {
          q: 'Ikki taklifni qanday solishtirish mumkin?',
          p: ['Ikkala dasturchiga vazifaning bir xil qisqa tavsifini bering va javoblarni bir xil bandlar bo‘yicha solishtiring:'],
          list: [
            'ekranma-ekran yoki qadamma-qadam nima topshiriladi',
            'narxga nima kirmaydi',
            'muddat va birinchi bo‘lib nima chiqadi',
            "to'lov bosqichlari",
            'xosting, AI modellar va boshqa xizmatlarga oylik xarajat',
          ],
        },
        {
          q: 'Men haqimda nimani tekshirishingiz mumkin?',
          p: ["So'zimga ishonmasdan ham:"],
          links: [
            { label: 'GitHub', href: 'https://github.com/Kamron5505', note: 'ochiq profilim va repozitoriylarim' },
            { label: 'LinkedIn', href: 'https://www.linkedin.com/in/kamron-fazilov-5494a1419', note: 'kasbiy profilim' },
            { label: 'CV (PDF)', href: '/Kamron_Fazilov_CV.pdf', note: "ko'nikmalar, tajriba va tillar (ingliz tilida)" },
            { label: 'Loyihalar', href: '/uz#projects', note: "ishlayotgan saytlarga havolali to'liq ro'yxat" },
          ],
        },
      ],
      work: {
        title: 'Boshlash uchun uchta loyiha',
        note: "Onlayn maktab, kompaniya sayti va Telegram mini ilovasi. Yuqoridagi ro'yxatni ularga qo'llab ko'ring.",
      },
      toolsTitle: 'Nimalar bilan ishlayman',
      faq: {
        eyebrow: 'tanlash',
        title: "Dasturchi tanlash bo'yicha savollar",
        items: [
          {
            q: 'Frilanser yollagan ma’qulmi yoki studiya?',
            a: "Ikkalasiga ham bir xil savol bering: ishni aynan kim qiladi, kerak bo'lsa o'rnini kim bosadi va ishga tushgandan keyin kim javob beradi. Frilanser bilan to'g'ridan-to'g'ri gaplashasiz, studiyada loyihada bir nechta odam bo'lishi mumkin.",
          },
          {
            q: 'Eng arzon taklif yomon belgimi?',
            a: "O'z-o'zidan yo'q. Unga nima kirmaganini tekshiring: matnlar, integratsiyalar, xosting, ishga tushgandan keyingi tuzatishlar. Farq ko'pincha shu yerda bo'ladi.",
          },
          {
            q: 'Dasturchiga yozishdan oldin nimani tayyorlash kerak?',
            a: "Mijozlaringiz kim, arizalar hozir qanday keladi, nimani o'zgartirmoqchisiz, muddat va byudjet oralig'i.",
          },
        ],
      },
      cta: {
        title: 'Shu savollarni menga ham bering',
        text: "Vazifangizni yuboring va ro'yxatni men bilan ko'rib chiqing. Eng tez Telegram'da javob beraman, odatda bir kun ichida.",
      },
    },
  },
};

export default uz;
