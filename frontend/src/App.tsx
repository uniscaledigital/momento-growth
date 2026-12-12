import { useCallback, useEffect, useRef, useState } from "react";
import { brands } from "@/data/brands";
import { pauseAllVideos } from "@/lib/videoPlayback";
import Preloader from "@/components/Preloader";
import WhatsAppFab from "@/components/WhatsAppFab";
import BrandCasePage from "@/pages/BrandCasePage";
import BrandingPage from "@/pages/BrandingPage";
import HomePage from "@/pages/HomePage";
import NotFoundPage from "@/pages/NotFoundPage";

function normalizePath(pathname: string): string {
  return pathname.replace(/^\/|\/$/g, "");
}

function normalizeHash(hash: string): string {
  return hash.replace(/^#/, "");
}

function getCurrentRoute() {
  return {
    path: normalizePath(window.location.pathname),
    hash: normalizeHash(window.location.hash),
  };
}

function resolveTitle(path: string): string {
  if (path === "") return "MOMENTO GROWTH — Creative Growth & Brand Marketing Agency";
  if (path === "branding") return "Brand Pillars & Showcase — MOMENTO GROWTH";
  if (path.startsWith("branding-")) {
    const slug = path.slice("branding-".length);
    const brand = brands.find((b) => b.slug === slug);
    return brand ? `${brand.name} — MOMENTO GROWTH` : "Page Not Found — MOMENTO GROWTH";
  }
  return "Page Not Found — MOMENTO GROWTH";
}

export default function App() {
  const [route, setRoute] = useState(getCurrentRoute);
  const { path, hash } = route;
  const previousPath = useRef(path);
  const [showPreloader, setShowPreloader] = useState(() => normalizePath(window.location.pathname) === "");
  const finishPreloader = useCallback(() => setShowPreloader(false), []);

  useEffect(() => {
    const onPopState = () => setRoute(getCurrentRoute());
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    const onDocumentClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest("a");
      if (!anchor || anchor.target === "_blank" || anchor.hasAttribute("download")) return;

      const rawHref = anchor.getAttribute("href");
      if (!rawHref || rawHref.startsWith("#") || rawHref.startsWith("mailto:") || rawHref.startsWith("tel:")) {
        return;
      }

      const url = new URL(anchor.href, window.location.origin);
      if (url.origin !== window.location.origin) return;

      event.preventDefault();
      const nextPath = normalizePath(url.pathname);
      const nextHash = normalizeHash(url.hash);
      if (url.href !== window.location.href) {
        window.history.pushState(null, "", url.pathname + url.search + url.hash);
      }
      setRoute({ path: nextPath, hash: nextHash });
    };

    document.addEventListener("click", onDocumentClick);
    return () => document.removeEventListener("click", onDocumentClick);
  }, []);

  useEffect(() => {
    const enteredHome = path === "" && previousPath.current !== path;
    previousPath.current = path;
    if (!hash) {
      window.scrollTo({ top: 0, behavior: path === "branding" || enteredHome ? "instant" : "auto" });
      return;
    }

    let raf2 = 0;
    const raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: "auto", block: "start" });
      });
    });

    return () => {
      window.cancelAnimationFrame(raf1);
      if (raf2) window.cancelAnimationFrame(raf2);
    };
  }, [path, hash]);

  useEffect(() => {
    pauseAllVideos();
    document.title = resolveTitle(path);
  }, [path]);

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll(".scroll-reveal"));
    if (elements.length === 0) return;

    if (typeof IntersectionObserver === "undefined") {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [path]);

  let view: React.ReactNode;
  if (path === "") {
    view = <HomePage />;
  } else if (path === "branding") {
    view = <BrandingPage />;
  } else if (path.startsWith("branding-")) {
    const slug = path.slice("branding-".length);
    const brand = brands.find((b) => b.slug === slug);
    view = brand ? <BrandCasePage brand={brand} /> : <NotFoundPage />;
  } else {
    view = <NotFoundPage />;
  }

  return (
    <>
      {showPreloader && <Preloader onDone={finishPreloader} />}
      {view}
      <WhatsAppFab placement={path === "" ? "desktop" : "site"} />
    </>
  );
}
