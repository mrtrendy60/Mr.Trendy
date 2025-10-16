import { Header } from "@/components/Header";
import Script from "next/script";
import { getOrgJsonLd } from "@/lib/seo";
import { Reveal } from "@/components/Reveal";
import { Newsletter } from "@/components/Newsletter";
import { Instagram, Youtube, Mail } from "lucide-react";
import fs from "fs";
import path from "path";

function getDesignThumbs(category: "men" | "women" | "offers", limit = 6): string[] {
  const baseDir = path.join(process.cwd(), "public", "designs", category);
  try {
    const entries = fs.readdirSync(baseDir, { withFileTypes: true });
    return entries
      .filter((e) => e.isFile())
      .filter((e) => /(png|jpg|jpeg|webp|avif)$/i.test(e.name))
      .slice(0, limit)
      .map((e) => `/designs/${category}/${e.name}`);
  } catch {
    return [];
  }
}

function getWinterThumbs(limit = 6): string[] {
  const baseDir = path.join(process.cwd(), "public", "winter-outfits");
  try {
    const entries = fs.readdirSync(baseDir, { withFileTypes: true });
    return entries
      .filter((e) => e.isFile())
      .filter((e) => /(png|jpg|jpeg|webp|avif)$/i.test(e.name))
      .slice(0, limit)
      .map((e) => `/winter-outfits/${e.name}`);
  } catch {
    return [];
  }
}

