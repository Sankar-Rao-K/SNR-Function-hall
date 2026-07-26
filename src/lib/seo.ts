import { useEffect } from "react";

// Change this once you connect your real domain (also update index.html, robots.txt, sitemap.xml)
export const SITE_URL = "https://www.snrfunctionhall.com";

interface SEOProps {
  title: string;
  description: string;
  path: string; // e.g. "/" or "/about"
  image?: string;
}

/**
 * Sets per-route <title>, meta description, canonical link, and Open Graph /
 * Twitter tags. Runs on every route change since this is a client-rendered
 * SPA (no server-side rendering), so this is what keeps each page's
 * metadata accurate as the user navigates between routes.
 */
export function useSEO({ title, description, path, image }: SEOProps) {
  useEffect(() => {
    document.title = title;

    const setMeta = (attr: "name" | "property", key: string, content: string) => {
      let el = document.querySelector(`meta[${attr}="${key}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    const url = `${SITE_URL}${path === "/" ? "" : path}`;
    const ogImage = image ? `${SITE_URL}${image}` : `${SITE_URL}/opengraph.jpg`;

    setMeta("name", "description", description);
    setMeta("property", "og:title", title);
    setMeta("property", "og:description", description);
    setMeta("property", "og:url", url);
    setMeta("property", "og:image", ogImage);
    setMeta("name", "twitter:title", title);
    setMeta("name", "twitter:description", description);
    setMeta("name", "twitter:image", ogImage);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", url);
  }, [title, description, path, image]);
}

/**
 * Injects a JSON-LD <script type="application/ld+json"> block into <head>.
 * Pass a unique id per script so it's cleaned up/replaced correctly and
 * doesn't duplicate across route changes.
 */
export function useJsonLd(id: string, data: object | null) {
  useEffect(() => {
    if (!data) return;
    let el = document.getElementById(id) as HTMLScriptElement | null;
    if (!el) {
      el = document.createElement("script");
      el.type = "application/ld+json";
      el.id = id;
      document.head.appendChild(el);
    }
    el.textContent = JSON.stringify(data);

    return () => {
      // Leave the LocalBusiness schema in place across routes; only clean up
      // page-specific ones (like FAQPage) so they don't linger on other pages.
      if (id !== "ld-local-business") {
        el?.remove();
      }
    };
  }, [id, data]);
}
