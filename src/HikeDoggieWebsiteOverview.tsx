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
    title: 'Tools for the whole team',
    body: 'A custom backend for corporate to manage territories and calendar connections, with access and training for the people who will use it.',
  },
  {
    number: '05',
    title: 'The franchisee side, when you’re ready',
    body: 'The next phase of the franchisee-facing website and backend is included in this price. We can build it out when Hike Doggie is ready to put those tools in each owner’s hands.',
  },
  {
    number: '06',
    title: 'Content and discoverability',
    body: 'Design direction, page-level copywriting and editing, responsive development, plus SEO foundations such as page titles, descriptions, canonical URLs, social previews, and structured data.',
  },
  {
    number: '07',
    title: 'Rollout and support',
    body: 'Help getting corporate and franchisees into their tools, walking everyone through how they work, and supporting the team as the new site and backend roll out.',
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

        <section className="grid gap-7 border-b border-[#192c27]/20 py-12 md:grid-cols-[0.45fr_1fr] md:gap-20 md:py-16">
          <p className="text-xs uppercase tracking-[0.2em] text-[#497a67]">A note from Sean</p>
          <p className="max-w-[760px] font-serif text-2xl leading-[1.45] text-[#30483b] sm:text-3xl">
            I jumped into this rebuild before we sat down and talked about price. That’s on me. I could see where the old site was holding Hike Doggie back, and I wanted to get you onto something stronger. So I want to show you what we’ve built, what I’m including next, and how I’m thinking about the investment.
          </p>
        </section>

        <section className="grid gap-7 border-b border-[#192c27]/20 py-12 sm:grid-cols-3">
          <div><p className="text-xs uppercase tracking-[0.16em] text-[#61746a]">Core visitor pages & flows</p><p className="mt-2 font-serif text-5xl">13</p></div>
          <div><p className="text-xs uppercase tracking-[0.16em] text-[#61746a]">Local franchise pages</p><p className="mt-2 font-serif text-5xl">10</p></div>
          <div><p className="text-xs uppercase tracking-[0.16em] text-[#61746a]">Custom scheduling & admin</p><p className="mt-2 font-serif text-5xl">1 system</p></div>
        </section>

        <section className="py-16 md:py-20">
          <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div><p className="mb-3 text-xs uppercase tracking-[0.2em] text-[#497a67]">What the rebuild includes</p><h2 className="font-serif text-5xl leading-none sm:text-6xl">More than a new look.</h2></div>
            <p className="max-w-64 text-sm leading-6 text-[#5a6b60]">What’s live today, and the franchisee tools still to come.</p>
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
              <p className="mt-12 font-serif text-3xl leading-tight">One connected experience for customers, corporate, and every local team.</p>
            </article>
          </div>
        </section>

        <section className="grid gap-8 border-t border-[#192c27]/20 py-14 md:grid-cols-[1fr_1fr] md:gap-20 md:py-20">
          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.2em] text-[#497a67]">How I’m looking at the price</p>
            <p className="font-serif text-[clamp(4.5rem,10vw,8rem)] leading-none tracking-[-0.05em]">$10,000</p>
            <p className="mt-5 max-w-[390px] text-sm leading-6 text-[#526158]">One fixed price for the website, the future franchisee side, backend training, and rollout support described above.</p>
          </div>
          <div className="flex flex-col justify-center gap-5 text-[15px] leading-7 text-[#43554c]">
            <p>The last Hike Doggie website we did together was $3,800 in 2021, nearly six years ago. That was a much smaller responsive WordPress build. This one goes much further: more pages for customers and local teams, custom scheduling and administration, copy and SEO work, plus the franchisee side when you’re ready for it.</p>
            <p>I believe $10,000 is a fair Hike Doggie price for all of that, with a lot more being built for the difference. At the same time, I know I should have talked with you about the number sooner. What matters most to me is that this helps Hike Doggie succeed. If the timing is difficult, please tell me and we’ll talk it through.</p>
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