export default function Home() {
  return (
    <div id="home" className="min-h-screen bg-background text-foreground">
      <Script id="org-jsonld" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(getOrgJsonLd()) }} />
      <Header />
      <main>
        {/* Hero */}
        <section className="relative overflow-hidden scroll-mt-20" id="home-section">
          <div className="mx-auto max-w-7xl px-6 py-24 sm:py-28 lg:py-32">
            <Reveal>
              <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight">
                <span>MR.</span>
                <span className="text-[#ff0054]">TRENDY</span>
              </h1>
            </Reveal>
            <Reveal delay={0.05}>
              <p className="mt-4 text-xl text-foreground/80">Wear Your Attitude.</p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-2 text-foreground/70 max-w-2xl">Explore the latest youth fashion, fresh fits, and bold styles.</p>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <a
                  href="https://www.flipkart.com/search?q=mr.trendy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-md bg-[#ff0054] px-6 py-3 font-medium hover:brightness-110 transition"
                >
                  Shop Now
                </a>
                <a
                  href="#collections"
                  className="inline-flex items-center justify-center rounded-md border border-black/10 dark:border-white/20 px-6 py-3 font-medium hover:bg-black/[0.04] dark:hover:bg-white/10 transition"
                >
                  Explore Collection
                </a>
              </div>
            </Reveal>
          </div>
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#4f46e5]/20 via-transparent to-transparent" />
        </section>

        {/* Collections */}
        <section id="collections" className="mx-auto max-w-7xl px-6 py-16 scroll-mt-20">
          <h2 className="text-2xl font-semibold">Collections</h2>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {(["men","women","offers"] as const).map((category, idx) => {
              const thumbs = getDesignThumbs(category, 6);
              const title = category[0].toUpperCase() + category.slice(1);
              const flipHref = category === "men"
                ? "https://www.flipkart.com/search?q=mr.trendy%20men"
                : category === "women"
                ? "https://www.flipkart.com/search?q=mr.trendy%20women"
                : "https://www.flipkart.com/search?q=mr.trendy%20offers";
              return (
                <Reveal key={category} delay={idx * 0.05}>
                  <a href={flipHref} target="_blank" rel="noopener noreferrer" className="group relative overflow-hidden rounded-xl border border-black/10 dark:border-white/10 bg-black/[0.04] dark:bg-white/5 hover:bg-black/[0.06] dark:hover:bg-white/[0.08] transition block">
                    <div className="p-6">
                      <h3 className="text-xl font-semibold">{title}</h3>
                      <p className="mt-2 text-foreground/70">Shop the latest {title.toLowerCase()} styles</p>
                      {thumbs.length > 0 && (
                        <div className="mt-4 grid grid-cols-3 gap-2">
                          {thumbs.slice(0,6).map((src) => (
                            <div key={src} className="aspect-square overflow-hidden rounded-md bg-black/5 dark:bg-white/10">
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img src={src} alt={`${title} design`} className="h-full w-full object-cover" loading="lazy" />
                            </div>
                          ))}
                        </div>
                      )}
                      <div className="mt-6 inline-flex rounded-md bg-black/10 dark:bg-white/10 px-4 py-2 text-sm hover:bg-black/20 dark:hover:bg-white/20">Shop Now →</div>
                    </div>
                  </a>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* Seasonal / Highlights */}
        <section id="trends" className="mx-auto max-w-7xl px-6 py-16 scroll-mt-20">
          <h2 className="text-2xl font-semibold">Seasonal Drops</h2>
          <div className="mt-8 grid md:grid-cols-2 gap-6">
            <Reveal>
              <a href="https://www.flipkart.com/search?q=mr.trendy%20winter" target="_blank" rel="noopener noreferrer" className="group relative overflow-hidden rounded-xl border border-black/10 dark:border-white/10 bg-black/[0.04] dark:bg-white/5 hover:bg-black/[0.06] dark:hover:bg-white/[0.08] transition p-8 block">
                <h3 className="text-xl font-semibold">Winter Street Drop</h3>
                <p className="mt-2 text-foreground/70">Limited-time highlight collection</p>
                {(() => {
                  const thumbs = getWinterThumbs(6);
                  return thumbs.length > 0 ? (
                    <div className="mt-4 grid grid-cols-3 gap-2">
                      {thumbs.map((src) => (
                        <div key={src} className="aspect-square overflow-hidden rounded-md bg-black/5 dark:bg-white/10">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={src} alt="Winter look" className="h-full w-full object-cover" loading="lazy" />
                        </div>
                      ))}
                    </div>
                  ) : null;
                })()}
                <div className="mt-6 inline-flex rounded-md bg-[#ff0054] px-4 py-2 text-sm hover:brightness-110">Shop Drop →</div>
              </a>
            </Reveal>
          </div>
        </section>

        {/* About */}
        <section id="about" className="mx-auto max-w-7xl px-6 py-16 scroll-mt-20">
          <h2 className="text-2xl font-semibold">About MR.TRENDY</h2>
          <p className="mt-4 text-foreground/70 max-w-3xl">MR.TRENDY is a youth-focused clothing brand built around confidence, attitude, and street-style energy.</p>
        </section>

        {/* Newsletter */}
        <Newsletter />
      </main>

      <footer className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-10 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="font-bold text-lg tracking-wide text-center lg:text-left">
            <span>MR.</span><span className="text-[#ff0054]">TRENDY</span>
            <span className="block lg:inline lg:ml-3 text-sm text-foreground/70 mt-1 lg:mt-0">Wear Your Attitude.</span>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <a href="#home" className="hover:text-[#ff0054] transition-colors">Home</a>
            <a href="#collections" className="hover:text-[#ff0054] transition-colors">Collections</a>
            <a href="#trends" className="hover:text-[#ff0054] transition-colors">Trends</a>
            <a href="#about" className="hover:text-[#ff0054] transition-colors">About</a>
          </div>
          <div className="flex flex-col items-center lg:items-end gap-3">
            <div className="flex items-center gap-4">
              <a 
                href="https://www.instagram.com/mr.trendy_store?igsh=MWU4bXBnaHdlZWM2Yg==" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="flex items-center gap-2 hover:text-[#ff0054] transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
                <span className="text-sm">Instagram</span>
              </a>
              <a 
                href="https://www.youtube.com/@MR.Trendy-Store" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="flex items-center gap-2 hover:text-[#ff0054] transition-colors"
                aria-label="YouTube"
              >
                <Youtube size={20} />
                <span className="text-sm">YouTube</span>
              </a>
            </div>
            <a 
              href="mailto:mrtrendy60@gmail.com" 
              className="flex items-center gap-2 text-sm hover:text-[#ff0054] transition-colors"
              aria-label="Email"
            >
              <Mail size={16} />
              <span>mrtrendy60@gmail.com</span>
            </a>
          </div>
        </div>
        <div className="text-center text-xs text-foreground/60 pb-8">
          © {new Date().getFullYear()} MR.TRENDY. All rights reserved.
          <br />
          Developed by <span className="text-[#ff0054]">Filtercrev</span>
        </div>
      </footer>
    </div>
  );
}
