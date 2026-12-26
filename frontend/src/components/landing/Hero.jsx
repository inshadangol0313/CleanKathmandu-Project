import { Link } from "react-router-dom";
import Container from "../layout/Container";
import Button from "../ui/Button";
import heroImage from "../../assets/hero-kathmandu.png";

const copy = {
  en: {
    eyebrow: "MADE FOR KATHMANDU RESIDENTS",
    titleStart: "Never miss the garbage",
    titleHighlight: "truck again",
    subtitle:
      "Know your pickup schedule, track your truck and get a heads-up before it arrives. Cleaner streets begin at your doorstep.",
    primaryCta: "Get Started",
    secondaryCta: "Track Truck",
    caption: "Wards 1–6 · Live routes & 20-minute arrival alerts",
  },
  ne: {
    eyebrow: "काठमाडौं बासिन्दाका लागि",
    titleStart: "फोहोर उठाउने गाडी",
    titleHighlight: "कहिल्यै नछुटाउनुहोस्",
    subtitle:
      "आफ्नो वडाको तालिका जान्नुहोस्, गाडी ट्र्याक गर्नुहोस् र गाडी आइपुग्नुअघि नै सूचना पाउनुहोस्। सफा शहर तपाईंको घरदैलोबाट सुरु हुन्छ।",
    primaryCta: "सुरु गर्नुहोस्",
    secondaryCta: "गाडी ट्र्याक गर्नुहोस्",
    caption: "वडा १–६ · प्रत्यक्ष रुट र २०-मिनेटअघिको सूचना",
  },
};

export default function Hero({ lang = "en" }) {
  const t = copy[lang] ?? copy.en;

  return (
    <section className="bg-white py-12 sm:py-16 lg:py-20">
      <Container className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-brand-600 uppercase">
            <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span>{t.eyebrow}</span>
          </div>

          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl xl:text-6xl leading-[1.1]">
            {t.titleStart}{" "}
            <span className="text-brand-600">{t.titleHighlight}</span>
          </h1>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-500">
            {t.subtitle}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Button as={Link} to="/register" size="lg">
              <span>&rarr;</span>
              <span>{t.primaryCta}</span>
            </Button>
            <Button as={Link} to="/track" variant="outline" size="lg">
              <svg className="h-4 w-4 text-slate-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="1" y="3" width="15" height="13" rx="2" />
                <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
                <circle cx="5.5" cy="18.5" r="2.5" />
                <circle cx="18.5" cy="18.5" r="2.5" />
              </svg>
              <span>{t.secondaryCta}</span>
            </Button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
            <img
              src={heroImage}
              alt="CleanKathmandu waste collection truck on a traditional Kathmandu street"
              width="664"
              height="276"
              fetchPriority="high"
              className="h-auto w-full object-cover"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
