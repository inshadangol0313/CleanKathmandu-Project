import { Link } from "react-router-dom";
import Container from "../layout/Container";
import Button from "../ui/Button";

export default function CallToAction({ lang = "en" }) {
  return (
    <section className="bg-white py-12">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-brand-700 px-6 py-8 text-white sm:flex-row sm:items-center sm:px-10">
          <div>
            <h2 className="text-xl font-bold tracking-tight sm:text-2xl">
              {lang === "ne"
                ? "आफ्नो वडाको सूचना आजै सुरु गर्नुहोस्"
                : "Ready for cleaner streets in your ward?"}
            </h2>
            <p className="mt-1.5 text-sm text-brand-100">
              {lang === "ne"
                ? "निःशुल्क खाता बनाउनुहोस् र २० मिनेटअघि नै पिकअप रिमाइन्डर पाउनुहोस्।"
                : "Create your resident account for Kathmandu Wards 1–6 and never miss pickup day."}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button as={Link} to="/register" variant="amber">
              {lang === "ne" ? "खाता खोल्नुहोस्" : "Create Account"}
            </Button>
            <Button
              as={Link}
              to="/terms"
              variant="outline"
              className="border-white/25 bg-white/10 text-white hover:bg-white/20"
            >
              {lang === "ne" ? "नियम र सर्तहरू" : "Terms & Conditions"}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
