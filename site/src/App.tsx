import { useMemo } from "react";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Manifesto from "./components/Manifesto";
import PressStrip from "./components/PressStrip";
import Tableau from "./components/Tableau";
import HorizontalShowcase from "./components/HorizontalShowcase";
import Collection from "./components/Collection";
import SignaturePiece from "./components/SignaturePiece";
import Chapter from "./components/Chapter";
import Forms from "./components/Forms";
import Process from "./components/Process";
import Materials from "./components/Materials";
import Heritage from "./components/Heritage";
import Provenance from "./components/Provenance";
import Lookbook from "./components/Lookbook";
import PrivatePortal from "./components/PrivatePortal";
import Atelier from "./components/Atelier";
import Concierge from "./components/Concierge";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Cursor from "./components/Cursor";
import Loader from "./components/Loader";
import ScrollProgress from "./components/ScrollProgress";
import TimeBadge from "./components/TimeBadge";
import { useData } from "./hooks/useData";
import { useSmoothScroll } from "./hooks/useSmoothScroll";

export default function App() {
  const { data, error } = useData();
  useSmoothScroll();

  const signature = useMemo(() => {
    if (!data || data.posts.length === 0) return null;
    return [...data.posts].sort((a, b) => b.images.length - a.images.length)[0];
  }, [data]);

  if (error) {
    return (
      <div className="min-h-screen grid place-items-center text-white/60 px-8 text-center">
        <div>
          <div className="text-[11px] tracking-[0.4em] uppercase text-gold-300 mb-3">Loading error</div>
          <p>Could not load /content/data.json — {error}</p>
        </div>
      </div>
    );
  }

  if (!data || !signature) {
    return (
      <div className="min-h-screen grid place-items-center">
        <div className="text-center">
          <div className="font-display text-3xl gold-text">VI</div>
          <div className="mt-4 text-[10px] tracking-[0.4em] uppercase text-white/40 animate-pulse">
            Composing the atelier
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <Loader />
      <Cursor />
      <ScrollProgress />
      <TimeBadge />
      <Nav />
      <a href="#main" className="skip-link">Skip to content</a>
      <main id="main">
        <Hero data={data} />
        <Marquee />
        <PressStrip />
        <Manifesto />

        <Chapter
          numeral="I"
          title="The Hand"
          subtitle="A drawing made before a brief. A single joinery decision that takes a week."
        />

        <Tableau posts={data.posts} />

        <SignaturePiece post={signature} />

        <HorizontalShowcase posts={data.posts} />

        <Collection posts={data.posts} />

        <Chapter
          numeral="II"
          title="The Forms"
          subtitle="A small grammar of pieces — refined slowly, kept indefinitely."
        />

        <Forms />

        <Materials />

        <Chapter
          numeral="III"
          title="The Practice"
          subtitle="A bench of artisans, five quiet acts, and a guarantee that outlasts the household."
        />

        <Process />

        <Heritage />

        <Provenance />

        <Lookbook />

        <Atelier data={data} />

        <PrivatePortal />

        <Concierge />

        <Contact data={data} />
      </main>
      <Footer data={data} />
    </>
  );
}
