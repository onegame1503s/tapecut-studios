// src/app/api/audit/route.ts
import { NextRequest, NextResponse } from "next/server";

export interface AuditCheck {
  id: string;
  category: "Performance" | "SEO & GEO" | "Accessibility" | "Security";
  label: string;
  status: "pass" | "warn" | "fail";
  detail: string;
}

export interface AuditReport {
  url: string;
  finalUrl: string;
  statusCode: number;
  ttfbMs: number;
  htmlSizeKb: number;
  scores: {
    overall: number;
    performance: number;
    seo: number;
    accessibility: number;
    security: number;
  };
  summary: {
    title: string;
    description: string;
    h1Count: number;
    imgTotal: number;
    imgWithAlt: number;
    hasJsonLd: boolean;
  };
  checks: AuditCheck[];
  auditedAt: string;
}

function isBlockedHostname(hostname: string): boolean {
  const lower = hostname.toLowerCase();
  if (
    lower === "localhost" ||
    lower === "0.0.0.0" ||
    lower.endsWith(".local") ||
    lower.endsWith(".internal") ||
    lower === "::1"
  ) {
    return true;
  }

  // Block private IPv4 ranges (SSRF protection)
  const ipv4Match = lower.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (ipv4Match) {
    const a = Number(ipv4Match[1]);
    const b = Number(ipv4Match[2]);
    if (
      a === 10 ||
      a === 127 ||
      a === 0 ||
      (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168)
    ) {
      return true;
    }
  }

  return false;
}

