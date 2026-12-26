import { useOutletContext } from "react-router-dom";
import Hero from "../components/landing/Hero";
import HowItWorks from "../components/landing/HowItWorks";
import Features from "../components/landing/Features";
import Gallery from "../components/landing/Gallery";
import CallToAction from "../components/landing/CallToAction";

export default function Home() {
  const { lang } = useOutletContext() ?? { lang: "en" };

  return (
    <>
      <Hero lang={lang} />
      <HowItWorks lang={lang} />
      <Features lang={lang} />
      <Gallery lang={lang} />
      <CallToAction lang={lang} />
    </>
  );
}
