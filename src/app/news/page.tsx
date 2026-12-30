import { NewsCard, SampleNotice, SectionTitle } from "@/components/site-shell";
import { getOfficialDmbbData } from "@/lib/data/official-dmbb";

export const metadata = {
  title: "News | Dublin Men's Basketball Board",
};

export const revalidate = 300;

export default async function NewsPage() {
  const data = await getOfficialDmbbData();
  return (
    <>
      {data.sample && <SampleNotice />}
      <section className="py-14">
        <div className="dmbb-container">
          <SectionTitle page eyebrow="From The Board" title="News & Announcements" />
          {!data.news.length && <p className="text-brand-muted">There are no announcements to show.</p>}
          <div className="space-y-4">
            {data.news.map((item) => (
              <NewsCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
