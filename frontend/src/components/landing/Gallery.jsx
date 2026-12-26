import Container from "../layout/Container";

const scenes = {
  en: [
    {
      src: "/gallery/ward-collection.jpg",
      alt: "Sanitation worker loading sorted waste bags into a CleanKathmandu truck",
      title: "Scheduled ward pickups",
      caption: "Collectors follow published route stops so waste never piles up on sidewalks.",
    },
    {
      src: "/gallery/source-segregation.jpg",
      alt: "Three color-coded waste bins in a traditional Kathmandu brick courtyard",
      title: "Source segregation at home",
      caption: "Separate organic, recyclable, and residual bins matched to each collection day.",
    },
    {
      src: "/gallery/clean-neighborhood.jpg",
      alt: "Clean tree-lined residential lane in Kathmandu with Himalayan mountain backdrop",
      title: "Cleaner neighborhoods",
      caption: "Timely reminders and transparent missed-pickup follow-ups across Kathmandu.",
    },
  ],
  ne: [
    {
      src: "/gallery/ward-collection.jpg",
      alt: "सफाइकर्मीले फोहोर गाडीमा राख्दै गरेको दृश्य",
      title: "नियमित वडा संकलन",
      caption: "तोकिएको रुट र समयमा गाडी आइपुग्ने भएकाले सडकमा फोहोर थुप्रिँदैन।",
    },
    {
      src: "/gallery/source-segregation.jpg",
      alt: "घरको आँगनमा छुट्याइएका हरियो, निलो र खैरो डस्टबिन",
      title: "घरमै फोहोर वर्गीकरण",
      caption: "कुहिने, पुनः प्रयोग हुने र अन्य फोहोरका लागि छुट्टाछुट्टै डस्टबिन।",
    },
    {
      src: "/gallery/clean-neighborhood.jpg",
      alt: "काठमाडौंको सफा र हरियाली टोल",
      title: "सफा र स्वस्थ टोल",
      caption: "समयमै सूचना र छुटेको संकलनको सहज रिपोर्टिङ।",
    },
  ],
};

export default function Gallery({ lang = "en" }) {
  const items = scenes[lang] ?? scenes.en;

  return (
    <section className="bg-white py-12 sm:py-16">
      <Container>
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
              {lang === "ne" ? "हाम्रो सफा काठमाडौं" : "Across Kathmandu's wards"}
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              {lang === "ne"
                ? "समुदाय, सफाइकर्मी र प्रविधिको सहकार्य।"
                : "How timely alerts and household sorting keep neighborhood lanes clean."}
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <figure
              key={item.src}
              className="overflow-hidden rounded-2xl border border-slate-200/80 bg-[#F4F6F9]"
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                decoding="async"
                className="aspect-4/3 w-full object-cover"
              />
              <figcaption className="p-4">
                <h3 className="text-sm font-bold text-slate-900">{item.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-500">
                  {item.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
