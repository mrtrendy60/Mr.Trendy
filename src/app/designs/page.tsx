import fs from "fs";
import path from "path";
import Image from "next/image";
import { Header } from "@/components/Header";
import { Reveal } from "@/components/Reveal";

type CategoryKey = "men" | "women" | "offers";

function getImagesFor(category: CategoryKey): string[] {
  const baseDir = path.join(process.cwd(), "public", "designs", category);
  try {
    const entries = fs.readdirSync(baseDir, { withFileTypes: true });
    return entries
      .filter((e) => e.isFile())
      .filter((e) => /(png|jpg|jpeg|webp|avif)$/i.test(e.name))
      .map((e) => `/designs/${category}/${e.name}`);
  } catch {
    return [];
  }
}

export default function DesignsPage() {
  const men = getImagesFor("men");
  const women = getImagesFor("women");
  const offers = getImagesFor("offers");

  const sections: { key: CategoryKey; title: string; items: string[] }[] = [
    { key: "men", title: "Men", items: men },
    { key: "women", title: "Women", items: women },
    { key: "offers", title: "Offers", items: offers },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="mx-auto max-w-7xl px-6 py-12">
        <Reveal>
          <h1 className="text-3xl font-bold">Designs</h1>
        </Reveal>
        <p className="mt-2 text-foreground/70">Assets are auto-loaded from <code className="px-1 py-0.5 rounded bg-black/5 dark:bg-white/10">public/designs/&lt;category&gt;</code>.</p>

        {sections.map((section, idx) => (
          <section key={section.key} className="mt-10">
            <Reveal delay={idx * 0.05}>
              <h2 className="text-2xl font-semibold">{section.title}</h2>
            </Reveal>
            {section.items.length === 0 ? (
              <p className="mt-3 text-sm text-foreground/60">No images found in <code className="px-1 py-0.5 rounded bg-black/5 dark:bg-white/10">public/designs/{section.key}</code>.</p>
            ) : (
              <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {section.items.map((src, i) => (
                  <Reveal key={src} delay={(i % 5) * 0.04}>
                    <div className="overflow-hidden rounded-lg border border-black/10 dark:border-white/10 bg-black/[0.04] dark:bg-white/5">
                      <Image
                        src={src}
                        alt={`${section.title} design ${i + 1}`}
                        width={640}
                        height={800}
                        className="h-48 w-full object-cover transition duration-300 hover:scale-[1.03]"
                        loading="lazy"
                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                      />
                    </div>
                  </Reveal>
                ))}
              </div>
            )}
          </section>
        ))}
      </main>
    </div>
  );
}

