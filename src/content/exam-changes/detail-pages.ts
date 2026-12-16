/**
 * Dedicated pages for single exam changes (pilot, 2026-11-21).
 * Each page targets searches like "CS0-003 retirement" and reuses the facts of
 * the matching exam-changes entry; only the framing text lives here.
 * Add a page only when CertRamp has a course for the successor exam.
 */
export interface ExamChangeDetailPage {
  /** URL slug under /exam-changes/. */
  slug: string;
  /** id of the entry in exam-changes/index.ts. */
  changeId: string;
  title: string;
  seoTitle: string;
  description: string;
  intro: string;
  faq: { q: string; a: string }[];
  /** Optional German edition under /de/pruefungsaenderungen/<slug>/ (only where a German course exists). */
  de?: {
    slug: string;
    title: string;
    seoTitle: string;
    description: string;
    intro: string;
    faq: { q: string; a: string }[];
  };
}

export const examChangeDetailPages: ExamChangeDetailPage[] = [
  {
    slug: "cs0-003-retirement",
    changeId: "comptia-cs0-003",
    title: "CompTIA CySA+ CS0-003 Retirement: Dates and What to Take Next",
    seoTitle: "CS0-003 Retirement Date 2026: CySA+ CS0-004 Next",
    description:
      "CompTIA CySA+ CS0-003 retires on 22 December 2026 (English). CS0-004 (V4) launched on 23 June 2026. Key dates, the new exam format and which version to take.",
    intro:
      "CompTIA replaces CySA+ V3 (CS0-003) with CySA+ V4 (CS0-004). Here are the official retirement dates, what the new exam looks like and which version to prepare for if you are studying now.",
    faq: [
      {
        q: "When does CS0-003 retire?",
        a: "The English CS0-003 exam retires on 22 December 2026. The Japanese, Portuguese and Spanish versions retire on 23 March 2027.",
      },
      {
        q: "What replaces CS0-003?",
        a: "CySA+ V4 with the exam code CS0-004. CompTIA launched it on 23 June 2026. It has a maximum of 85 questions, 165 minutes and a passing score of 750 on a scale of 100 to 900.",
      },
      {
        q: "Should I still take CS0-003 or switch to CS0-004?",
        a: "If your CS0-003 exam is booked before 22 December 2026 and you are well prepared, you can still take it in English. If you are starting now, prepare for CS0-004, because CS0-003 study material does not cover the V4 objectives.",
      },
    ],
  },
  {
    slug: "az-800-az-801-retirement",
    changeId: "microsoft-az-800-az-801",
    title: "AZ-800 and AZ-801 Retired: AZ-802 Is the New Windows Server Exam",
    seoTitle: "AZ-800 and AZ-801 Retired: AZ-802 Replaces Both",
    description:
      "Microsoft retired AZ-800 and AZ-801 on 30 September 2026. The Windows Server Administrator Associate certification now needs only AZ-802. Dates, exam facts and what to study.",
    intro:
      "Microsoft merged its two Windows Server hybrid exams into one. Here is what happened to AZ-800 and AZ-801, what AZ-802 covers and how to prepare if you are starting now.",
    faq: [
      {
        q: "When did AZ-800 and AZ-801 retire?",
        a: "Both exams retired on 30 September 2026.",
      },
      {
        q: "What replaces AZ-800 and AZ-801?",
        a: "Exam AZ-802: Administering Windows Server. It now leads on its own to Microsoft Certified: Windows Server Administrator Associate, so you need one exam instead of two.",
      },
      {
        q: "What does the AZ-802 exam look like?",
        a: "120 minutes, a passing score of 700 or greater, offered in English. It has seven skill areas, the largest being Deploy and manage AD DS (20–25%), followed by storage and file services and monitoring and troubleshooting (15–20% each).",
      },
      {
        q: "I studied for AZ-800 or AZ-801. Is that wasted?",
        a: "No. AZ-802 covers both hybrid administration (AD DS, Azure Arc, networking, storage) and the advanced topics from AZ-801 such as security and troubleshooting. Check the AZ-802 skills outline for gaps rather than starting from zero.",
      },
    ],
  },
  {
    slug: "pl-400-retirement",
    changeId: "microsoft-pl-400",
    title: "PL-400 Retired: AB-400 Is the New Power Platform Developer Exam",
    seoTitle: "PL-400 Retired: AB-400 Replaces It (2026)",
    description:
      "PL-400 closed for new bookings on 16 October 2026 and retired on 30 October 2026. AB-400 now leads to Power Platform Developer Associate. Dates, exam facts and what changed.",
    intro:
      "Microsoft replaced the Power Platform developer exam PL-400 with AB-400, which adds code apps, Copilot Studio workflows and Foundry agents. Here are the dates and what it means if you are preparing now.",
    faq: [
      {
        q: "When did PL-400 retire?",
        a: "Registration for PL-400 closed on 16 October 2026, when AB-400 became available. The last day to take PL-400 was 30 October 2026, and only for candidates who had booked by 16 October.",
      },
      {
        q: "What replaces PL-400?",
        a: "Exam AB-400: Extending Microsoft Power Platform Solutions with Code and AI. It leads to Microsoft Certified: Power Platform Developer Associate and is offered in English only.",
      },
      {
        q: "What is new in AB-400?",
        a: "Besides plug-ins, client scripting, PCF components and custom connectors, AB-400 covers Power Apps code apps, Copilot Studio workflows and Microsoft Foundry agents that integrate with Power Platform. Extend Microsoft Power Platform is the largest skill area at 35–40%.",
      },
      {
        q: "What score do I need to pass AB-400?",
        a: "700 or greater.",
      },
    ],
  },
  {
    slug: "az-204-retirement",
    changeId: "microsoft-az-204",
    title: "AZ-204 Retired: AI-200 Is the New Azure Developer Exam",
    seoTitle: "AZ-204 Retired: AI-200 Replaces Azure Developer",
    description:
      "AZ-204 and the Azure Developer Associate certification retired on 31 July 2026. Microsoft names AI-200 (Azure AI Cloud Developer Associate) as the replacement. Dates and exam facts.",
    intro:
      "Microsoft retired its long-running Azure developer exam AZ-204 and points developers to AI-200. Here are the dates, what AI-200 covers and what to do if you are starting now.",
    faq: [
      {
        q: "When did AZ-204 retire?",
        a: "AZ-204 and the Azure Developer Associate certification retired on 31 July 2026. It can no longer be taken or renewed.",
      },
      {
        q: "What replaces AZ-204?",
        a: "Exam AI-200: Developing AI Cloud Solutions on Azure, which leads to Microsoft Certified: Azure AI Cloud Developer Associate. According to Microsoft Partner Center it became available on 9 July 2026.",
      },
      {
        q: "What does the AI-200 exam look like?",
        a: "120 minutes and a passing score of 700 or greater, offered in 13 languages. Its skill areas include containerised solutions, AI solutions with Azure data services, connecting to Azure services, and securing, monitoring and troubleshooting solutions.",
      },
    ],
    de: {
      slug: "az-204-eingestellt",
      title: "AZ-204 eingestellt: AI-200 ist die neue Azure-Entwicklerprüfung",
      seoTitle: "AZ-204 eingestellt: AI-200 ist der Nachfolger",
      description:
        "AZ-204 und die Zertifizierung Azure Developer Associate wurden am 31. Juli 2026 eingestellt. Microsoft nennt AI-200 als Nachfolger. Termine und Prüfungsdaten.",
      intro:
        "Microsoft hat die langjährige Azure-Entwicklerprüfung AZ-204 eingestellt und verweist auf AI-200. Hier sind die Termine, die Eckdaten von AI-200 und was du tun solltest, wenn du jetzt anfängst.",
      faq: [
        { q: "Wann wurde AZ-204 eingestellt?", a: "AZ-204 und die Zertifizierung Azure Developer Associate wurden am 31. Juli 2026 eingestellt. Die Prüfung kann weder abgelegt noch verlängert werden." },
        { q: "Was ersetzt AZ-204?", a: "Prüfung AI-200: Developing AI Cloud Solutions on Azure. Sie führt zu Microsoft Certified: Azure AI Cloud Developer Associate und ist laut Microsoft Partner Center seit 9. Juli 2026 verfügbar." },
        { q: "Gibt es AI-200 auf Deutsch?", a: "Ja. AI-200 wird in 13 Sprachen angeboten, darunter Deutsch. Die Prüfung dauert 120 Minuten, bestanden ist sie ab 700 Punkten." },
      ],
    },
  },
  {
    slug: "az-500-retirement",
    changeId: "microsoft-az-500",
    title: "AZ-500 Retired: SC-500 Is the New Azure Security Engineer Exam",
    seoTitle: "AZ-500 Retired: SC-500 Replaces It (2026)",
    description:
      "AZ-500, its certification and renewals retired on 31 August 2026. SC-500 (Cloud and AI Security Engineer Associate) replaces it. Dates, exam facts and what to study.",
    intro:
      "Microsoft retired the Azure Security Engineer exam AZ-500 and replaced it with SC-500, which adds AI security. Here are the official dates and what the new exam covers.",
    faq: [
      {
        q: "When did AZ-500 retire?",
        a: "AZ-500, the Azure Security Engineer Associate certification and its renewal assessment retired on 31 August 2026.",
      },
      {
        q: "What replaces AZ-500?",
        a: "SC-500, which leads to Microsoft Certified: Cloud and AI Security Engineer Associate. According to Microsoft Partner Center it became available on 21 July 2026.",
      },
      {
        q: "What does the SC-500 exam look like?",
        a: "120 minutes and a passing score of 700 or greater, offered in 10 languages. The largest skill area is Secure storage, databases, and networking (25–30%); identity and governance, compute, and security posture are 20–25% each.",
      },
    ],
    de: {
      slug: "az-500-eingestellt",
      title: "AZ-500 eingestellt: SC-500 ist die neue Azure-Security-Prüfung",
      seoTitle: "AZ-500 eingestellt: SC-500 ist der Nachfolger",
      description:
        "AZ-500, die Zertifizierung und die Verlängerung wurden am 31. August 2026 eingestellt. SC-500 (Cloud and AI Security Engineer Associate) ersetzt sie. Termine und Prüfungsdaten.",
      intro:
        "Microsoft hat die Prüfung AZ-500 für Azure Security Engineers durch SC-500 ersetzt, die auch KI-Sicherheit abdeckt. Hier sind die offiziellen Termine und die Inhalte der neuen Prüfung.",
      faq: [
        { q: "Wann wurde AZ-500 eingestellt?", a: "AZ-500, die Zertifizierung Azure Security Engineer Associate und das Verlängerungs-Assessment wurden am 31. August 2026 eingestellt." },
        { q: "Was ersetzt AZ-500?", a: "SC-500. Sie führt zu Microsoft Certified: Cloud and AI Security Engineer Associate und ist laut Microsoft Partner Center seit 21. Juli 2026 verfügbar." },
        { q: "Gibt es SC-500 auf Deutsch?", a: "Ja. SC-500 wird in 10 Sprachen angeboten, darunter Deutsch. Die Prüfung dauert 120 Minuten, bestanden ist sie ab 700 Punkten. Der größte Bereich ist Secure storage, databases, and networking mit 25–30 %." },
      ],
    },
  },
  {
    slug: "ai-102-retirement",
    changeId: "microsoft-ai-102",
    title: "AI-102 Retired: AI-103 Is the New Azure AI Engineer Exam",
    seoTitle: "AI-102 Retired: AI-103 Replaces Azure AI Engineer",
    description:
      "AI-102 and the Azure AI Engineer Associate certification retired on 30 June 2026. AI-103 (Azure AI Apps and Agents Developer Associate) replaces it. Dates and exam facts.",
    intro:
      "Microsoft replaced AI-102 with AI-103, which focuses on generative AI apps and agents. Here are the official dates and what to prepare for now.",
    faq: [
      {
        q: "When did AI-102 retire?",
        a: "AI-102 and the Azure AI Engineer Associate certification retired on 30 June 2026.",
      },
      {
        q: "What replaces AI-102?",
        a: "Exam AI-103: Developing AI Apps and Agents on Azure, which leads to Microsoft Certified: Azure AI Apps and Agents Developer Associate.",
      },
      {
        q: "What does the AI-103 exam look like?",
        a: "120 minutes and a passing score of 700 or greater, offered in 10 languages. Implement generative AI and agentic solutions is the largest skill area at 30–35%, followed by Plan and manage an Azure AI solution at 25–30%.",
      },
    ],
    de: {
      slug: "ai-102-eingestellt",
      title: "AI-102 eingestellt: AI-103 ist die neue Azure-AI-Prüfung",
      seoTitle: "AI-102 eingestellt: AI-103 ist der Nachfolger",
      description:
        "AI-102 und die Zertifizierung Azure AI Engineer Associate wurden am 30. Juni 2026 eingestellt. AI-103 (Azure AI Apps and Agents Developer Associate) ersetzt sie. Termine und Prüfungsdaten.",
      intro:
        "Microsoft hat AI-102 durch AI-103 ersetzt, die sich auf generative KI-Apps und Agenten konzentriert. Hier sind die offiziellen Termine und worauf du dich jetzt vorbereiten solltest.",
      faq: [
        { q: "Wann wurde AI-102 eingestellt?", a: "AI-102 und die Zertifizierung Azure AI Engineer Associate wurden am 30. Juni 2026 eingestellt." },
        { q: "Was ersetzt AI-102?", a: "Prüfung AI-103: Developing AI Apps and Agents on Azure. Sie führt zu Microsoft Certified: Azure AI Apps and Agents Developer Associate." },
        { q: "Gibt es AI-103 auf Deutsch?", a: "Ja. AI-103 wird in 10 Sprachen angeboten, darunter Deutsch. Die Prüfung dauert 120 Minuten, bestanden ist sie ab 700 Punkten. Der größte Bereich ist Implement generative AI and agentic solutions mit 30–35 %." },
      ],
    },
  },
  {
    slug: "dp-100-retirement",
    changeId: "microsoft-dp-100",
    title: "DP-100 Retired: AI-300 Is the New Azure ML Exam",
    seoTitle: "DP-100 Retired: AI-300 Replaces Azure Data Scientist",
    description:
      "DP-100 and the Azure Data Scientist Associate certification retired on 1 June 2026. AI-300 (Machine Learning Operations Engineer Associate) replaces it. Dates and exam facts.",
    intro:
      "Microsoft replaced the Azure data scientist exam DP-100 with AI-300, which covers MLOps and generative AI operations. Here are the official dates and what the new exam tests.",
    faq: [
      {
        q: "When did DP-100 retire?",
        a: "DP-100 and the Azure Data Scientist Associate certification retired on 1 June 2026.",
      },
      {
        q: "What replaces DP-100?",
        a: "Exam AI-300: Operationalizing Machine Learning and Generative AI Solutions, which leads to Microsoft Certified: Machine Learning Operations Engineer Associate.",
      },
      {
        q: "What does the AI-300 exam look like?",
        a: "120 minutes and a passing score of 700 or greater, offered in English. Implement machine learning model lifecycle and operations is the largest area at 25–30%; about half of the exam covers generative AI operations on Microsoft Foundry.",
      },
    ],
  },
  {
    slug: "ai-900-retirement",
    changeId: "microsoft-ai-900",
    title: "AI-900 Retired: AI-901 Is the New Azure AI Fundamentals Exam",
    seoTitle: "AI-900 Retired: AI-901 Replaces Azure AI Fundamentals",
    description:
      "AI-900 retired on 30 June 2026. Azure AI Fundamentals now requires AI-901, which focuses on Microsoft Foundry. Dates and exam facts.",
    intro:
      "Microsoft replaced the popular AI-900 exam with AI-901 for the Azure AI Fundamentals certification. Here is what changed and what to prepare for.",
    faq: [
      {
        q: "When did AI-900 retire?",
        a: "AI-900 retired on 30 June 2026.",
      },
      {
        q: "What replaces AI-900?",
        a: "Exam AI-901: Microsoft Azure AI Fundamentals. The certification name stays Azure AI Fundamentals.",
      },
      {
        q: "What does the AI-901 exam cover?",
        a: "Two skill areas: Identify AI concepts and capabilities (40–45%) and Implement AI solutions by using Microsoft Foundry (55–60%). The passing score is 700 or greater, and the exam is offered in 13 languages.",
      },
    ],
    de: {
      slug: "ai-900-eingestellt",
      title: "AI-900 eingestellt: AI-901 ist die neue Azure AI Fundamentals-Prüfung",
      seoTitle: "AI-900 eingestellt: AI-901 ist der Nachfolger",
      description:
        "AI-900 wurde am 30. Juni 2026 eingestellt. Für Azure AI Fundamentals brauchst du jetzt AI-901 mit Schwerpunkt Microsoft Foundry. Termine und Prüfungsdaten.",
      intro:
        "Microsoft hat die beliebte Prüfung AI-900 für Azure AI Fundamentals durch AI-901 ersetzt. Hier steht, was sich geändert hat und worauf du dich vorbereiten solltest.",
      faq: [
        { q: "Wann wurde AI-900 eingestellt?", a: "AI-900 wurde am 30. Juni 2026 eingestellt." },
        { q: "Was ersetzt AI-900?", a: "Prüfung AI-901: Microsoft Azure AI Fundamentals. Der Name der Zertifizierung bleibt Azure AI Fundamentals." },
        { q: "Was prüft AI-901?", a: "Zwei Bereiche: Identify AI concepts and capabilities (40–45 %) und Implement AI solutions by using Microsoft Foundry (55–60 %). Bestanden ist die Prüfung ab 700 Punkten. Sie wird in 13 Sprachen angeboten, darunter Deutsch." },
      ],
    },
  },
  {
    slug: "sy0-701-retirement",
    changeId: "comptia-sy0-701",
    title: "Security+ SY0-701 Retirement: Dates and SY0-801 (V8)",
    seoTitle: "SY0-701 Retirement Date 2027: Security+ SY0-801 Next",
    description:
      "CompTIA Security+ SY0-701 retires on 11 June 2027 (English). SY0-801 (V8) launched on 17 November 2026. Key dates, exam facts and which version to take.",
    intro:
      "CompTIA replaces Security+ V7 (SY0-701) with Security+ V8 (SY0-801). Both versions can be booked in English until mid-2027. Here are the official dates and how to choose.",
    faq: [
      {
        q: "When does SY0-701 retire?",
        a: "The English SY0-701 exam retires on 11 June 2027. The Japanese, Portuguese, Spanish and Thai versions retire on 13 August 2027.",
      },
      {
        q: "What replaces SY0-701?",
        a: "Security+ V8 with the exam code SY0-801. CompTIA launched it in English on 17 November 2026. It has a maximum of 90 questions, 90 minutes and a passing score of 750 on a scale of 100 to 900.",
      },
      {
        q: "Should I take SY0-701 or SY0-801?",
        a: "Pick the version your study material covers. If you are well prepared for SY0-701, you can still take it in English until 11 June 2027. If you are starting now, prepare for SY0-801.",
      },
      {
        q: "What are the SY0-801 domains?",
        a: "General Security Concepts (16%), Threats, Vulnerabilities, and Attacks (24%), Security Architecture (19%), Security Operations (27%) and Security Program Management and Oversight (14%).",
      },
    ],
  },
  {
    slug: "clf-c02-german-retirement",
    changeId: "aws-clf-c02-german",
    title: "AWS Cloud Practitioner (CLF-C02) in German Ends on 31 December 2026",
    seoTitle: "CLF-C02 German Exam Retires 31 Dec 2026",
    description:
      "AWS retires the German and Italian versions of CLF-C02 after 31 December 2026. The exam stays current in English and other languages. Dates and exam facts.",
    intro:
      "AWS is dropping the German and Italian language versions of the Cloud Practitioner exam. The exam itself does not change. Here is what that means if you planned to take it in German.",
    faq: [
      { q: "When does the German CLF-C02 exam end?", a: "AWS retires the German and Italian versions of CLF-C02 after 31 December 2026." },
      { q: "Is CLF-C02 itself retiring?", a: "No. CLF-C02 stays current in English and the other offered languages. Only the German and Italian versions end." },
      { q: "What does the CLF-C02 exam look like?", a: "65 questions (50 scored, 15 unscored) in 90 minutes. You pass with a scaled score of 700 out of 1,000. The largest domain is Cloud Technology and Services at 34%." },
    ],
    de: {
      slug: "clf-c02-deutsch-eingestellt",
      title: "AWS Cloud Practitioner (CLF-C02) auf Deutsch: nur noch bis 31.12.2026",
      seoTitle: "CLF-C02 auf Deutsch endet am 31.12.2026",
      description:
        "AWS stellt die deutsche Fassung der Cloud-Practitioner-Prüfung CLF-C02 nach dem 31. Dezember 2026 ein. Die Prüfung bleibt auf Englisch aktuell. Termine und Prüfungsdaten.",
      intro:
        "AWS streicht die deutsche und die italienische Sprachfassung der Cloud-Practitioner-Prüfung. Am Inhalt ändert sich nichts. Hier steht, was das bedeutet, wenn du die Prüfung auf Deutsch ablegen wolltest.",
      faq: [
        { q: "Bis wann kann ich CLF-C02 auf Deutsch ablegen?", a: "Bis einschließlich 31. Dezember 2026. Danach bietet AWS die Prüfung nicht mehr auf Deutsch und Italienisch an." },
        { q: "Wird CLF-C02 eingestellt?", a: "Nein. CLF-C02 bleibt auf Englisch und in den anderen angebotenen Sprachen aktuell. Nur die deutsche und die italienische Fassung entfallen." },
        { q: "Wie ist die Prüfung aufgebaut?", a: "65 Fragen (50 gewertet, 15 ungewertet) in 90 Minuten. Bestanden ist sie mit einem skalierten Ergebnis von 700 von 1.000. Der größte Bereich ist Cloud Technology and Services mit 34 %." },
        { q: "Ich lerne auf Deutsch. Was mache ich ab 2027?", a: "Du kannst weiter auf Deutsch lernen, solltest aber die Fachbegriffe auf Englisch üben, bevor du die Prüfung auf Englisch buchst." },
      ],
    },
  },
  {
    slug: "aif-c01-german-retirement",
    changeId: "aws-aif-c01-german",
    title: "AWS AI Practitioner (AIF-C01) No Longer Offered in German",
    seoTitle: "AIF-C01 German Exam Retired (Oct 2026)",
    description:
      "AWS retired the German and Italian versions of AIF-C01 after 15 October 2026. The exam stays current in English and other languages. Dates and exam facts.",
    intro:
      "AWS no longer offers the AI Practitioner exam in German or Italian. The exam content is unchanged. Here is what that means for German-speaking candidates.",
    faq: [
      { q: "When did the German AIF-C01 exam end?", a: "AWS retired the German and Italian versions of AIF-C01 after 15 October 2026." },
      { q: "Is AIF-C01 itself retired?", a: "No. AIF-C01 stays current in English and the other offered languages." },
      { q: "What does the AIF-C01 exam look like?", a: "65 questions (50 scored, 15 unscored) in 90 minutes, including multiple response, ordering and matching items. You pass with a scaled score of 700 out of 1,000." },
    ],
    de: {
      slug: "aif-c01-deutsch-eingestellt",
      title: "AWS AI Practitioner (AIF-C01) gibt es nicht mehr auf Deutsch",
      seoTitle: "AIF-C01 auf Deutsch eingestellt (Okt. 2026)",
      description:
        "AWS hat die deutsche Fassung der AI-Practitioner-Prüfung AIF-C01 nach dem 15. Oktober 2026 eingestellt. Die Prüfung bleibt auf Englisch aktuell. Termine und Prüfungsdaten.",
      intro:
        "AWS bietet die AI-Practitioner-Prüfung nicht mehr auf Deutsch und Italienisch an. Am Inhalt ändert sich nichts. Hier steht, was das für deutschsprachige Kandidaten bedeutet.",
      faq: [
        { q: "Seit wann gibt es AIF-C01 nicht mehr auf Deutsch?", a: "AWS hat die deutsche und die italienische Fassung nach dem 15. Oktober 2026 eingestellt." },
        { q: "Wird AIF-C01 eingestellt?", a: "Nein. AIF-C01 bleibt auf Englisch und in den anderen angebotenen Sprachen aktuell." },
        { q: "Wie ist die Prüfung aufgebaut?", a: "65 Fragen (50 gewertet, 15 ungewertet) in 90 Minuten, auch mit Mehrfachauswahl-, Reihenfolge- und Zuordnungsfragen. Bestanden ist sie mit 700 von 1.000 Punkten." },
        { q: "Kann ich trotzdem auf Deutsch lernen?", a: "Ja. Übe aber die Fragen auch auf Englisch, damit dich die Prüfungssprache nicht ausbremst." },
      ],
    },
  },
  {
    slug: "ct-ai-v1-retirement",
    changeId: "istqb-ct-ai-v1-0",
    title: "ISTQB CT-AI v1.0 Retirement: Dates and CT-AI v2.0",
    seoTitle: "CT-AI v1.0 Retirement 2027: ISTQB CT-AI v2.0 Next",
    description:
      "ISTQB CT-AI v1.0 exams end on 21 April 2027 (English) and 21 October 2027 (other languages). CT-AI v2.0 replaces it with a new syllabus. Dates and exam facts.",
    intro:
      "ISTQB replaces the AI Testing certification v1.0 with v2.0, released in April 2026. The syllabus changed substantially and there is no bridging exam. Here are the dates and how to choose.",
    faq: [
      { q: "When does CT-AI v1.0 end?", a: "The last day for v1.0 exams, including retakes, is 21 April 2027 in English and 21 October 2027 in other languages." },
      { q: "What changed in CT-AI v2.0?", a: "The AI-for-testing content was removed and GenAI and LLM testing was added. There is no bridging exam from v1.0 to v2.0." },
      { q: "What does the CT-AI v2.0 exam look like?", a: "40 multiple-choice questions in 60 minutes (plus 25% in a non-native language). You pass with 29 of 44 points (65%). The ISTQB Foundation Level (CTFL) is required." },
    ],
    de: {
      slug: "ct-ai-v1-auslauf",
      title: "ISTQB CT-AI v1.0 läuft aus: Termine und CT-AI v2.0",
      seoTitle: "CT-AI v1.0 läuft aus: ISTQB CT-AI v2.0 ist Nachfolger",
      description:
        "Prüfungen zu ISTQB CT-AI v1.0 enden am 21. April 2027 (Englisch) und 21. Oktober 2027 (andere Sprachen). CT-AI v2.0 ersetzt sie. Termine und Prüfungsdaten.",
      intro:
        "ISTQB ersetzt die Zertifizierung AI Testing v1.0 durch v2.0 aus dem April 2026. Der Lehrplan hat sich stark geändert, eine Brückenprüfung gibt es nicht. Hier sind die Termine und wie du dich entscheidest.",
      faq: [
        { q: "Bis wann kann ich CT-AI v1.0 ablegen?", a: "Prüfungen zu v1.0 einschließlich Wiederholungen sind auf Englisch bis 21. April 2027 und in anderen Sprachen, also auch auf Deutsch, bis 21. Oktober 2027 möglich." },
        { q: "Was ist neu in CT-AI v2.0?", a: "Die Inhalte zu KI im Testen wurden gestrichen, Testen von GenAI und LLMs kam dazu. Eine Brückenprüfung von v1.0 zu v2.0 gibt es nicht." },
        { q: "Wie ist die Prüfung zu CT-AI v2.0 aufgebaut?", a: "40 Multiple-Choice-Fragen in 60 Minuten (plus 25 % in einer Fremdsprache). Bestanden ist sie mit 29 von 44 Punkten (65 %). Voraussetzung ist das ISTQB Foundation Level (CTFL)." },
      ],
    },
  },
  {
    slug: "cobit-2019-foundation-retirement",
    changeId: "isaca-cobit-2019-foundation",
    title: "COBIT 2019 Foundation Replaced by COBIT 7 Foundation",
    seoTitle: "COBIT 2019 Foundation Retirement: COBIT 7 Next",
    description:
      "ISACA replaced COBIT 2019 Foundations with COBIT 7 Foundation on 19 November 2026. The COBIT 2019 exam stays on sale until 30 June 2027. Dates and exam facts.",
    intro:
      "ISACA has launched COBIT 7 Foundation as the successor to COBIT 2019 Foundations. Both can be taken for now. Here are the dates and which one to prepare for.",
    faq: [
      { q: "When was COBIT 2019 Foundation replaced?", a: "On 19 November 2026, when ISACA launched the COBIT 7 Foundation Certificate." },
      { q: "Can I still take COBIT 2019 Foundation?", a: "Yes. You can buy the COBIT 2019 Foundation exam or exam prep until 30 June 2027." },
      { q: "What does the COBIT 7 Foundation exam look like?", a: "75 multiple-choice questions in 2 hours, online and remotely proctored, with a passing score of 65%. The largest areas are Governance System and Components (31%) and Governance and Management Objectives (25%)." },
      { q: "Which one should I take?", a: "If you are starting now, prepare for COBIT 7 Foundation. If you already studied COBIT 2019 and buy the exam by 30 June 2027, you can still take it." },
    ],
  },
  {
    slug: "ans-c01-retirement",
    changeId: "aws-ans-c01",
    title: "AWS ANS-C01 Retirement: Last Exam Day Is 31 December 2026",
    seoTitle: "ANS-C01 Retirement: Last Day 31 December 2026",
    description:
      "AWS retires the Advanced Networking Specialty exam ANS-C01 with no named replacement. The last day to take it is 31 December 2026. Dates and exam facts.",
    intro:
      "AWS is retiring the Advanced Networking Specialty certification without a successor. If you want it, you have until the end of 2026. Here is what you need to know.",
    faq: [
      { q: "When does ANS-C01 retire?", a: "The last day to take the exam is 31 December 2026. AWS will not issue new Advanced Networking Specialty certifications after that." },
      { q: "Is there a replacement exam?", a: "No. AWS has not named a replacement." },
      { q: "What happens to my existing certification?", a: "Certifications already earned stay active for their standard three-year period." },
      { q: "What does the ANS-C01 exam look like?", a: "65 questions (50 scored, 15 unscored) in 170 minutes. You pass with a scaled score of 750 out of 1,000. Network Design is the largest domain at 30%." },
    ],
  },
  {
    slug: "pmp-exam-change-2026",
    changeId: "pmi-pmp",
    title: "PMP Exam Change 2026: New Weights and Training Rules",
    seoTitle: "PMP Exam Change July 2026: What Is New",
    description:
      "PMI launched an updated PMP exam on 9 July 2026 with new domain weights, and from 1 December 2026 live training only counts from approved providers. Dates and exam facts.",
    intro:
      "PMI updated the PMP exam in July 2026 and tightened which live training counts towards the 35 hours from December 2026. Here is what changed and what it means for your preparation.",
    faq: [
      { q: "When did the PMP exam change?", a: "PMI launched the updated PMP exam on 9 July 2026. All candidates now take the updated exam." },
      { q: "What are the new domain weights?", a: "People 33%, Process 41% and Business Environment 26%." },
      { q: "What changed for the 35 training hours?", a: "From 1 December 2026, live classes count toward the 35 hours only if delivered by a PMI Authorized Training Partner, a China REP or an eligible accredited higher-education program." },
      { q: "What does the PMP exam look like?", a: "180 questions (170 scored, 10 unscored pretest) in 240 minutes with two 10-minute breaks, including multiple response, scenario and graphic-based items." },
    ],
  },
];

export const examChangeDetailBase = "/exam-changes";
export const deExamChangeDetailBase = "/de/pruefungsaenderungen";

export function deExamChangeDetailPath(slug: string): string {
  return `${deExamChangeDetailBase}/${slug}`;
}

export function examChangeDetailPath(slug: string): string {
  return `${examChangeDetailBase}/${slug}`;
}

export function getDetailPageForChange(changeId: string): ExamChangeDetailPage | undefined {
  return examChangeDetailPages.find((p) => p.changeId === changeId);
}
