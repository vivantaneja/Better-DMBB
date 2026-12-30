import Image from "next/image";
import Link from "next/link";
import type { Competition, Fixture, NewsItem, StandingsRow } from "@/lib/schemas/dmbb";
type BracketRound = {
  label: string;
  matches: Fixture[];
};

/** Shown above the masthead on every page. Not dismissible by design. */
export function UnofficialBanner() {
  return (
    <div className="bg-amber-100 text-brand-navy">
      <div className="dmbb-container flex flex-wrap items-center justify-center gap-x-2 gap-y-1 py-2 text-center text-xs sm:text-sm">
        <span className="font-semibold">Unofficial fan-run site.</span>
        <span>Not affiliated with the Dublin Men&apos;s Basketball Board.</span>
        <a
          href="https://dmbb.ie"
          className="font-semibold underline underline-offset-2"
          rel="noopener noreferrer"
          target="_blank"
        >
          Official site: dmbb.ie
        </a>
      </div>
    </div>
  );
}

export function SiteHeader() {
  const nav = [
    { href: "/", label: "Home" },
    { href: "/news", label: "News" },
    { href: "/competitions", label: "Competitions" },
    { href: "/fixtures-results", label: "Fixtures", suffix: " & Results" },
  ];

  return (
    <>
      <UnofficialBanner />
      <header className="bg-brand-navy text-white">
        <div className="dmbb-container flex flex-wrap items-center justify-between gap-x-4 gap-y-3 py-4">
          <Link href="/" className="flex min-w-0 flex-1 items-center gap-2 sm:gap-3">
            <Image
              src="/dmbb-logo.png"
              width={54}
              height={54}
              alt="Dublin Men's Basketball Board logo"
              className="h-11 w-11 shrink-0 rounded-full sm:h-[54px] sm:w-[54px]"
            />
            <div className="min-w-0">
              <div className="text-xs font-semibold uppercase tracking-wider text-brand-cyan">
                Dublin Men&apos;s Basketball Board
              </div>
              <div className="text-xs font-medium text-white/80">Unofficial fan site</div>
            </div>
          </Link>
          <nav
            aria-label="Main"
            className="order-last flex w-full flex-wrap items-center justify-between gap-x-3 gap-y-1 text-sm font-medium lg:order-none lg:w-auto lg:gap-6"
          >
            {nav.map((item) => (
              <Link key={item.href} href={item.href} className="py-2 whitespace-nowrap hover:text-brand-cyan motion-safe:transition-colors">
                {item.label}{item.suffix && <span className="max-sm:sr-only">{item.suffix}</span>}
              </Link>
            ))}
          </nav>
          <Link
            href="/fixtures-results"
            className="hidden shrink-0 whitespace-nowrap rounded-xl bg-brand-cyan px-4 py-3 text-xs font-bold uppercase tracking-wide text-brand-navy lg:inline-flex"
          >
            This Week
          </Link>
        </div>
      </header>
    </>
  );
}

export function Hero({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <section className="dmbb-hero text-white">
      <div className="dmbb-container pt-10 pb-14 sm:py-20">
        <h1 className="max-w-3xl text-balance font-black uppercase leading-[0.98] tracking-tight">{title}</h1>
        <p className="mt-6 max-w-2xl text-pretty text-lg text-white/85">{subtitle}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/fixtures-results" className="dmbb-action bg-brand-cyan px-5 py-3 text-sm font-bold uppercase tracking-wide text-brand-navy">
            View Fixtures
          </Link>
          <Link href="/competitions" className="dmbb-action border border-white/50 px-5 py-3 text-sm font-bold uppercase tracking-wide">
            <span className="max-[360px]:sr-only">Standings &amp; </span>Competitions
          </Link>
        </div>
      </div>
    </section>
  );
}

export function SampleNotice() {
  return (
    <div role="status" className="bg-brand-navy text-white">
      <p className="dmbb-container py-3 text-sm font-medium">
        <strong>Sample data.</strong> The board feed is unavailable. Check with your club before travelling.
      </p>
    </div>
  );
}

export function SectionTitle({ eyebrow, title, page = false }: { eyebrow: string; title: string; page?: boolean }) {
  const Heading = page ? "h1" : "h2";
  return (
    <div className="mb-5">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-teal">{eyebrow}</p>
      <Heading className="mt-1 text-[clamp(1.5rem,8vw,2.25rem)] leading-tight font-black uppercase tracking-tight text-brand-navy">{title}</Heading>
    </div>
  );
}

export function FixtureCard({ fixture }: { fixture: Fixture }) {
  return (
    <article className="dmbb-card p-4">
      <p className="text-xs font-bold uppercase tracking-wider text-brand-muted">{fixture.division}</p>
      <h3 className="mt-2 text-lg font-semibold text-brand-navy">
        {fixture.homeTeam} <span className="text-brand-muted">vs</span> {fixture.awayTeam}
      </h3>
      <p className="mt-1 text-sm text-brand-muted">{fixture.venue}</p>
      <p className="mt-2 text-sm font-medium text-brand-navy">{new Date(fixture.tipOff).toLocaleString("en-IE", { timeZone: "Europe/Dublin", dateStyle: "medium", timeStyle: "short" })}</p>
    </article>
  );
}

