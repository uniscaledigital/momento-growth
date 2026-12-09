import { useCallback, useEffect, useState } from "react";
import { brands } from "@/data/brands";
import { services } from "@/data/services";
import Preloader from "@/components/Preloader";
import BrandCasePage from "@/pages/BrandCasePage";
import BrandingPage from "@/pages/BrandingPage";
import HomePage from "@/pages/HomePage";
import NotFoundPage from "@/pages/NotFoundPage";
import ServicePage from "@/pages/ServicePage";

function normalizePath(pathname: string): string {
  return pathname.replace(/^\/|\/$/g, "");
}

function resolveTitle(path: string): string {
  if (path === "") return "MOMENTO GROWTH — Creative Growth & Brand Marketing Agency";
  if (path === "branding") return "Brand Pillars & Showcase — MOMENTO GROWTH";
  if (path.startsWith("branding-")) {
    const slug = path.slice("branding-".length);
    const brand = brands.find((b) => b.slug === slug);
    return brand ? `${brand.name} — MOMENTO GROWTH` : "Page Not Found — MOMENTO GROWTH";
  }
  const service = services.find((s) => s.path === path);
  return service ? `${service.name} — MOMENTO GROWTH` : "Page Not Found — MOMENTO GROWTH";
}

export default function App() {
  const [path, setPath] = useState(() => normalizePath(window.location.pathname));
  const [showPreloader, setShowPreloader] = useState(() => normalizePath(window.location.pathname) === "");
  const finishPreloader = useCallback(() => setShowPreloader(false), []);

  useEffect(() => {
    const onPopState = () => setPath(normalizePath(window.location.pathname));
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
      if (url.href !== window.location.href) {
        window.history.pushState(null, "", url.pathname + url.search + url.hash);
      }
      setPath(nextPath);

      if (url.hash) {
        const hashId = url.hash.slice(1);
        window.requestAnimationFrame(() => {
          document.getElementById(hashId)?.scrollIntoView();
        });
      } else {
        window.scrollTo(0, 0);
      }
    };

    document.addEventListener("click", onDocumentClick);
    return () => document.removeEventListener("click", onDocumentClick);
  }, []);

  useEffect(() => {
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
    const service = services.find((s) => s.path === path);
    view = service ? <ServicePage service={service} /> : <NotFoundPage />;
  }

  return (
    <>
      {showPreloader && <Preloader onDone={finishPreloader} />}
      {view}
    </>
  );
}
