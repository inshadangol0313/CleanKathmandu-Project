import Container from "../layout/Container";

const stepsData = {
  en: [
    {
      title: "Choose your ward",
      description: "Find the collection route for your neighborhood.",
      icon: (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      ),
    },
    {
      title: "Get a 20-minute alert",
      description: "We let you know when your truck is nearby.",
      icon: (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
          <path d="M13.73 21a2 2 0 0 1-3.46 0" />
        </svg>
      ),
    },
    {
      title: "Report missed pickups",
      description: "Help your ward team follow up on missed stops.",
      icon: (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="16" y1="13" x2="8" y2="13" />
          <line x1="16" y1="17" x2="8" y2="17" />
        </svg>
      ),
    },
  ],
  ne: [
    {
      title: "आफ्नो वडा छान्नुहोस्",
      description: "आफ्नो टोलको फोहोर संकलन रुट पत्ता लगाउनुहोस्।",
      icon: (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      ),
    },
    {
      title: "२० मिनेटअघि सूचना पाउनुहोस्",
      description: "गाडी नजिक आइपुग्दा हामी तपाईंलाई जानकारी दिन्छौं।",
      icon: (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
          <path d="M13.73 21a2 2 0 0 1-3.46 0" />
        </svg>
      ),
    },
    {
      title: "छुटेको पिकअप रिपोर्ट गर्नुहोस्",
      description: "छुटेका स्थानहरू फलो-अप गर्न वडा टोलीलाई मद्दत गर्नुहोस्।",
      icon: (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="16" y1="13" x2="8" y2="13" />
          <line x1="16" y1="17" x2="8" y2="17" />
        </svg>
      ),
    },
  ],
};

export default function HowItWorks({ lang = "en" }) {
  const items = stepsData[lang] ?? stepsData.en;

  return (
    <section id="how" className="border-t border-slate-200/70 bg-[#F4F6F9] py-12">
      <Container>
        <h2 className="text-xl font-bold tracking-tight text-slate-900">
          {lang === "ne" ? "यो कसरी काम गर्छ" : "How it works"}
        </h2>

        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {items.map((step) => (
            <div key={step.title} className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                {step.icon}
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900">{step.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-500">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
