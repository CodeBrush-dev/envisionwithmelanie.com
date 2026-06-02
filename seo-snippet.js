// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.envisionwithmelanie.com",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.envisionwithmelanie.com/","title_tag":"Hypnotherapy sessions & HypnoBirthing classes | Envision with Melanie","meta_description":"Hypnotherapy sessions and HypnoBirthing classes for stress management, mental well-being, self-discovery, and empowered, calm birth experiences with Envision with Melanie."},{"page_url":"https://www.envisionwithmelanie.com/blank-7","title_tag":"Hypnotherapy sessions & stress management | Envision with Melanie","meta_description":"Transparent pricing for hypnotherapy sessions and group stress management to support mental well-being, personal growth, and calm, focused daily living."},{"page_url":"https://www.envisionwithmelanie.com/blank-9","title_tag":"Empowered birth & calm birth support | Envision with Melanie","meta_description":"Birth and postpartum doula services for an empowered, calm birth experience, supporting mental well-being, stress management, and gentle postpartum adjustment."},{"page_url":"https://www.envisionwithmelanie.com/group-stress-management-class","title_tag":"Group stress management & guided visualization | Envision with Melanie","meta_description":"In-person group stress management sessions using hypnosis techniques and guided visualization for relaxation, mental well-being, and lasting emotional balance."}],"keywords":["hypnotherapy sessions","hypnobirthing classes","stress management","personal growth","empowered birth","mental well-being","guided visualization","hypnosis techniques","calm birth","self-discovery"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": "https://www.envisionwithmelanie.com/#organization",
  "url": "https://www.envisionwithmelanie.com/",
  "name": "Envision with Melanie",
  "description": "Envision with Melanie offers hypnotherapy sessions, HypnoBirthing\u00ae classes, group stress management sessions, and birth and post-partum doula services, focused on stress management, confidence, clarity, and empowered birth experiences. Hypnotherapy sessions are currently done via Zoom; HypnoBirthing class locations are arranged upon registration.",
  "telephone": "+1-336-298-2113",
  "email": "mailto:Email Melanie now!",
  "founder": {
    "@type": "Person",
    "name": "Melanie Douglass",
    "description": "Melanie Douglass, HBCE, CHT, BCD, BCPD, is a certified HypnoBirthing educator and hypnotherapist with a background in special education and extensive experience supporting individuals and families through birth and life transitions.",
    "jobTitle": "Hypnotherapist, HypnoBirthing Educator, Doula",
    "alumniOf": {
      "@type": "CollegeOrUniversity",
      "name": "Brigham Young University\u2013Hawaii"
    }
  },
  "sameAs": [],
  "serviceArea": {
    "@type": "AdministrativeArea",
    "name": "Online via Zoom and local in-person services as arranged"
  },
  "makesOffer": [
    {
      "@type": "Offer",
      "name": "First Hypnosis Session",
      "description": "Initial one-hour hypnotherapy session to discuss what you are experiencing, how you want it to change, and any obstacles. Includes an audio recording of the session delivered via email.",
      "price": "110",
      "priceCurrency": "USD",
      "url": "https://www.envisionwithmelanie.com/blank-7",
      "itemOffered": {
        "@type": "Service",
        "name": "First Hypnosis Session",
        "serviceType": "Hypnotherapy",
        "provider": {
          "@id": "https://www.envisionwithmelanie.com/#organization"
        }
      }
    },
    {
      "@type": "Offer",
      "name": "Follow-up Hypnosis Sessions",
      "description": "Follow-up hypnotherapy sessions of approximately 35\u201345 minutes to continue working toward established goals. Includes an audio recording of each session delivered via email.",
      "price": "110",
      "priceCurrency": "USD",
      "url": "https://www.envisionwithmelanie.com/blank-7",
      "itemOffered": {
        "@type": "Service",
        "name": "Follow-up Hypnosis Sessions",
        "serviceType": "Hypnotherapy",
        "provider": {
          "@id": "https://www.envisionwithmelanie.com/#organization"
        }
      }
    },
    {
      "@type": "Offer",
      "name": "Group Stress Management Sessions",
      "description": "In-person group stress management hypnotherapy session for two or more (up to about fifteen) participants. Includes education on causes of stress, release work, and suggestive therapy. Lasts between 90\u2013120 minutes. Client provides a safe location.",
      "price": "140",
      "priceCurrency": "USD",
      "priceSpecification": {
        "@type": "UnitPriceSpecification",
        "price": "140",
        "priceCurrency": "USD",
        "unitText": "Per person"
      },
      "url": "https://www.envisionwithmelanie.com/group-stress-management-class",
      "itemOffered": {
        "@type": "Service",
        "name": "Group Stress Management Session",
        "serviceType": "Stress management hypnotherapy (group)",
        "provider": {
          "@id": "https://www.envisionwithmelanie.com/#organization"
        }
      }
    },
    {
      "@type": "Offer",
      "name": "Birth Doula Services",
      "description": "Birth doula services offering continuous emotional, physical, and informational support throughout pregnancy and birth. Currently limited to HypnoBirthing clients or out-of-hospital births.",
      "url": "https://www.envisionwithmelanie.com/blank-9",
      "itemOffered": {
        "@type": "Service",
        "name": "Birth Doula Services",
        "serviceType": "Birth doula support",
        "provider": {
          "@id": "https://www.envisionwithmelanie.com/#organization"
        }
      }
    },
    {
      "@type": "Offer",
      "name": "Post-Partum Doula Services",
      "description": "Post-partum doula services including home support, feeding and sleep schedule help, household tasks such as laundry, and coordination of meal trains. Doulas also remain attentive to signs of post-partum depression and encourage appropriate professional support.",
      "url": "https://www.envisionwithmelanie.com/blank-9",
      "itemOffered": {
        "@type": "Service",
        "name": "Post-Partum Doula Services",
        "serviceType": "Post-partum doula support",
        "provider": {
          "@id": "https://www.envisionwithmelanie.com/#organization"
        }
      }
    },
    {
      "@type": "Offer",
      "name": "HypnoBirthing\u00ae Classes",
      "description": "HypnoBirthing\u00ae childbirth education classes that teach self-hypnosis, relaxation, and visualization techniques to support a gentle, empowered birth experience. Class locations are determined after registration.",
      "url": "https://www.envisionwithmelanie.com/",
      "itemOffered": {
        "@type": "Service",
        "name": "HypnoBirthing\u00ae Classes",
        "serviceType": "Childbirth education and HypnoBirthing instruction",
        "provider": {
          "@id": "https://www.envisionwithmelanie.com/#organization"
        }
      }
    }
  ]
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
