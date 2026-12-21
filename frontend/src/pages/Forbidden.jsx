import { Link } from "react-router-dom";
import Container from "../components/layout/Container";
import Button from "../components/ui/Button";

export default function Forbidden() {
  return (
    <section className="bg-[#F4F6F9] py-20">
      <Container className="flex flex-col items-center text-center">
        <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-bold text-red-600">
          403
        </span>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900">
          Access denied
        </h1>
        <p className="mt-2 max-w-md text-sm text-slate-500">
          Your account does not have administrator permissions to open this page.
        </p>
        <Button as={Link} to="/dashboard" className="mt-6">
          Back to dashboard
        </Button>
      </Container>
    </section>
  );
}
