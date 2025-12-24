import { useSetAtom } from "jotai";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "react-router";
import { useEffect } from "react";
import { processingAtom } from "~/admin/hooks/progress";
import { Navbar } from "./ui/Navbar";
import { Progressbar } from "./ui/Progressbar";
import { Sidebar } from "./ui/Sidebar";

export interface Layout {
  title: string;
  mode?: "add" | "edit" | "list";
  toolbar?: React.ReactNode;
  children: React.ReactNode;
}

export const AdminLayout = ({
  title,
  children,
  mode = "list",
  toolbar,
}: Layout) => {
  const setProgress = useSetAtom(processingAtom);
  const location = useLocation();

  useEffect(() => {
    // simpan reference ke fetch asli
    const originalFetch = window.fetch;

    let activeRequests = 0;

    // override global fetch
    window.fetch = async (...args) => {
      activeRequests++;
      setProgress(true);

      try {
        const response = await originalFetch(...args);
        return response;
      } finally {
        activeRequests--;
        if (activeRequests === 0) {
          setProgress(false);
        }
      }
    };

    return () => {
      // restore fetch kalau unmount
      window.fetch = originalFetch;
    };
  }, [setProgress]);

  return (
    <>
      <Progressbar />
      <Sidebar />
      <AnimatePresence mode="wait">
        <motion.main
          key={location.key}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5 }}
          className="max min-h-screen responsive left-padding right-padding large-padding background margin large-margin"
        >
          <Navbar title={title} mode={mode} toolbar={toolbar} />
          {children}
        </motion.main>
      </AnimatePresence>
    </>
  );
};