function normalizeUrl(raw: string): URL | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  const withProtocol = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;

  try {
    const parsed = new URL(withProtocol);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return null;
    }
    if (!parsed.hostname.includes(".") || isBlockedHostname(parsed.hostname)) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function scoreCategory(checks: AuditCheck[], cat: AuditCheck["category"]): number {
  const subset = checks.filter((c) => c.category === cat);
  if (!subset.length) return 100;
  const points = subset.reduce((acc, c) => {
    if (c.status === "pass") return acc + 100;
    if (c.status === "warn") return acc + 55;
    return acc + 10;
  }, 0);
  return Math.round(points / subset.length);
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as { url?: string };
    const parsedUrl = normalizeUrl(body.url || "");

    if (!parsedUrl) {
      return NextResponse.json(
        {
          error:
            "Please enter a valid public domain or URL (for example: tapecut.info or https://example.com).",
        },
        { status: 400 }
      );
    }

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8500);
    const startedAt = Date.now();

    let response: Response;
    try {
      response = await fetch(parsedUrl.toString(), {
        method: "GET",
        redirect: "follow",
        signal: controller.signal,
        headers: {
          "User-Agent":
            "TapecutAuditBot/1.0 (+https://tapecut.info/audit-tool)",
          Accept: "text/html,application/xhtml+xml;q=0.9,*/*;q=0.8",
        },
      });
    } finally {
      clearTimeout(timeoutId);
    }

    const ttfbMs = Math.max(1, Date.now() - startedAt);
    const html = await response.text();
    const htmlSizeKb = Math.round((Buffer.byteLength(html, "utf8") / 1024) * 10) / 10;

    const finalUrl = response.url || parsedUrl.toString();
    const isHttps = finalUrl.startsWith("https://");

    // Extract key HTML signals
    const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    const titleText = titleMatch
      ? titleMatch[1].replace(/\s+/g, " ").trim()
      : "";

    const metaDescMatch =
      html.match(
        /<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["'][^>]*>/i
      ) ||
      html.match(
        /<meta[^>]+content=["']([^"']*)["'][^>]+name=["']description["'][^>]*>/i
      );
    const metaDescription = metaDescMatch ? metaDescMatch[1].trim() : "";

    const hasViewport = /<meta[^>]+name=["']viewport["']/i.test(html);
    const hasLangAttr = /<html[^>]+lang=["'][a-z]{2}/i.test(html);
    const hasOgTags = /<meta[^>]+property=["']og:(title|image|description)["']/i.test(
      html
    );
    const hasCanonical = /<link[^>]+rel=["']canonical["']/i.test(html);
    const hasJsonLd = /<script[^>]+type=["']application\/ld\+json["']/i.test(
      html
    );

    const h1Matches = html.match(/<h1\b[^>]*>/gi) || [];
    const h1Count = h1Matches.length;

    const imgTags = html.match(/<img\b[^>]*>/gi) || [];
    const imgTotal = imgTags.length;
    const imgWithAlt = imgTags.filter((tag) =>
      /\balt=["'][^"']*["']/i.test(tag)
    ).length;

    const scriptTags = html.match(/<script\b[^>]*>/gi) || [];
    const blockingScripts = scriptTags.filter(
      (tag) =>
        /\bsrc=/i.test(tag) &&
        !/\b(async|defer|type=["']module["'])/i.test(tag)
    ).length;

    // Security & caching headers
    const hsts = response.headers.get("strict-transport-security");
    const xContentType = response.headers.get("x-content-type-options");
    const xFrame =
      response.headers.get("x-frame-options") ||
      (response.headers.get("content-security-policy") || "").includes(
        "frame-ancestors"
      );
    const encoding = response.headers.get("content-encoding");

    const checks: AuditCheck[] = [
      // Performance
      {
        id: "ttfb",
        category: "Performance",
        label: "Server Response Time (TTFB)",
        status: ttfbMs <= 600 ? "pass" : ttfbMs <= 1400 ? "warn" : "fail",
        detail:
          ttfbMs <= 600
            ? `Fast server response (${ttfbMs} ms).`
            : ttfbMs <= 1400
            ? `Moderate latency (${ttfbMs} ms). Edge caching or SSR tuning recommended.`
            : `Slow initial response (${ttfbMs} ms). Mobile visitors on 4G often drop off here.`,
      },
      {
        id: "html-weight",
        category: "Performance",
        label: "Initial HTML Document Weight",
        status: htmlSizeKb <= 120 ? "pass" : htmlSizeKb <= 260 ? "warn" : "fail",
        detail: `${htmlSizeKb} KB HTML payload${
          encoding ? ` (${encoding} compression active)` : ""
        }.`,
      },
      {
        id: "blocking-scripts",
        category: "Performance",
        label: "Render-Blocking Scripts",
        status:
          blockingScripts === 0
            ? "pass"
            : blockingScripts <= 3
            ? "warn"
            : "fail",
        detail:
          blockingScripts === 0
            ? "Zero synchronous external script tags detected."
            : `${blockingScripts} external script(s) without async/defer attributes.`,
      },

      // SEO & GEO
      {
        id: "title-tag",
        category: "SEO & GEO",
        label: "Document Title Tag",
        status:
          titleText.length >= 20 && titleText.length <= 70
            ? "pass"
            : titleText.length > 0
            ? "warn"
            : "fail",
        detail: titleText
          ? `Found (${titleText.length} chars): "${titleText.slice(0, 68)}"`
          : "Missing <title> tag — critical for Google & AI search indexing.",
      },
      {
        id: "meta-desc",
        category: "SEO & GEO",
        label: "Meta Description",
        status:
          metaDescription.length >= 70 && metaDescription.length <= 170
            ? "pass"
            : metaDescription.length > 0
            ? "warn"
            : "fail",
        detail: metaDescription
          ? `Found (${metaDescription.length} chars).`
          : "Missing meta description — search snippets will be auto-generated poorly.",
      },
      {
        id: "og-canonical",
        category: "SEO & GEO",
        label: "OpenGraph & Canonical Signals",
        status: hasOgTags && hasCanonical ? "pass" : hasOgTags || hasCanonical ? "warn" : "fail",
        detail: `OpenGraph: ${hasOgTags ? "Present" : "Missing"} • Canonical Link: ${
          hasCanonical ? "Present" : "Missing"
        }.`,
      },
      {
        id: "json-ld",
        category: "SEO & GEO",
        label: "Structured Schema (JSON-LD / GEO)",
        status: hasJsonLd ? "pass" : "warn",
        detail: hasJsonLd
          ? "JSON-LD structured data detected for rich search & AI citations."
          : "No JSON-LD schema detected. Adding Organization/Service schema improves AI search visibility.",
      },

      // Accessibility
      {
        id: "mobile-viewport",
        category: "Accessibility",
        label: "Mobile Viewport Meta",
        status: hasViewport ? "pass" : "fail",
        detail: hasViewport
          ? "Responsive viewport meta tag configured."
          : "Missing viewport tag — site will render zoomed-out on phones.",
      },
      {
        id: "html-lang",
        category: "Accessibility",
        label: "Document Language Attribute",
        status: hasLangAttr ? "pass" : "fail",
        detail: hasLangAttr
          ? "HTML lang attribute declared for screen readers."
          : "Missing lang attribute on <html> element (WCAG 3.1.1).",
      },
      {
        id: "h1-structure",
        category: "Accessibility",
        label: "Primary H1 Heading Hierarchy",
        status: h1Count === 1 ? "pass" : h1Count > 1 ? "warn" : "fail",
        detail:
          h1Count === 1
            ? "Single clean <h1> heading detected."
            : h1Count === 0
            ? "No <h1> heading found in initial HTML."
            : `${h1Count} <h1> headings detected; best practice is 1 primary heading per page.`,
      },
      {
        id: "img-alt",
        category: "Accessibility",
        label: "Image Alt Text Coverage (WCAG)",
        status:
          imgTotal === 0 || imgWithAlt / imgTotal >= 0.9
            ? "pass"
            : imgWithAlt / imgTotal >= 0.6
            ? "warn"
            : "fail",
        detail:
          imgTotal === 0
            ? "No inline <img> elements in initial HTML."
            : `${imgWithAlt} of ${imgTotal} images include alt attributes (${Math.round(
                (imgWithAlt / imgTotal) * 100
              )}%).`,
      },

      // Security
      {
        id: "https",
        category: "Security",
        label: "HTTPS / TLS Encryption",
        status: isHttps ? "pass" : "fail",
        detail: isHttps
          ? "Served securely over HTTPS."
          : "Site resolved over insecure HTTP.",
      },
      {
        id: "sec-headers",
        category: "Security",
        label: "Hardened HTTP Security Headers",
        status:
          hsts && xContentType && xFrame
            ? "pass"
            : hsts || xContentType || xFrame
            ? "warn"
            : "fail",
        detail: `HSTS: ${hsts ? "Yes" : "No"} • X-Content-Type-Options: ${
          xContentType ? "Yes" : "No"
        } • Clickjack Protection: ${xFrame ? "Yes" : "No"}.`,
      },
    ];

    const performance = scoreCategory(checks, "Performance");
    const seo = scoreCategory(checks, "SEO & GEO");
    const accessibility = scoreCategory(checks, "Accessibility");
    const security = scoreCategory(checks, "Security");
    const overall = Math.round(
      (performance + seo + accessibility + security) / 4
    );

    const report: AuditReport = {
      url: parsedUrl.toString(),
      finalUrl,
      statusCode: response.status,
      ttfbMs,
      htmlSizeKb,
      scores: {
        overall,
        performance,
        seo,
        accessibility,
        security,
      },
      summary: {
        title: titleText || "Untitled Document",
        description: metaDescription || "No meta description found.",
        h1Count,
        imgTotal,
        imgWithAlt,
        hasJsonLd,
      },
      checks,
      auditedAt: new Date().toISOString(),
    };

    return NextResponse.json(report);
  } catch (err) {
    const isTimeout = err instanceof Error && err.name === "AbortError";
    return NextResponse.json(
      {
        error: isTimeout
          ? "Target website took longer than 8.5 seconds to respond (likely slow server or strict bot block)."
          : "Could not reach that URL. Verify the domain is live and publicly accessible.",
      },
      { status: 502 }
    );
  }
}