import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getNormalSite, normalSites } from "@/data/normalSites";
import { asset } from "@/lib/asset";

export const dynamicParams = false;

type SitePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return normalSites.map((site) => ({ slug: site.slug }));
}

export async function generateMetadata({
  params,
}: SitePageProps): Promise<Metadata> {
  const { slug } = await params;
  const site = getNormalSite(slug);
  if (!site) return { title: "Site not found" };
  return {
    title: site.name,
    description: site.intro,
  };
}

export default async function NormalSitePage({ params }: SitePageProps) {
  const { slug } = await params;
  const site = getNormalSite(slug);
  if (!site) notFound();

  return (
    <main
      className="normal_site"
      style={{
        ["--site-accent" as string]: site.accent,
        ["--site-paper" as string]: site.paper,
        ["--site-ink" as string]: site.ink,
      }}
    >
      <header className="normal_site_header">
        <strong>{site.name}</strong>
        <nav>
          <a href="#about">About</a>
          <a href="#details">Details</a>
          <a href="#visit">Visit</a>
        </nav>
      </header>

      <section className="normal_site_hero" id="about">
        <p className="normal_site_kicker">Local business</p>
        <h1>{site.tagline}</h1>
        <p>{site.intro}</p>
      </section>

      <section className="normal_site_grid" id="details">
        {site.sections.map((section) => (
          <article key={section.title}>
            <h2>{section.title}</h2>
            <ul>
              {section.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <section className="normal_site_visit" id="visit">
        <h2>Visit</h2>
        <p>{site.address}</p>
        <p>{site.hours}</p>
        <p>{site.phone}</p>
        <a href={asset("/")}>Back to portfolio</a>
      </section>
    </main>
  );
}
