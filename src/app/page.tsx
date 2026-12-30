import {
  FixtureCard,
  Hero,
  NewsCard,
  ResultCard,
  SampleNotice,
  SectionTitle,
} from "@/components/site-shell";
import { getHeroContentCached } from "@/lib/cms/sanity";
import { getOfficialDmbbData } from "@/lib/data/official-dmbb";

export const revalidate = 300;

export default async function Home() {
  const [data, heroContent] = await Promise.all([getOfficialDmbbData(), getHeroContentCached()]);
  return (
    <>
      {data.sample && <SampleNotice />}
      <Hero
        title={heroContent?.title ?? "Dublin Men's Basketball Board"}
        subtitle={
          heroContent?.subtitle ??
          "League, cup and representative basketball for affiliated clubs across the Dublin region."
        }
      />
      <section className="py-14">
        <div className="dmbb-container grid gap-10 lg:grid-cols-2">
          <div>
            <SectionTitle eyebrow={data.sample ? "Sample" : "Schedule"} title="Upcoming fixtures" />
            <div className="space-y-3">
              {!data.fixtures.length && <p className="text-brand-muted">There are no upcoming fixtures to show.</p>}
              {data.fixtures.slice(0, 4).map((fixture) => (
                <FixtureCard key={fixture.id} fixture={fixture} />
              ))}
            </div>
          </div>
          <div>
            <SectionTitle eyebrow={data.sample ? "Sample" : "Latest"} title="Recent results" />
            <div className="space-y-3">
              {!data.results.length && <p className="text-brand-muted">There are no recent results to show.</p>}
              {data.results.slice(0, 4).map((result) => (
                <ResultCard key={result.id} result={result} />
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="pb-14">
        <div className="dmbb-container">
          <SectionTitle eyebrow="From The Board" title="News & Announcements" />
          <div className="grid gap-4 md:grid-cols-2">
            {!data.news.length && <p className="text-brand-muted">There are no announcements to show.</p>}
            {data.news.slice(0, 2).map((item) => (
              <NewsCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
