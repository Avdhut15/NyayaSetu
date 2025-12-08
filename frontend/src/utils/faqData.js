// FAQ Data Structure for NyayaSetu Chatbot
// Contains all FAQ questions, answers, keywords, and categories

export const faqData = [
    {
        id: 1,
        question: "What is Nyaya Setu?",
        answer: "Nyaya Setu is a digital platform developed by Dream's Hack to support Direct Benefit Transfer (DBT), case verification, grievance reporting, and monitoring related to the PCR Act, 1955 and the PoA Act, 1989. It aims to make victim relief faster, transparent, and easier to access.",
        keywords: ["what", "nyaya setu", "platform", "about", "nyayasetu", "introduction", "define"],
        category: "general"
    },
    {
        id: 2,
        question: "Who can use Nyaya Setu?",
        answer: "Victims eligible for relief under PCR/PoA Acts, their authorized representatives, district and state officials, field officers, and other stakeholders involved in case processing and monitoring can use the platform.",
        keywords: ["who", "use", "eligible", "beneficiaries", "users", "access", "officials", "victims"],
        category: "general"
    },
    {
        id: 3,
        question: "Do I need to create an account to use Nyaya Setu?",
        answer: "Yes. Beneficiaries and officials must create a secure account to access personalized services, track applications, upload documents, and receive DBT updates.",
        keywords: ["account", "create", "register", "registration", "signup", "sign up", "login"],
        category: "registration"
    },
    {
        id: 4,
        question: "What documents are required for registration?",
        answer: "Commonly required documents include identity proof, case details (FIR number), address proof, bank details, and supporting documents. Some documents may also be fetched through DigiLocker during verification.",
        keywords: ["documents", "required", "registration", "identity", "proof", "fir", "bank details", "digilocker", "verification"],
        category: "registration"
    },
    {
        id: 5,
        question: "Does Nyaya Setu support Aadhaar verification?",
        answer: "Yes. Nyaya Setu supports Aadhaar authentication for identity verification. Raw Aadhaar numbers are not stored; only tokenized, secure identifiers are used.",
        keywords: ["aadhaar", "aadhar", "verification", "identity", "authentication", "support"],
        category: "security"
    },
    {
        id: 6,
        question: "Can I access Nyaya Setu without Aadhaar?",
        answer: "Yes. Users without Aadhaar can verify their identity using alternative KYC documents, DigiLocker-based documents, or assisted verification through field officers.",
        keywords: ["without aadhaar", "no aadhaar", "alternative", "kyc", "digilocker", "field officers"],
        category: "security"
    },
    {
        id: 7,
        question: "How does the DBT process work on Nyaya Setu?",
        answer: "Once your case is verified and approved by district authorities, your relief amount is sent directly to your registered bank account through secure DBT channels. You can track each step in real time.",
        keywords: ["dbt", "process", "direct benefit transfer", "payment", "relief", "bank account", "transfer", "money"],
        category: "dbt"
    },
    {
        id: 8,
        question: "How can I track the status of my relief application?",
        answer: "Log in to your Nyaya Setu dashboard and go to the Status Tracking section. You will see updates for verification, sanction approval, payment processing, and disbursement.",
        keywords: ["track", "status", "application", "relief", "dashboard", "tracking", "check status", "progress"],
        category: "tracking"
    },
    {
        id: 9,
        question: "What should I do if my payment fails or is delayed?",
        answer: "You can raise a grievance through the Grievance Module on Nyaya Setu. The platform notifies the concerned authority and the issue will be resolved based on defined service-level timelines.",
        keywords: ["payment", "failed", "delayed", "issue", "problem", "grievance", "complaint", "not received"],
        category: "grievance"
    },
    {
        id: 10,
        question: "What is the Grievance Module?",
        answer: "The Grievance Module allows users to report problems such as incorrect details, payment delays, document issues, or account-related problems. Each grievance is assigned a tracking ID.",
        keywords: ["grievance", "module", "complaint", "report", "problem", "issue", "tracking id"],
        category: "grievance"
    },
    {
        id: 11,
        question: "Is my personal data safe on Nyaya Setu?",
        answer: "Yes. Nyaya Setu follows strict security measures including encryption, secure APIs, access control, and compliance with government security standards to protect user data.",
        keywords: ["data", "safe", "security", "personal", "privacy", "protection", "secure", "encryption"],
        category: "security"
    },
    {
        id: 12,
        question: "Will my case information be visible to others?",
        answer: "No. All sensitive beneficiary data, including case documents, is accessible only to authorized users and officials. Any public dashboards display anonymized and aggregated data only.",
        keywords: ["visible", "privacy", "case", "information", "confidential", "others", "public", "private"],
        category: "security"
    },
    {
        id: 13,
        question: "Can field officers use Nyaya Setu offline?",
        answer: "Yes. Field officers can use the offline-enabled app to capture beneficiary data in remote areas with low or no internet connectivity. Data syncs automatically when the network becomes available.",
        keywords: ["offline", "field officers", "internet", "connectivity", "remote", "sync", "no network"],
        category: "technical"
    },
    {
        id: 14,
        question: "How do I update my bank details or contact information?",
        answer: "Log in to your account and go to the Profile section. You can update your mobile number, email, or bank details. Certain changes may require re-verification.",
        keywords: ["update", "bank details", "contact", "profile", "mobile", "email", "change", "modify"],
        category: "account"
    },
    {
        id: 15,
        question: "What if I am facing login or technical issues?",
        answer: "You can use the Help & Support page to report login issues or technical errors. Our team will assist you using the contact details provided on the website.",
        keywords: ["login", "technical", "issues", "problems", "help", "support", "error", "trouble"],
        category: "support"
    }
];

// Quick suggestion buttons for common questions
export const quickSuggestions = [
    { id: 1, text: "What is Nyaya Setu?", faqId: 1 },
    { id: 8, text: "How to track my application?", faqId: 8 },
    { id: 11, text: "Is my data safe?", faqId: 11 },
    { id: 7, text: "How does DBT work?", faqId: 7 },
];

// Fallback responses when no match is found
export const fallbackResponses = [
    "I'm not sure I understand your question. Could you rephrase it or try one of the suggested questions below?",
    "I couldn't find a specific answer to that. Would you like to browse all FAQs or contact our support team?",
    "That's a great question, but I don't have a specific answer right now. Please try asking in a different way or check our FAQ page."
];

export default faqData;
