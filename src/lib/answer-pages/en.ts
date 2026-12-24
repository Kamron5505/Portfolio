import type { AnswerPages } from './types';
import { PRICES } from '../prices';

const en: AnswerPages = {
  home: 'Home',
  breadcrumbLabel: 'Breadcrumb',
  telegram: 'Write on Telegram',
  email: 'Send an email',
  quiz: 'Answer the quiz',
  related: 'Read next',
  pages: {
    'ai-agent-developer-tashkent': {
      label: 'AI agent developer in Tashkent',
      title: 'AI Agent Developer in Tashkent | Kamron Fazilov',
      description:
        'Kamron Fazilov builds AI agents for businesses in Tashkent: the agent talks to clients in Telegram, fills in the request with them and notifies you.',
      h1: 'AI agent developer in Tashkent',
      lead: 'I am Kamron Fazilov, an AI agent developer in Tashkent, Uzbekistan. I build agents that talk to your clients inside a Telegram bot, fill in the request form with them and send you the details. To discuss a task, write to me on Telegram at @stonks_10 or to kama58077@gmail.com.',
      service: {
        name: 'AI agent development in Tashkent',
        type: 'AI agent development',
        description: 'AI agents for business inside Telegram bots and on websites.',
      },
      blocks: [
        {
          q: 'What does the AI agent do?',
          p: [
            'It talks to a client the way a manager would and fills in the request form together with them. As soon as the request is submitted, you get a Telegram notification with all the details.',
            'Agents I build answer clients, qualify leads and take on routine work in Telegram and on websites.',
          ],
        },
        {
          q: 'How does the work go?',
          p: ['I start with the business and only then get to the code. First I find out three things:'],
          list: ['how clients reach you today', 'where requests get lost', 'which tasks eat your team’s time'],
        },
        {
          q: 'Which model will the agent run on?',
          p: [
            'Claude, GPT, Gemini, DeepSeek or an open-source LLM. I pick it for the task and the budget once the task is clear. I work with Claude Code and Codex every day and ship with Node.js, Python, Next.js and the Telegram Bot API, so the agent ends up inside a working product.',
          ],
        },
        {
          q: "What do I do at CEO AI?",
          p: ["I build AI agents in the HR department of CEO AI, a Tashkent company that makes AI agents for business, and I make websites there. The company site is in the project list below."],
        },
      ],
      work: {
        title: 'What you can open today',
        note: 'The site of a company that builds AI agents and a Telegram mini app. You can also try the quiz on my home page: an AI model reads your answers and replies with what it would build.',
      },
      toolsTitle: 'Models and tools',
      faq: {
        eyebrow: 'AI agents',
        title: 'Questions about AI agents',
        items: [
          {
            q: 'How is an AI agent different from a regular Telegram bot?',
            a: 'A regular bot leads the client through buttons and steps set in advance. An agent holds a conversation in the client’s own words and fills in the request form along the way.',
          },
          {
            q: 'Where will my requests arrive?',
            a: 'In Telegram. Once the client submits a request, you receive a notification with all its details.',
          },
          {
            q: 'How much does an AI agent cost?',
            a: `From ${PRICES.agent}. The exact sum depends on the task and on the data the agent connects to. For several departments of a large company, CEO AI (ceo-ai.uz), where I work, is a better fit.`,
          },
          {
            q: 'Do you only work with companies in Tashkent?',
            a: 'No. I am based in Tashkent and also take remote work, including for businesses outside Uzbekistan.',
          },
        ],
      },
      cta: {
        title: 'Tell me where requests get lost',
        text: 'Describe the task and roughly when you need it. I answer fastest on Telegram, usually within a day.',
      },
    },
    'telegram-bot-developer-tashkent': {
      label: 'Telegram bot developer in Tashkent',
      title: 'Telegram Bot Developer in Tashkent | Kamron Fazilov',
      description:
        'Telegram bots for orders, bookings, payments and support, with an admin panel and a database. Built by Kamron Fazilov, a developer in Tashkent.',
      h1: 'Telegram bot developer in Tashkent',
      lead: 'I am Kamron Fazilov, a Telegram bot developer in Tashkent, Uzbekistan. I build bots for orders, bookings, payments and support, with an admin panel, a database and a clear path for the user. If needed, an AI agent goes inside the bot. Contact me on Telegram, @stonks_10, or by email.',
      service: {
        name: 'Telegram bot development in Tashkent',
        type: 'Telegram bot development',
        description: 'Telegram bots and mini apps for orders, bookings, payments and support.',
      },
      blocks: [
        {
          q: 'What can a Telegram bot take over?',
          p: ['The four jobs I build bots for:'],
          list: ['taking orders', 'booking clients in', 'accepting payments', 'handling support questions'],
        },
        {
          q: 'What do you get besides the chat itself?',
          p: [
            'An admin panel, a database and a flow the user can follow without instructions. A bot can also open as a Telegram mini app, a full screen interface inside the messenger.',
          ],
        },
        {
          q: 'How do we start?',
          p: [
            'Write what the bot should do and by when. I look at how clients reach you now and where requests get lost, and then suggest the scenario and the tools. If a conversation works better than buttons for your clients, I add an AI agent to the bot.',
          ],
        },
      ],
      work: {
        title: 'Projects connected to Telegram',
        note: 'A mini app with its own order flow, and a studio website whose booking requests go straight to Telegram.',
      },
      toolsTitle: 'What bots are built with',
      faq: {
        eyebrow: 'Telegram bots',
        title: 'Questions about Telegram bots',
        items: [
          { q: "How much does a Telegram bot cost?", a: `A simple bot from ${PRICES.bot}, with payments, a database and an admin panel from ${PRICES.botFull}. I name the exact sum before work starts.` },
          {
            q: 'Can a bot take payments?',
            a: 'Yes, payments are among the tasks I build bots for. Which payment method fits your case is something we settle when discussing the task.',
          },
          {
            q: 'Can the bot work together with my website?',
            a: 'Yes. In the Belora Tashkent project, for example, a booking request left on the site lands straight in Telegram.',
          },
          {
            q: 'What is the difference between a bot and a mini app?',
            a: 'A bot works through messages and buttons in the chat. A mini app opens a screen inside Telegram, which suits a balance, a catalogue or an order with several steps.',
          },
          {
            q: 'Which languages can we discuss the project in?',
            a: 'Russian, Uzbek or English.',
          },
        ],
      },
      cta: {
        title: 'What should your bot do?',
        text: 'Send me the scenario in a few lines: who writes to the bot and what they should end up with.',
      },
    },
    'web-developer-tashkent': {
      label: 'Web developer in Tashkent',
      title: 'Web Developer in Tashkent | Kamron Fazilov',
      description:
        'Landing pages, corporate websites and online stores by Kamron Fazilov, a web developer in Tashkent. React and Next.js, with live projects you can open.',
      h1: 'Web developer in Tashkent',
      lead: 'I am Kamron Fazilov, a web developer from Tashkent, Uzbekistan. I make landing pages, corporate websites and online stores that load fast, work on any phone and turn visitors into requests. I work with React, Next.js and TypeScript. Write to me on Telegram, @stonks_10, or to kama58077@gmail.com.',
      service: {
        name: 'Website development in Tashkent',
        type: 'Web development',
        description: 'Landing pages, corporate websites and online stores.',
      },
      blocks: [
        {
          q: 'What kind of website can you order?',
          p: ['Three kinds, each with a different job:'],
          list: [
            'a landing page for one offer and one action',
            'a corporate site that presents the company and collects enquiries',
            'an online store with a catalogue, cart and order flow',
          ],
        },
        {
          q: 'What do I pay attention to?',
          p: [
            'Loading speed, layout on phones of different widths and a short way from the page to a request. A form can send requests straight to Telegram, so they do not sit unread in a mailbox.',
          ],
        },
        {
          q: 'What do I need to know from you?',
          p: [
            'What the site should bring in, whether you already have one, how many pages you expect, which languages and integrations you need, who prepares texts and photos, and the deadline. The quiz on my home page asks exactly these questions.',
          ],
        },
      ],
      work: {
        title: 'Live websites',
        note: 'Every link below opens a working site. Look at them on your own phone.',
      },
      toolsTitle: 'Web stack',
      faq: {
        eyebrow: 'websites',
        title: 'Questions about websites',
        items: [
          { q: "How much does a website cost?", a: `A landing page from ${PRICES.landing}, a larger site or online store from ${PRICES.site}. I name the exact sum before work starts.` },
          {
            q: 'Can the site be in Uzbek, Russian and English?',
            a: 'Yes. My own site runs in these three languages, and the CEO AI site has four. It is better to plan languages from the start, because adding them later costs more.',
          },
          {
            q: 'Can you connect a form, payments or a CRM?',
            a: 'These integrations are part of the job and affect the server side more than the layout, so name the ones you need at the start.',
          },
          {
            q: 'I already have a site. Can it be reworked?',
            a: 'Yes, it can be a redesign or fixes. First we look at what already works, so that it is not thrown away.',
          },
          {
            q: 'How long does a website take?',
            a: 'It depends on the number of pages, the integrations and how ready the texts and photos are. Tell me the date you need and we will decide what ships first.',
          },
        ],
      },
      cta: {
        title: 'Show me what you have',
        text: 'Send a link to your current site or a few lines about the business, and say when you want to launch.',
      },
    },
    'telegram-bot-price-tashkent': {
      label: "Telegram bot price in Tashkent",
      title: `Telegram bot price in Tashkent: from ${PRICES.bot}`,
      description: `Telegram bot prices in Tashkent: a simple bot from ${PRICES.bot}, with payments and an admin panel from ${PRICES.botFull}, an AI agent from ${PRICES.agent}. What is included.`,
      h1: "How much does a Telegram bot cost in Tashkent?",
      lead: `A simple Telegram bot costs from ${PRICES.bot}, a bot with payments, a database and an admin panel from ${PRICES.botFull}, and an AI agent from ${PRICES.agent}. These are my starting prices. I am Kamron Fazilov, a developer in Tashkent. I name the exact sum after a short talk about the task. Write to @stonks_10 on Telegram.`,
      service: { name: "Telegram bot development in Tashkent", type: "Telegram bot development", description: `A simple bot from ${PRICES.bot}, a bot with payments and an admin panel from ${PRICES.botFull}, an AI agent from ${PRICES.agent}.` },
      blocks: [
        { q: "What does each price include?", p: ["Three options, from simple to complex:"], list: [`Simple bot, from ${PRICES.bot}: a menu, answers to common questions, requests sent to your Telegram.`, `Bot with payments and an admin panel, from ${PRICES.botFull}: catalogue, orders, payments, database.`, `AI agent, from ${PRICES.agent}: talks to clients in their own words, connected to your data, tested before launch.`] },
        { q: "What raises the price?", p: ["These things add work most often:"], list: ["exchanging data with a CRM or 1C", "online payments", "several languages", "a mini app with its own screen inside Telegram", "an urgent launch"] },
        { q: "How much does a CRM or 1C connection cost?", p: ["It depends on the program: whether it has an API and what has to be passed. Sending requests to a CRM is easier than syncing stock and prices both ways. Tell me which program you use and I will name the sum before work starts."] },
        { q: "What is paid separately?", p: ["These costs go to services, not to me:"], list: ["the server the bot runs on", "the AI model subscription or API, if the bot uses AI", "the payment provider's fee"] },
        { q: "What if you have a large company?", p: ["If you need AI agents for several departments at once, such as sales, finance, HR and warehouse, contact CEO AI. I work at this company. Its agents connect on top of 1C, Billz, CRM and Excel. The price depends on the departments you choose, and the audit is free."], links: [{ label: "CEO AI", href: "https://www.ceo-ai.uz/en/", note: "AI agents for company departments" }] },
      ],
      work: { title: "Projects related to Telegram", note: "You can open them and see how they work." },
      toolsTitle: "What the bots are built with",
      faq: {
        eyebrow: "prices",
        title: "Questions about bot prices",
        items: [
          { q: "Why does the price say “from”?", a: "Two bots rarely have the same set of features. “From” is the sum for the simplest version, and I name the exact one before work starts." },
          { q: "Can I start with a simple bot and extend it later?", a: "Yes. Say at the start what you may need later, so the database does not have to be rebuilt." },
          { q: "Can I pay in Uzbek soums?", a: "Yes. Prices are in US dollars, and you can pay in soums at the exchange rate." },
          { q: "Why are there cheaper bots on OLX?", a: "Simple bots are offered there for less. Compare more than the price: ask who will own the bot and the code, and who will fix it after launch." },
        ],
      },
      cta: { title: "Find out the price of your bot", text: "Write two lines about what the bot should do and which program you use: a CRM, 1C or Excel." },
    },
    'website-price-tashkent': {
      label: "Website price in Tashkent",
      title: `Website price in Tashkent: from ${PRICES.landing}`,
      description: `Website prices in Tashkent: a landing page from ${PRICES.landing}, a larger site or online store from ${PRICES.site}. What the price includes and what is paid separately.`,
      h1: "How much does a website cost in Tashkent?",
      lead: `A landing page costs from ${PRICES.landing}, and a company site with several pages or an online store from ${PRICES.site}. These are my starting prices. I am Kamron Fazilov, a web developer in Tashkent. I name the exact sum after a short talk about pages, languages and the deadline. Write to @stonks_10 on Telegram.`,
      service: { name: "Website development in Tashkent", type: "Web development", description: `A landing page from ${PRICES.landing}, a company site or online store from ${PRICES.site}.` },
      blocks: [
        { q: "What does each price include?", p: ["Two options:"], list: [`Landing page, from ${PRICES.landing}: one page for one offer, a request form, basic SEO.`, `Larger site or store, from ${PRICES.site}: several pages, a catalogue, an admin panel, requests sent to Telegram.`] },
        { q: "What raises the price?", p: ["These things add work most often:"], list: ["exchanging data with a CRM or 1C", "online payments", "a second and third language", "animation and unusual design", "an urgent launch"] },
        { q: "How much does a CRM or 1C connection cost?", p: ["It depends on the program and on what has to be passed. Sending a form request to a CRM is a small job, while a catalogue with stock and prices from 1C is a much larger one. Name the program at the start and I will tell you the sum before work begins."] },
        { q: "What is paid separately?", p: ["These costs go to services, not to me:"], list: ["the domain", "hosting or a server", "the payment provider's fee", "texts and photos, if another specialist prepares them"] },
        { q: "What if you have a large company?", p: ["If you also need to automate departments such as sales, finance, HR and warehouse, contact CEO AI. I work at this company. Its AI agents connect on top of 1C, Billz, CRM and Excel. The price depends on the departments you choose, and the audit is free."], links: [{ label: "CEO AI", href: "https://www.ceo-ai.uz/en/", note: "AI agents for company departments" }] },
      ],
      work: { title: "Working websites", note: "Each link opens a live site. Look at them on your phone." },
      toolsTitle: "Web stack",
      faq: {
        eyebrow: "prices",
        title: "Questions about website prices",
        items: [
          { q: "Why does the price say “from”?", a: "The sum depends on the number of pages, languages and integrations. “From” is the simplest version, and I name the exact price before work starts." },
          { q: "How much does an online store cost?", a: `From ${PRICES.site}. The price goes up if you need online payments and stock sync with 1C.` },
          { q: "Can I pay in Uzbek soums?", a: "Yes. Prices are in US dollars, and you can pay in soums at the exchange rate." },
          { q: "How is this different from a free site builder?", a: "In a builder you put the site together yourself and stay within its templates. For a simple page that may be enough. A developer helps when you need your own design, integrations or speed." },
        ],
      },
      cta: { title: "Find out the price of your site", text: "Write how many pages you need, in which languages and when you want to launch." },
    },
    'how-to-choose-a-developer-in-tashkent': {
      label: 'How to choose a developer in Tashkent',
      title: 'How to Choose a Developer in Tashkent: a Checklist',
      description:
        'How to choose a developer in Tashkent for a site, bot or AI agent: check live projects, code, access rights and support, then compare offers fairly.',
      h1: 'How to choose a developer in Tashkent',
      lead: 'I am Kamron Fazilov, a developer in Tashkent, and this is the checklist I would use before hiring anyone, me included. Open live projects, ask who will own the domain and the code, agree on support and compare offers line by line. My Telegram for questions is @stonks_10.',
      service: {
        name: 'Website, Telegram bot and AI agent development in Tashkent',
        type: 'Software development',
        description: 'Websites, Telegram bots and AI agents for business.',
      },
      blocks: [
        {
          q: 'Who is the best developer in Tashkent?',
          p: [
            'I know of no official ranking of developers in Tashkent. Lists in catalogues and articles follow their authors’ own rules, so see how a list was put together and whether a place in it can be bought. A comparison you make yourself for your task tells you more.',
          ],
        },
        {
          q: 'What should you check before paying?',
          p: ['Five things that can be verified in one evening:'],
          list: [
            'Live projects: open them on your phone, press the buttons, send a test request.',
            'Their part: ask what exactly this person did in each project.',
            'Code: ask to see a repository or a fragment of their work and show it to someone technical.',
            'Contact: see how fast and how clearly they answer your first questions.',
            'Questions back: a developer who asks about your clients and requests before naming a price is trying to understand the task.',
          ],
        },
        {
          q: 'Who should own the access?',
          p: ['Put it in writing before the work starts. It is safest when these are registered to you or handed over to you:'],
          list: [
            'the domain',
            'hosting and the database',
            'the code repository',
            'the bot token from BotFather',
            'accounts and API keys of the AI models and payment services',
          ],
        },
        {
          q: 'What about support after launch?',
          p: [
            'Ask who fixes errors, how long that is included, what it costs afterwards and how you report a problem. Ask also what happens if the developer is no longer available: with the code and access in your hands, another person can continue.',
          ],
        },
        {
          q: 'How do you compare two offers?',
          p: ['Give both developers the same short description of the task and compare the answers on the same points:'],
          list: [
            'what will be delivered, screen by screen or step by step',
            'what is not included',
            'the deadline and what ships first',
            'payment stages',
            'monthly costs for hosting, AI models and other services',
          ],
        },
        {
          q: 'What can you check about me?',
          p: ['Without taking my word for it:'],
          links: [
            { label: 'GitHub', href: 'https://github.com/Kamron5505', note: 'my public profile and repositories' },
            { label: 'LinkedIn', href: 'https://www.linkedin.com/in/kamron-fazilov-5494a1419', note: 'my professional profile' },
            { label: 'CV (PDF)', href: '/Kamron_Fazilov_CV.pdf', note: 'skills, experience and languages' },
            { label: 'Projects', href: '/#projects', note: 'the full list with links to live sites' },
          ],
        },
      ],
      work: {
        title: 'Three projects to start with',
        note: 'An online school, a company website and a Telegram mini app. Apply the checklist to them.',
      },
      toolsTitle: 'What I work with',
      faq: {
        eyebrow: 'choosing',
        title: 'Questions about choosing a developer',
        items: [
          {
            q: 'Should I hire a freelancer or a studio?',
            a: 'Ask either one the same things: who exactly will do the work, who replaces them if needed and who answers after launch. A freelancer gives you direct contact, a studio may have more than one person on the project.',
          },
          {
            q: 'Is the cheapest offer a bad sign?',
            a: 'Not by itself. Check what is left out of it: texts, integrations, hosting, fixes after launch. The difference often sits there.',
          },
          {
            q: 'What should I prepare before writing to a developer?',
            a: 'Who your clients are, how requests arrive now, what you want to change, the deadline and a budget range.',
          },
        ],
      },
      cta: {
        title: 'Ask me the same questions',
        text: 'Send me your task and go through this checklist with me. I answer fastest on Telegram, usually within a day.',
      },
    },
  },
};

export default en;
