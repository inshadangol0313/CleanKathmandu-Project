import { useState } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function Layout() {
  const [lang, setLang] = useState("en");

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      <Navbar lang={lang} onLangChange={setLang} />
      <main className="flex-1">
        <Outlet context={{ lang, setLang }} />
      </main>
      <Footer />
    </div>
  );
}
