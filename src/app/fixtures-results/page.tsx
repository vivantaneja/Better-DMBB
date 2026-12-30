import { FixtureCard, ResultCard, SampleNotice, SectionTitle } from "@/components/site-shell";
import { getOfficialDmbbData } from "@/lib/data/official-dmbb";

export const metadata = {
  title: "Fixtures & Results | Dublin Men's Basketball Board",
};

export const revalidate = 300;

export default async function FixturesResultsPage() {
  const data = await getOfficialDmbbData();
  return (
    <>
      {data.sample && <SampleNotice />}
      <section className="py-14">
        <h1 className="sr-only">Fixtures and results</h1>
        <div className="dmbb-container grid gap-10 lg:grid-cols-2">
          <div>
            <SectionTitle eyebrow={data.sample ? "Sample" : "Schedule"} title="Upcoming fixtures" />
            <div className="space-y-3">
              {!data.fixtures.length && <p className="text-brand-muted">There are no upcoming fixtures to show.</p>}
              {data.fixtures.map((fixture) => (
                <FixtureCard key={fixture.id} fixture={fixture} />
              ))}
            </div>
          </div>
          <div>
            <SectionTitle eyebrow={data.sample ? "Sample" : "Latest"} title="Recent results" />
            <div className="space-y-3">
              {!data.results.length && <p className="text-brand-muted">There are no recent results to show.</p>}
              {data.results.map((result) => (
                <ResultCard key={result.id} result={result} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
