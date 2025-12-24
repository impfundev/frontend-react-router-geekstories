import { useAtomValue } from "jotai";
import { processingAtom } from "../hooks/progress";
import { useEffect, useState } from "react";

export const Progressbar = () => {
  const processing = useAtomValue(processingAtom);
  const [mounted, setMounted] = useState(false);
  const [show, setShow] = useState(false);

  // waktu minimal progress bar tetap terlihat (ms)
  const MIN_VISIBLE_TIME = 800;
  const [lastStart, setLastStart] = useState<number | null>(null);

  useEffect(() => {
    let timeout: NodeJS.Timeout;

    if (processing) {
      setMounted(true);
      setLastStart(Date.now());
      requestAnimationFrame(() => setShow(true));
    } else {
      const elapsed = lastStart ? Date.now() - lastStart : 0;
      const remaining = Math.max(MIN_VISIBLE_TIME - elapsed, 0);

      timeout = setTimeout(() => {
        setShow(false);
        // delay unmount sesuai durasi fade
        setTimeout(() => setMounted(false), 500);
      }, remaining);
    }

    return () => clearTimeout(timeout);
  }, [processing]);

  if (!mounted) return null;

  return (
    <div
      className={`fade ${show ? "show" : ""}`}
      style={{
        position: "fixed",
        top: 0,
        left: "50%",
        transform: "translateX(-50%)", // center horizontally
        width: "80vw",
        zIndex: 9999,
      }}
    >
      <progress style={{ width: "100%" }} />
    </div>
  );
};
