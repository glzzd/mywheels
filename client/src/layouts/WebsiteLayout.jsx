// src/layouts/WebsiteLayout.jsx
import { Outlet } from "react-router-dom";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import Header from "@/components/shared/Header";

export default function WebsiteLayout() {
  return (
    <div className="min-h-dvh flex flex-col bg-background text-foreground">
      <Header/>
      <hr className="border-t border-[#444444]" />

      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