export function ResultCard({ result }: { result: Fixture }) {
  return (
    <article className="dmbb-card p-4">
      <p className="text-xs font-bold uppercase tracking-wider text-brand-muted">{result.division}</p>
      <div className="mt-2 grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4">
        <h3 className="min-w-0 text-base font-semibold text-brand-navy">
          {result.homeTeam} <span className="text-brand-muted">vs</span> {result.awayTeam}
        </h3>
        <p className="shrink-0 whitespace-nowrap text-right text-xl font-black leading-none text-brand-navy">
          {result.homeScore ?? "-"} : {result.awayScore ?? "-"}
        </p>
      </div>
    </article>
  );
}

export function NewsCard({ item }: { item: NewsItem }) {
  return (
    <article className="dmbb-card p-6">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-teal">{item.category.replace("_", " ")}</p>
      <h3 className="mt-3 text-2xl sm:text-3xl font-black uppercase leading-tight text-brand-navy">{item.title}</h3>
      <p className="mt-3 text-brand-muted">{item.excerpt}</p>
    </article>
  );
}

export function CompetitionCard({ competition, compact = false }: { competition: Competition; compact?: boolean }) {
  const isGenericDescription =
    /sourced from official dmbb\.ie|official dmbb competition data/i.test(
      competition.description,
    );

  return (
    <Link href={`/competitions/${competition.id}`} className="block">
      <article className={`dmbb-card motion-safe:transition-transform motion-safe:hover:-translate-y-0.5 ${compact ? "p-3.5" : "p-6"}`}>
        <p className={`font-bold uppercase text-brand-teal ${compact ? "text-[10px] tracking-[0.18em]" : "text-xs tracking-[0.2em]"}`}>
          {competition.tier}
        </p>
        <h3 className={`font-black uppercase text-brand-navy ${compact ? "mt-2 text-lg leading-tight" : "mt-3 text-2xl sm:text-3xl"}`}>
          {competition.name}
        </h3>
        {!compact && !isGenericDescription && <p className="mt-3 text-brand-muted">{competition.description}</p>}
      </article>
    </Link>
  );
}

export function StandingsTable({ rows }: { rows: StandingsRow[] }) {
  if (!rows.length) return <p className="text-brand-muted">Standings are unavailable for this competition.</p>;
  return (
    <div className="dmbb-card overflow-hidden">
      <table className="dmbb-table w-full text-left text-sm tabular-nums">
        <caption className="sr-only">Competition standings</caption>
        <thead className="bg-brand-navy text-white">
          <tr>
            <th scope="col" aria-label="Team" className="px-4 py-3">Team</th>
            <th scope="col" aria-label="Games played" className="px-4 py-3">P</th>
            <th scope="col" aria-label="Wins" className="px-4 py-3">W</th>
            <th scope="col" aria-label="Losses" className="px-4 py-3">L</th>
            <th scope="col" aria-label="Points" className="px-4 py-3">Pts</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={`${row.competitionId}-${row.team}`} className="even:bg-background">
              <th scope="row" className="px-4 py-3 font-medium">{row.team}</th>
              <td className="px-4 py-3">{row.played}</td>
              <td className="px-4 py-3">{row.won}</td>
              <td className="px-4 py-3">{row.lost}</td>
              <td className="px-4 py-3 font-semibold">{row.points}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function TournamentBracket({ rounds }: { rounds: BracketRound[] }) {
  const renderMatchCard = (match: Fixture) => (
    <article key={match.id} className="dmbb-card p-4">
      <p className="text-xs uppercase tracking-wider text-brand-muted">
        {new Date(match.tipOff).toLocaleDateString()}
      </p>
      <div className="mt-2 space-y-2">
        <div className="flex items-center justify-between gap-3">
          <span className="font-semibold text-brand-navy">{match.homeTeam}</span>
          <span className="shrink-0 text-lg font-black tabular-nums text-brand-navy">
            {match.homeScore ?? "-"}
          </span>
        </div>
        <div className="flex items-center justify-between gap-3">
          <span className="font-semibold text-brand-navy">{match.awayTeam}</span>
          <span className="shrink-0 text-lg font-black tabular-nums text-brand-navy">
            {match.awayScore ?? "-"}
          </span>
        </div>
      </div>
      <p className="mt-3 text-xs text-brand-muted">{match.venue}</p>
    </article>
  );

  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,16rem),1fr))] items-center gap-5">
      {rounds.map((round) => (
        <section key={round.label} className="space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-brand-teal">
            {round.label}
          </h4>
          <div className="space-y-3">
            {round.matches.map((match) => renderMatchCard(match))}
          </div>
        </section>
      ))}
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-16 bg-brand-navy py-10 text-sm text-slate-200">
      <div className="dmbb-container flex flex-wrap items-center justify-between gap-3">
        <p>
          Unofficial fan-run site. Not affiliated with, endorsed by, or connected to the Dublin
          Men&apos;s Basketball Board.
        </p>
        <p>
          Official site and data source:{" "}
          <a href="https://dmbb.ie" className="underline underline-offset-2" rel="noopener noreferrer" target="_blank">
            dmbb.ie
          </a>
        </p>
      </div>
    </footer>
  );
}
