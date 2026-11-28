import { useEffect, useState } from "react";

/**
 * Detects whether the floating navbar is currently over the Light Topographic Zone
 * (`#light-zone-root`) so Navbar seamlessly morphs Dark Glass -> Light Pill.
 */
export function useThemeZone(enabled: boolean): boolean {
  const [isLightZone, setIsLightZone] = useState(false);

  useEffect(() => {
    if (!enabled) {
      setIsLightZone(false);
      return;
    }

    let rafId = 0;
    const checkZone = () => {
      const lightRoot = document.getElementById("light-zone-root");
      if (!lightRoot) {
        setIsLightZone(false);
        return;
      }
      const rect = lightRoot.getBoundingClientRect();
      // Navbar sits around y = 20px..68px
      const overlapsNavbar = rect.top <= 72 && rect.bottom >= 24;
      setIsLightZone((prev) => (prev === overlapsNavbar ? prev : overlapsNavbar));
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        checkZone();
      });
    };

    checkZone();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [enabled]);

  return isLightZone;
}
