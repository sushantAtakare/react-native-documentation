"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import SearchDialog from "@/components/SearchDialog";
import ScrollToTop from "@/components/ScrollToTop";

export default function AppShell({ children }) {
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    function onOpen() {
      setSearchOpen(true);
    }
    window.addEventListener("rn-docs:open-search", onOpen);
    return () => window.removeEventListener("rn-docs:open-search", onOpen);
  }, []);

  return (
    <>
      <Navbar onOpenSearch={() => setSearchOpen(true)} />
      <main className="flex-1">{children}</main>
      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
      <ScrollToTop />
    </>
  );
}
