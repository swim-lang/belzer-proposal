import { useEffect } from 'react'

const sections = [
  {
    number: '01',
    title: 'A new public website',
    body: 'A custom, responsive site beyond the old WordPress build: 11 core pages, a dedicated Get Started entry, and supporting intake flows, with design and copy that guide people toward their local team.',
  },
  {
    number: '02',
    title: 'A page for every local team',
    body: 'Ten individual franchise location pages that connect local information, coverage, and pricing to the right team instead of treating every visitor as one national lead.',
  },
  {
    number: '03',
    title: 'Coverage and booking',
    body: 'A ZIP-based intake flow matches visitors to a territory, shows local availability from connected Calendly accounts, and records a confirmed website booking against the lead.',
  },
  {
    number: '04',
    title: 'A working team backend',
    body: 'A location-aware workspace for corporate and owners: territory and calendar management, leads, appointment status, follow-up notes and dates, plus exportable records.',
  },
  {
    number: '05',
    title: 'Content and discoverability',
    body: 'Page-level copywriting and editing, search metadata, canonical URLs, social previews, structured data, and a clearer distinction between national and local content.',
  },
]

const audit = [
  {
    area: 'Site architecture',
    status: 'Live',
    detail: 'A custom website replaces the old WordPress front end. It brings the national story, service information, getting-started flow, and ten location pages into one responsive system.',
    check: 'All 179 URLs in the live sitemap returned successfully; seven additional intake and booking routes were also checked.',
  },
  {
    area: 'Content footprint',
    status: 'Live',
    detail: 'The public site also serves 119 dog-blog articles, 27 product detail pages, existing franchise-sales pages, and policy pages alongside the redesigned customer journey.',
    check: 'These are live routes in the published sitemap; the article and product counts are not a claim that each was newly written.',
  },
  {
    area: 'Territories and intake',
    status: 'Live',
    detail: 'The ZIP checker resolves coverage and local pricing. Submitted email, ZIP, source page, and matched location are saved before booking; outside-area interest is retained separately.',
    check: 'Intake saving was checked independently of analytics consent.',
  },
  {
    area: 'Calendly scheduling',
    status: 'Bookings live',
    detail: 'Separate location calendar connections supply availability inside the site. Confirmed bookings made through the website are attached to the lead record.',
    check: 'Older or direct-Calendly bookings, cancellations, and reschedules are not synced yet; the existing connections do not currently permit appointment-history access.',
  },
  {
    area: 'Team workspace',
    status: 'Rolling out',
    detail: 'Corporate can manage territories and connections. Owners can work from location-scoped lead records with follow-up status, notes, dates, appointment indicators, and CSV export.',
    check: 'Lead saving, mobile layout, filters, and location permissions were tested.',
  },
  {
    area: 'Search and measurement',
    status: 'Live',
    detail: 'Search titles, descriptions, canonical links, social previews, and structured data support discovery. Corporate GA4 tracks hiking-specific ZIP, inquiry, and booking steps with location context.',
    check: 'Metadata and schema were checked across eight page types; a live ZIP event reached GA4. Conversion outcomes still need follow-through data.',
  },
  {
    area: 'Privacy and usability',
    status: 'Live',
    detail: 'The public site includes analytics choice, an accessibility statement, reduced-motion and higher-contrast preferences, and phone-friendly layouts.',
    check: 'The accessibility and privacy controls were tested on the live homepage. Booking and saved inquiries do not depend on opting into analytics.',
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
          <span className="text-[11px] uppercase tracking-[0.18em] text-[#53655b]">Website delivery review · December 2026</span>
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
          <div><p className="text-xs uppercase tracking-[0.16em] text-[#61746a]">Core pages & Get Started</p><p className="mt-2 font-serif text-5xl">12</p></div>
          <div><p className="text-xs uppercase tracking-[0.16em] text-[#61746a]">Local franchise pages</p><p className="mt-2 font-serif text-5xl">10</p></div>
          <div><p className="text-xs uppercase tracking-[0.16em] text-[#61746a]">Live sitemap URLs</p><p className="mt-2 font-serif text-5xl">179</p></div>
        </section>

        <section className="py-16 md:py-20">
          <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div><p className="mb-3 text-xs uppercase tracking-[0.2em] text-[#497a67]">What the rebuild includes</p><h2 className="font-serif text-5xl leading-none sm:text-6xl">More than a new look.</h2></div>
            <p className="max-w-64 text-sm leading-6 text-[#5a6b60]">What’s live today, with the next owner-facing phase below.</p>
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

        <section className="border-t border-[#192c27]/20 py-16 md:py-20" aria-labelledby="technical-audit-title">
          <div className="mb-10 grid gap-6 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
            <div>
              <p className="mb-3 text-xs uppercase tracking-[0.2em] text-[#497a67]">Technical delivery audit</p>
              <h2 id="technical-audit-title" className="font-serif text-5xl leading-none sm:text-6xl">Under the hood.</h2>
            </div>
            <p className="max-w-[590px] self-end text-base leading-7 text-[#526158]">
              The rebuild connects the public site to territory data, individual calendars, a team workspace, and measurement. Here is what each part does and where the rollout stands as of December 1.
            </p>
          </div>
          <div className="bg-[#20382e] px-6 pb-4 pt-8 text-[#f5f2e9] sm:px-9 sm:pt-9">
            <div className="hidden grid-cols-[190px_minmax(0,1fr)_250px] gap-8 pb-4 text-xs uppercase tracking-[0.16em] text-[#b9ccb9] md:grid">
              <span>System</span><span>What was built</span><span>Delivery check</span>
            </div>
            {audit.map((item) => (
              <article key={item.area} className="grid gap-5 border-t border-[#e7eee5]/25 py-7 first:border-t-0 md:grid-cols-[190px_minmax(0,1fr)_250px] md:gap-8 md:py-8">
                <div>
                  <p className="font-serif text-2xl leading-tight">{item.area}</p>
                  <span className="mt-3 inline-flex w-fit items-center whitespace-nowrap rounded-full border border-[#b9ccb9]/45 px-3 py-1 text-[11px] uppercase tracking-[0.08em] text-[#cfe3ce]">{item.status}</span>
                </div>
                <p className="text-[15px] leading-7 text-[#edf2e9]">{item.detail}</p>
                <p className="border-l border-[#b9ccb9]/40 pl-4 text-sm leading-6 text-[#c5d4c4]">{item.check}</p>
              </article>
            ))}
          </div>
          <div className="mt-6 grid gap-6 border border-[#192c27]/15 bg-[#e7eee4] p-7 sm:p-9 md:grid-cols-[0.75fr_1.25fr] md:gap-12">
            <p className="text-xs uppercase tracking-[0.16em] text-[#497a67]">Included in the remaining rollout</p>
            <p className="text-[15px] leading-7 text-[#43554c]">
              Final calendar checks, appointment-history access review, franchisee access and training, and support as each team starts using the workspace. The further franchisee-facing website and backend expansion is included in the price and will be built when Hike Doggie is ready for that phase.
            </p>
          </div>
        </section>

        <section className="grid gap-8 border-t border-[#192c27]/20 py-14 md:grid-cols-[1fr_1fr] md:gap-20 md:py-20">
          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.2em] text-[#497a67]">How I’m looking at the price</p>
            <p className="font-serif text-[clamp(4.5rem,10vw,8rem)] leading-none tracking-[-0.05em]">$9,500</p>
            <p className="mt-5 max-w-[390px] text-sm leading-6 text-[#526158]">One fixed price for the website, the future franchisee side, backend training, and rollout support described above.</p>
          </div>
          <div className="flex flex-col justify-center gap-5 text-[15px] leading-7 text-[#43554c]">
            <p>The last Hike Doggie website we did together was $3,800 in 2021, nearly six years ago. That was a much smaller responsive WordPress build. This one goes much further: more pages for customers and local teams, custom scheduling and administration, copy and SEO work, plus the franchisee side when you’re ready for it.</p>
            <p>I believe $9,500 is a fair Hike Doggie price for all of that, with a lot more being built for the difference. At the same time, I know I should have talked with you about the number sooner. What matters most to me is that this helps Hike Doggie succeed. If the timing is difficult, please tell me and we’ll talk it through.</p>
          </div>
        </section>

        <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-[#192c27]/20 pt-6 text-xs text-[#687a70]">
          <span>Anchovies · Built with care for Hike Doggie</span>
          <span>Prepared for project records · December 2026</span>
        </footer>
      </div>
    </main>
  )
}
