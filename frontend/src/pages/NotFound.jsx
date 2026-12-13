import { Link } from "react-router-dom";
import Container from "../components/layout/Container";
import Button from "../components/ui/Button";

export default function NotFound() {
  return (
    <section className="bg-[#F4F6F9] py-20">
      <Container className="flex flex-col items-center text-center">
        <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-bold text-brand-600">
          404
        </span>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900">
          Page not found
        </h1>
        <p className="mt-2 max-w-md text-sm text-slate-500">
          The page you are looking for does not exist or has been moved.
        </p>
        <Button as={Link} to="/" className="mt-6">
          Return Home
        </Button>
      </Container>
    </section>
  );
}
