import type { SiteData } from "../types";

export default function Footer({ data }: { data: SiteData }) {
  return (
    <footer className="relative border-t border-white/8 pt-20 pb-10 overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-300/40 to-transparent" />
      <div className="aurora opacity-15" />

      <div className="relative mx-auto max-w-[1500px] px-6 md:px-10">
        <div className="grid md:grid-cols-12 gap-10 md:gap-12">
          <div className="md:col-span-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full border border-gold-300/40 grid place-items-center font-display text-gold-200 text-sm tracking-widest">
                VI
              </div>
              <div className="leading-none">
                <div className="font-display text-[12px] tracking-[0.35em] text-white/90">
                  VI&nbsp;FURNITURE
                </div>
                <div className="text-[10px] tracking-[0.4em] text-gold-300/70 mt-1">Atelier · Est. 2021</div>
              </div>
            </div>
            <p className="mt-6 font-serif italic text-white/55 text-sm leading-relaxed max-w-xs">
              An atelier of heirloom-grade furniture. Each piece composed by hand, in Beirut, for a small audience.
            </p>

            <div className="mt-8">
              <div className="text-[10px] tracking-[0.4em] uppercase text-white/40 mb-3">
                Receive correspondence
              </div>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const t = e.currentTarget as HTMLFormElement;
                  (t.elements.namedItem("email") as HTMLInputElement).value = "";
                }}
                className="flex items-center gap-3 border-b border-white/15 focus-within:border-gold-300 transition"
              >
                <input
                  name="email"
                  type="email"
                  placeholder="your address"
                  className="bg-transparent flex-1 text-white py-2 text-sm outline-none placeholder:text-white/30"
                />
                <button
                  type="submit"
                  className="text-[10px] tracking-[0.3em] uppercase text-gold-300 hover:text-white transition"
                >
                  Sign
                </button>
              </form>
            </div>
          </div>

          <Col title="Atelier" links={[
            ["Collection", "#collection"],
            ["Materials", "#materials"],
            ["Forms", "#forms"],
            ["Process", "#process"],
            ["Heritage", "#heritage"],
          ]} />

          <Col title="House" links={[
            ["Provenance & Legacy", "#provenance"],
            ["Lookbook · Volumes", "#lookbook"],
            ["Private Portal", "#portal"],
            ["Concierge", "#concierge"],
          ]} />

          <div className="md:col-span-3">
            <div className="text-[10px] tracking-[0.35em] uppercase text-gold-300/70 mb-4">Visit</div>
            <address className="not-italic text-sm text-white/65 font-light leading-relaxed">
              VI Atelier
              <br />
              Sin El Fil, Beirut
              <br />
              <span className="text-white/40">By appointment only</span>
            </address>
            <a
              href={`https://instagram.com/${data.profile.username}`}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-3 text-[11px] tracking-[0.3em] uppercase text-white/80 hover:text-white fancy-link"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
              </svg>
              @{data.profile.username}
              {data.profile.is_verified && <span className="text-gold-300">·</span>}
            </a>
          </div>
        </div>

        <div className="hairline my-12" />

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-[10px] tracking-[0.3em] uppercase text-white/35">
          <div>© {new Date().getFullYear()} VI Furniture · Composed in Beirut</div>
          <div className="flex items-center gap-6">
            <span>Made to order</span>
            <span>·</span>
            <span>Numbered editions</span>
            <span>·</span>
            <span>Lifetime aftercare</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function Col({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div className="md:col-span-2">
      <div className="text-[10px] tracking-[0.35em] uppercase text-gold-300/70 mb-4">{title}</div>
      <ul className="space-y-2.5">
        {links.map(([label, href]) => (
          <li key={label}>
            <a href={href} className="text-sm text-white/65 hover:text-white transition fancy-link">
              {label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
