import type { Metadata } from "next";
import { site } from "@/content/site";
import progress from "@/content/progress.json";
import { projects } from "@/content/projects";

export const websiteStructuredData = {
  "@context": "https://schema.org", "@type": "WebSite",
  "@id": `${site.url}/#website`, url: `${site.url}/`, name: site.name,
};

export type ShareRecord = { id: string; path: string; title: string; description: string; category: string; status?: string; date?: string };
export const shareRecords: ShareRecord[] = [
  { id: "home", path: "/", title: "Zack Cook.", description: site.description, category: "Aspiring Author + Engineer" },
  { id: "writing", path: "/creativeworks", title: "I’m writing a novel!", description: `Follow Zack Cook’s first novel: a completed 35,834-word braindump and a zeroth draft at ${progress.stages.find(stage=>stage.id==="draft")!.value.toLocaleString("en-US")} of 50,000 words.`, category: "Creative Works" },
  { id: "about", path: "/aboutme", title: "About Me", description: "Meet Zack Cook, also known as Zacky C: an aspiring author, manufacturing industrial engineer, and University of Florida chemical engineering graduate in Lakeland, Florida.", category: "About Me" },
  { id: "events", path: "/events", title: "Come say hi =)", description: "Meet Zack Cook at Write On, Lakeland! Every Thursday, 4–6 p.m., at Pressed Books & Coffee in downtown Lakeland, Florida.", category: "Events" },
  { id: "folly", path: "/words-of-folly", title: "Words of Folly", description: "Small reminders Zack Cook tells himself while writing, gathered in an interactive pile of leaves.", category: "Words of Folly" },
  { id: "shoutouts", path: "/shoutouts", title: "Cool peeps.", description: "Authors, friends, and other cool peeps Zack Cook wants you to check out.", category: "Shoutouts" },
  { id: "guestbook", path: "/guestbook", title: "Guestbook", description: "Sign Zack Cook’s guestbook: write your signature, leave a message, or draw something fun on the shared tree.", category: "Guestbook" },
  { id: "privacy", path: "/privacy", title: "Privacy", description: "How Zack Cook’s site handles book alerts, optional newsletters, anonymous analytics, and guestbook interactions.", category: "Privacy" },
  { id: "rss", path: "/rss", title: "Follow by RSS", description: "Follow Zack Cook’s Words of Folly in your favorite feed reader.", category: "RSS" },
  ...projects.map(p => ({ id: `project-${p.slug}`, path: `/writing/${p.slug}`, title: p.shareTitle, description: p.summary, category: p.category, status: p.status })),
];

export function pageMetadata(id: string, title?: string): Metadata {
  const record = shareRecords.find(r => r.id === id);
  if (!record) throw new Error("Unknown content metadata record.");
  // Preview links must use their own image routes before those routes reach Production.
  // Canonical URLs still identify Zack's public domain.
  const imageOrigin = process.env.VERCEL_ENV === "preview" && process.env.VERCEL_BRANCH_URL
    ? `https://${process.env.VERCEL_BRANCH_URL}`
    : site.url;
  const image = { url: new URL(`/share/${record.id}?v=geode-20261026`, imageOrigin).toString(), width: 1200, height: 630, alt: `${record.title} · ${site.name}` };
  return {
    title: title || record.title,
    description: record.description,
    alternates: { canonical: new URL(record.path, site.url).toString() },
    openGraph: { type: record.date ? "article" : "website", title: `${record.title} · ${site.name}`, description: record.description, url: record.path, siteName: site.name, images: [image], ...(record.date ? { publishedTime: record.date, authors: [site.name] } : {}) },
    twitter: { card: "summary_large_image", title: `${record.title} · ${site.name}`, description: record.description, images: [image] },
  };
}
