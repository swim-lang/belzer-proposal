import { useEffect } from 'react'

const sections = [
  {
    number: '01',
    title: 'A complete public website',
    body: 'A redesigned, responsive experience across 13 core visitor pages and flows, from the homepage and service story to FAQs, service areas, shop, and getting started.',
  },
  {
    number: '02',
    title: 'A page for every local team',
    body: 'Ten individual franchise location pages, with local information and a clear path from the right service area to the right team.',
  },
  {
    number: '03',
    title: 'Booking that connects',
    body: 'A ZIP-based intake and scheduling flow that routes visitors to their local team and displays availability from each connected Calendly account.',
  },
  {
    number: '04',
    title: 'Tools behind the site',
    body: 'A custom administrative connection for managing franchise calendars and territories, built to support the way Hike Doggie actually operates.',
  },
  {
    number: '05',
    title: 'Content and discoverability',
    body: 'Design direction, page-level copywriting and editing, responsive development, plus SEO foundations such as page titles, descriptions, canonical URLs, social previews, and structured data.',
  },
]

export function HikeDoggieWebsiteOverview() {
  useEffect(() => {
    document.title = 'Hike Doggie Website | Project Overview — Anchovies'
  }, [])

  return (
    <main className="min-h-screen bg-[#f5f2e9] text-[#192c27]">
      <div className="mx-auto max-w-[1160px] px-6 pb-20 pt-8 sm:px-10 sm:pt-10 lg:px-12">
        <header className="flex items-center justify-between border-b border-[#192c27]/20 pb-6">
          <img src="/logos/anchovies-mark.svg" alt="Anchovies" className="h-5 w-auto" />
          <span className="text-[11px] uppercase tracking-[0.18em] text-[#53655b]">Project overview · November 2026</span>
        </header>

        <section className="grid gap-10 border-b border-[#192c27]/20 py-16 md:grid-cols-[1.4fr_0.6fr] md:gap-16 md:py-24">
          <div>
            <p className="mb-5 text-xs font-medium uppercase tracking-[0.2em] text-[#497a67]">Anchovies × Hike Doggie</p>
            <h1 className="font-serif text-[clamp(3.7rem,9vw,8rem)] leading-[0.88] tracking-[-0.055em]">
              A new home<br />for Hike <em>Doggie.</em>
            </h1>
          </div>
          <div className="flex flex-col justify-end gap-8">
            <p className="max-w-[335px] text-lg leading-[1.5] text-[#3d5148]">
              A new website built around Hike Doggie’s local teams, the dogs they care for, and a smoother path from first visit to first call.
            </p>
            <a href="https://hikedoggie.com/" target="_blank" rel="noreferrer" className="w-fit border-b border-[#192c27] pb-1 text-sm font-medium hover:text-[#497a67]">
              Explore the live website ↗
            </a>
          </div>
        </section>

        <section className="grid gap-7 border-b border-[#192c27]/20 py-12 sm:grid-cols-3">
          <div><p className="text-xs uppercase tracking-[0.16em] text-[#61746a]">Core visitor pages & flows</p><p className="mt-2 font-serif text-5xl">13</p></div>
          <div><p className="text-xs uppercase tracking-[0.16em] text-[#61746a]">Local franchise pages</p><p className="mt-2 font-serif text-5xl">10</p></div>
          <div><p className="text-xs uppercase tracking-[0.16em] text-[#61746a]">Custom scheduling & admin</p><p className="mt-2 font-serif text-5xl">1 system</p></div>
        </section>

        <section className="py-16 md:py-20">
          <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div><p className="mb-3 text-xs uppercase tracking-[0.2em] text-[#497a67]">What the rebuild includes</p><h2 className="font-serif text-5xl leading-none sm:text-6xl">More than a new look.</h2></div>
            <p className="max-w-64 text-sm leading-6 text-[#5a6b60]">A useful foundation for corporate, franchisees, and new customers.</p>
          </div>
          <div className="grid gap-px overflow-hidden border border-[#192c27]/15 bg-[#192c27]/15 md:grid-cols-2">
            {sections.map((item) => (
              <article key={item.number} className="bg-[#f5f2e9] p-7 sm:p-9">
                <span className="text-xs tracking-[0.15em] text-[#678c79]">{item.number}</span>
                <h3 className="mt-6 font-serif text-3xl leading-tight">{item.title}</h3>
                <p className="mt-4 max-w-[450px] text-[15px] leading-7 text-[#526158]">{item.body}</p>
              </article>
            ))}
            <article className="flex flex-col justify-between bg-[#dce8d7] p-7 sm:p-9">
              <span className="text-xs tracking-[0.15em] text-[#497a67]">THE RESULT</span>
              <p className="mt-12 font-serif text-3xl leading-tight">One coherent experience, from the first visit to the local booking.</p>
            </article>
          </div>
        </section>

        <section className="grid gap-8 border-t border-[#192c27]/20 py-14 md:grid-cols-[1fr_1fr] md:gap-20 md:py-20">
          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.2em] text-[#497a67]">Project investment</p>
            <p className="font-serif text-[clamp(4.5rem,10vw,8rem)] leading-none tracking-[-0.05em]">$10,000</p>
            <p className="mt-5 max-w-[390px] text-sm leading-6 text-[#526158]">A fixed price for the website rebuild and the scope described above.</p>
          </div>
          <div className="flex flex-col justify-center gap-5 text-[15px] leading-7 text-[#43554c]">
            <p>For perspective, Hike Doggie’s last paid website build was $3,800 in 2021. That covered a smaller responsive WordPress site, development, and light story and copy work. This rebuild reaches further across local pages, scheduling, administration, and SEO.</p>
            <p>We moved on the site before sitting down together to agree on a number. We wanted to get Hike Doggie onto a stronger foundation quickly, and we also want to be direct about the investment. If the timing presents a challenge, please tell us so we can talk it through.</p>
          </div>
        </section>

        <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-[#192c27]/20 pt-6 text-xs text-[#687a70]">
          <span>Anchovies · Built with care for Hike Doggie</span>
          <span>Prepared for project records · November 2026</span>
        </footer>
      </div>
    </main>
  )
}
