// Versão em inglês dos textos de projects.js. Só os campos de texto: o resto (imagens, links,
// tecnologias, ordem) vem do arquivo em português. Listas seguem a mesma ordem do original.
// Ao mudar um texto em projects.js, mude aqui também. Quem junta os dois é localizeProject() (projects-i18n.js).

export const categoryLabelsEn = {
  desenvolvimento: "Development",
  automacao: "Automation",
  dados: "Power BI & Data",
};

export const statusLabelsEn = {
  documentado: "Case study",
  "no-ar": "Live",
  "em-desenvolvimento": "In development",
};

export const projectsEn = {
  cacau: {
    title: "Cacau: personal finance tracker",
    group: "Personal project",
    type: "Web app",
    description: "Fixed bills, credit cards, loans, savings and reports in one place. To log an expense, just send a message on Telegram.",
    brand: { colors: [{ name: "Charcoal" }, { name: "Green" }, { name: "Cocoa" }, { name: "Beige" }] },
    screens: [
      { label: "Monthly summary", caption: "What came in, what went out and what's left." },
      { label: "Expenses", caption: "Fixed bills, cards and one-offs, each marked paid or unpaid." },
      { label: "Reports", caption: "Where the money went, compared with last month." },
      { label: "My money", caption: "Net worth, emergency fund and investments." },
      { label: "On mobile", caption: "Designed for the small screen first." },
    ],
    features: [
      { title: "The month at a glance", text: "Salary, fixed bills and spending, marked paid or unpaid" },
      { title: "Credit cards", text: "Each installment lands on the right statement, and statements can be paid in parts" },
      { title: "Loans and debts", text: "Installments, advances and who owes whom" },
      { title: "Savings and investments", text: "Accounts, savings pots and an emergency fund" },
      { title: "Reports", text: "Where the money went, forecasts and a score for the month" },
      { title: "Wish list", text: "Shows what fits in what's left of the month" },
      { title: "Telegram bot", text: "Logs expenses and answers \"how much did I spend this month?\"" },
      { title: "Security", text: "Two-step verification and private mode" },
      { title: "Demo", text: "Try it with sample data, no sign-up" },
    ],
    guide: {
      plain: [
        "I used to track my money in a spreadsheet and thought I had it all under control. I didn't: the small everyday purchases (a snack, an Uber ride, a quick buy) almost never made it in, and a lot slipped through.",
        "Cacau removes that friction. To log an expense, you just send a message on Telegram. Fixed bills show up on their own, each installment lands on the right statement, and the reports show where the money really went.",
      ],
      technical: [
        "React + Vite + Tailwind; layered Express API",
        "PostgreSQL with Prisma; accounting rules covered by tests",
        "Telegram bot: rules for common phrases, AI for everything else",
        "2FA and revocable sessions; Vercel + Neon",
      ],
    },
    flow: [
      { note: "The screens" },
      { note: "Expenses by message" },
      { label: "Express API", note: "Receives and validates" },
      { label: "Business rules", note: "Statements, installments, balances" },
      { note: "Through Prisma" },
    ],
    sections: {
      problem: "In the spreadsheet, the small one-off expenses were left out. I thought I had my money under control, but I didn't.",
      solution: "An app where logging an expense takes seconds, even by Telegram message. Fixed bills, installments and reports organize themselves.",
      result: "Live and in daily use. Now I can see where the money actually goes.",
      role: "My own project, from start to finish.",
      evidence: "Live, with a demo account.",
    },
  },

  "atalho-acesso-cursos": {
    title: "Course access shortcut",
    group: "Desktop app for students",
    type: "Case study",
    description: "A Python desktop app built to make it easier for students to reach their lessons and course files.",
    flow: ["Student ID", "Validation", "Finding the folder", "Access to lessons"],
    publication: "Case study",
    confidentiality: "The interface was recreated with sample data.",
    sections: {
      problem: "Students had to dig through several levels of folders to find their own files, which led to the same questions over and over at peak times.",
      solution: "A Python and Tkinter app found the folder from the student ID and took the student straight to their files and the lessons platform.",
      role: "Spotting the problem, designing the flow, building the interface, implementing the search and packaging the app.",
      result: "Fewer requests for help finding files at peak times.",
      evidence: "A visual recreation of the original interface with entirely made-up data.",
    },
  },

  "criador-pastas-alunos": {
    title: "Automatic student folder creation",
    group: "Desktop app for teachers",
    type: "Case study",
    description: "A Python desktop app built to automate preparing the files and modules used by new students.",
    flow: ["Student details", "Validation", "Courses and modules", "Structure ready"],
    publication: "Case study",
    confidentiality: "The interface, names, student IDs and structures shown are demo recreations.",
    sections: {
      problem: "Setting up a new student's files meant checking the system, creating the folder by hand and copying the modules they signed up for.",
      solution: "A Python and Tkinter app validated the data, created the structure and copied the required files automatically.",
      role: "Finding the bottleneck, designing the flow, building the interface, rules for standard and custom courses, and validations.",
      result: "The process stopped depending on several manual steps and was handled by a single app.",
      evidence: "A demo recreation of the interface and folder structures with sample data.",
    },
  },

  "account-manager-exportacao-excel": {
    title: "Daily Excel export",
    group: "Course data consolidation",
    type: "Case study",
    description: "A Node.js job that consolidates course and Moodle data into an Excel file and publishes it to SharePoint.",
    flow: ["PostgreSQL and Moodle", "Transformation", "ExcelJS", "Merge", "SharePoint"],
    publication: "Case study",
    confidentiality: "Real, simplified excerpts, with no internal names, links, IDs, credentials or company data.",
    sections: {
      problem: "The data needed for the file was spread across PostgreSQL, MySQL/Moodle and helper spreadsheets on SharePoint.",
      solution: "A recurring job collects, joins and enriches the sources, builds a workbook with ExcelJS, merges the helper spreadsheets and publishes the result through Microsoft Graph.",
      role: "Worked on the architecture, database queries, transformations, Excel generation and merge, SharePoint integration, scheduling, worker thread and error handling.",
      result: "Producing the file became a recurring, standardized and observable pipeline, with less reliance on manual consolidation.",
      evidence: "A conceptual architecture and three real, simplified excerpts of the orchestration, workbook generation and formula preservation.",
    },
  },

  "account-manager-remocao-acesso": {
    title: "Automatic access removal",
    group: "Course access management",
    type: "Case study",
    description: "A backend automation that tracks when each of a student's enrollments expires and syncs access changes with Moodle.",
    flow: ["Expired enrollments", "Business rules", "History", "Moodle sync"],
    publication: "Case study",
    confidentiality: "Real, simplified excerpts, with no data, identifiers or sensitive internal information.",
    sections: {
      problem: "A student can have several access enrollments, and each one can expire on its own date without closing the whole account.",
      solution: "A Node.js and Sequelize job finds expired enrollments, deactivates the right one, records the history, assigns the default tier when needed and prepares the sync with Moodle.",
      role: "Worked on analyzing the rule, per-enrollment modeling, backend implementation, preview, history, transactions, idempotency and the integration with Moodle cohorts.",
      result: "Expiration rules are now applied per enrollment in a controlled, traceable way, with a dry run before anything changes.",
      evidence: "Conceptual diagrams and three real, simplified excerpts of the current implementation, sanitized to remove internal and sensitive information.",
    },
  },

  "planner-power-bi": {
    title: "Task automation: from spreadsheets to a management dashboard",
    group: "Task and KPI integration",
    type: "Case study",
    description: "From hand-filled Excel spreadsheets to a web dashboard with history: automatic data collection with Power Automate and SharePoint, a Power BI dashboard, a panel inside Moodle and a new Node.js collector.",
    flow: ["Hand-filled spreadsheets", "Power Automate", "Power BI", "Web dashboard", "Collection with history"],
    publication: "Case study + documentation",
    confidentiality: "The screens and the demo use sample data.",
    sections: {
      problem: "The teams' task tracking was typed into Excel spreadsheets by hand every day, with repeated work and the risk that the picture didn't match reality.",
      solution: "An automation with Power Automate and Microsoft Graph started reading Planner and storing JSON on SharePoint for a Power BI dashboard. Later, the dashboard moved to a web page inside Moodle and the collection got a Node.js version with history.",
      role: "Architecture, automation, the web dashboard and the collection with history.",
      result: "No more hand-filled spreadsheets, data updated every day and a dashboard that shows rescheduled deadlines, tasks stalled for over 30 days and the timeline of each task.",
      evidence: "Architecture flows, screens and a clickable demo of the dashboard, with sample data.",
    },
    chapters: [
      { label: "Automation" },
      { label: "Dashboard", description: "SharePoint → data model → KPIs in Power BI" },
      { label: "Web dashboard", description: "Power BI → web page in Moodle" },
      { label: "History", description: "Node.js collector with each task's timeline" },
    ],
  },

  "dashboard-vendas": {
    title: "Sales dashboard",
    group: "Business Intelligence",
    type: "Dashboard",
    description: "A Power BI dashboard to analyze revenue, cost, profit, margin, products and customers in a single sales view.",
    flow: ["Excel source", "Power Query", "Semantic model", "DAX measures", "Dashboard"],
    publication: "PBIP project + case study",
    confidentiality: "The visual demo uses made-up names and values and does not publish records or totals from the original source.",
    sections: {
      problem: "The sales data brought together orders, products, customers, costs and results, but row by row it didn't give a clear read on performance.",
      solution: "A single vertical page organizes KPIs, monthly trends, breakdowns, rankings, details and filters on top of a model with DAX measures.",
      role: "Worked on preparing the data, Power Query transformations, DAX measures, page layout and choosing the visuals and filters.",
      result: "The main KPIs and the slices that explain the results now live in the same analysis experience.",
      evidence: "A structured PBIP project, semantic model, DAX measures and a demo built in HTML/CSS with sample data.",
    },
  },

  "barbearia-app": {
    title: "Barbershop cash register",
    group: "App for local businesses",
    type: "App",
    description: "A cash register for barbershops run by partners: each barber logs their own appointments and sees only their own takings, and the shop's bills are split between the partners, Splitwise-style.",
    developmentSummary: "It started at a barbershop with two partners who kept track of everything in their heads or on paper. Each one needs to know how much they made, and the rent, blades and electricity have to be split fairly, without the \"I'm the only one who ever buys razors\" fight. The app is built for many barbershops from day one.",
    features: [
      { title: "Log it in seconds", text: "Through the Telegram bot (\"fade cut 35 pix\") or the app, without leaving the client in the chair" },
      { title: "Everyone has their own till", text: "A barber sees only what they made; a partner never sees another partner's revenue, clients or balance" },
      { title: "Shop bills", text: "Rent, blades and electricity split evenly, Splitwise-style, showing who owes how much to whom" },
      { title: "Partners by invite", text: "A single-use link that expires in 7 days; all partners have the same permissions" },
      { title: "Many barbershops", text: "Each shop and each partner isolated in the database, the code and the tests" },
    ],
    progress: {
      done: [
        "Barbershops, partners and invite links",
        "Sign-in with account approval, two-step verification and connected devices",
        "Isolation between partners and between shops, with an isolation test for every route",
        "History with undo, split between what belongs to the barber and what belongs to the shop",
        "Demo with a made-up barbershop",
      ],
      next: [
        "Services, logging appointments and closing out the day",
        "Telegram bot",
        "Shop bills: expenses, fixed bills, balance and settling up between partners",
        "Individual reports and clients",
        "Installable app and launch",
      ],
    },
    flow: ["React + Vite", "Node.js + Express API", "Partner from the session only", "Prisma + PostgreSQL"],
    publication: "Project in development",
    confidentiality: "This page separates what already exists from what is still a future step, and doesn't present unfinished work as done.",
    sections: {
      problem: "A barbershop run by partners where each barber needs to know how much they made, and the shop's bills (rent, blades, electricity) need to be split fairly.",
      solution: "Each barber logs appointments through the Telegram bot or the app and sees only their own till; the shop's bills are split between partners, Splitwise-style.",
      role: "Personal project: interviews with the barbers, business rules, access model and development.",
      result: "The foundation is ready: barbershops, partners by invite, two-step sign-in and partner isolation covered by tests. Appointments, the bot and shop bills are the next steps.",
      evidence: "The page will be updated with the demo once appointments are ready.",
    },
  },

  nucorre: {
    title: "nuCorre: routine tracker",
    group: "Personal project",
    type: "Web app",
    description: "Shaped like a weekly spreadsheet: each day becomes a list in time order, with a check for everything you get done. It has reports, water tracking and a Telegram bot.",
    brand: { colors: [{ name: "Cream" }, { name: "Navy" }, { name: "Pink" }] },
    screens: [
      { label: "Week", caption: "The week as a grid: hours by day, with what's already done." },
      { label: "Reports", caption: "Completion, score, water and workouts by period." },
      { label: "Delay map", caption: "Which days and times things tend to fall behind." },
      { label: "Intro", caption: "The logo spins, the name types itself out and the page appears." },
      { label: "Telegram bot", caption: "Add tasks, mark them done, log water and get the morning summary. Conversation recreated with the bot's real replies." },
      { label: "Today on mobile", caption: "The day with progress, water and what's running late." },
    ],
    features: [
      { title: "Fixed routine", text: "Blocks with a day and time, routines with to-dos, habits with streaks and one-off tasks" },
      { title: "Today, Day and Week", text: "The day's list in time order, with a timeline, and the week as a grid" },
      { title: "Water", text: "Daily goal and quick logging" },
      { title: "Special days and surprises", text: "Holidays, vacation and sick days skip the right blocks; something unexpected clears what was planned" },
      { title: "Reports and goals", text: "Completion and score by period, streaks, a delay map and personal goals" },
      { title: "Simulate", text: "Try out a new routine without touching the current one" },
      { title: "Telegram bot", text: "\"add buy bread tomorrow\", \"done with my workout\" and a daily summary every morning" },
      { title: "Installable app", text: "Works like an app on your phone; private data never goes into the cache" },
      { title: "Account and security", text: "Two-step verification, recovery codes, data export and account deletion" },
      { title: "Demo", text: "Try it with sample data, no sign-up" },
    ],
    guide: {
      plain: [
        "My week lived in a spreadsheet: work, classes, workouts, habits and tasks, all mixed together. Planning was easy. The hard part was knowing, in the middle of the day, what came next and what had already fallen behind.",
        "nuCorre turns the planned week into each day's list, in time order. You just check off what you've done. Holidays and surprises change the day without messing up the week, and the reports show where the routine usually breaks down.",
      ],
      technical: [
        "React 19 + Vite + Tailwind 4; Express 5 + Prisma 7 + PostgreSQL",
        "Layered API: routes, Zod validation, controllers, services and DAOs",
        "Telegram bot: rules for common phrases, AI (Gemini, with Claude as backup) for everything else",
        "Vercel + Neon; 139 backend tests and 28 frontend tests",
      ],
    },
    flow: [
      { note: "The screens, installable" },
      { note: "Tasks by message" },
      { label: "Express API", note: "Routes and validation" },
      { label: "Routine rules", note: "Days, blocks, streaks" },
      { note: "Through Prisma, on Neon" },
    ],
    sections: {
      problem: "The weekly routine lived in a spreadsheet: fixed blocks, classes, habits and tasks scattered around, hard to follow day to day.",
      solution: "An app that turns the planned week into each day's list, in time order, with check-offs, habit streaks and a bot for adding things without opening the app.",
      result: "Live and feature-complete. Security was reviewed (OWASP Top 10 and dependencies) with no exploitable findings.",
      role: "My own project, from start to finish: rules, data modeling, API and interface.",
      evidence: "Live, with a demo account.",
    },
  },

  "portfolio-bycauazin": {
    title: "bycauãzin portfolio",
    group: "Personal project",
    type: "Website",
    screens: [
      { label: "Home", caption: "The first impression: who I am and what I do." },
      { label: "Projects", caption: "Every project, with a filter by technology." },
      { label: "Case study", caption: "Summary, a section sidebar and recreated screens." },
      { label: "On mobile", caption: "A menu and layout made for the small screen." },
    ],
    liveLabel: "Go to the home page",
    description: "This very site: portfolio and case studies, with scroll animations, light and dark themes and a version built for mobile. The case studies recreate real screens with sample data.",
    features: [
      { title: "Case studies", text: "Problem, solution and result for each project" },
      { title: "Recreated screens", text: "Sample data, nothing from the company exposed" },
      { title: "Animations", text: "On scroll, turned off for anyone who prefers less motion" },
      { title: "Light and dark theme", text: "Your choice is saved in the browser" },
      { title: "Built for mobile", text: "Its own menu and layout" },
      { title: "Static site", text: "Fast, published on Firebase" },
    ],
    guide: {
      plain: [
        "A lot of what I do happens inside companies, where I can't show real screens or data. Here each project becomes a short story, with recreated screens and made-up data.",
      ],
      technical: [
        "Next.js (App Router) with static export",
        "A single data file generates the list, the filters and the pages",
        "GSAP and canvas, respecting people who prefer less motion",
        "CSS Modules with color tokens; theme saved in the browser",
      ],
    },
    flow: [
      { label: "Project data", note: "A single file" },
      { note: "Generates the pages" },
      { note: "Colors and themes" },
      { note: "Animations" },
      { note: "Publishing" },
    ],
    sections: {
      problem: "Showing work done inside a company without exposing internal data.",
      solution: "Each project becomes a short case study, with recreated screens and sample data.",
      result: "Live and updated with every new project.",
      role: "My own project, from start to finish.",
      evidence: "You're on it; the code is on GitHub.",
    },
  },
};
