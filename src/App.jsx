import React from "react";

export default function App() {
  return (
    <div className="min-h-screen w-full bg-[#0b0b07] text-[#f5f5f5] overflow-x-overflow">
      {/* STICKY NAV */}
      <div className="sticky top-0 z-50 w-full bg-[#0b0b07]/80 backdrop-blur-md border-b border-[#fff]/10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="font-display text-[#fff] text-1.4rem tracking-0.04 font-700">Stretch Health</span>
            <span className="text-[#fff]/50 text-0.7rem uppercase tracking-0.2em border-t border-b border-[#fff]/20 px-2 py-0.5">Studio</span>
          </div>
          <nav className="hidden md:flex flex gap-8 text-0.8rem uppercase tracking-0.18em text-[#fff]/70">
            <span>Classes</span>
            <span>Philosophy</span>
            <span>Gallery</span>
            <span>Voice</span>
            <span>Book</span>
          </nav>
        </div>
      </div>

      {/* HERO */}
      <section className="relative w-full h-[88vh] overflow-hidden">
        <video
          autoplay
          muted
          loop
          playsinline
          poster="https://echols.ai/api/stock?type=photo&q=yoga&i=0"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
        >
          <source src="https://echols.ai/api/stock?type=video&q=yoga" type="video/mp4" />
        </video>
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "linear-gradient(rgba(0,0,0,.42), rgba(0,0,0,.72))",
          }}
        />
        <div className="relative h-full flex flex-col justify-center items-center px-6 max-w-6xl mx-auto text-center">
          <span className="text-[#fff]/70 text-0.8rem uppercase tracking-0.3em mb-6">Yoga Studio · est. 2018</span>
          <h1
            className="font-display text-[#fff] font-700 leading-1.05 tracking--0.02"
            style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}
          >
            Move with intention,<br />breathe with the room.
          </h1>
          <p className="mt-6 max-w-2xl text-[#fff]/80 text-1.1rem leading-1.6 font-light">
            Stretch Health is a practice studio in the old mill district — light-filled, quiet, and built around the
            idea that the body remembers what the mind forgets.
          </p>
          <div className="mt-8 flex gap-4">
            <button className="bg-[#fff] text-[#0b0b07] px-6 py-3 rounded-full text-0.8rem uppercase tracking-0.2em font-700 transition-all duration-200 hover:scale-1.04 hover:opacity-90">
              Book a session
            </button>
            <button className="border border-[#fff]/40 text-[#fff] px-6 py-3 rounded-full text-0.8rem uppercase tracking-0.2em transition-all duration-200 hover:bg-[#fff]/10">
              See the classes
            </button>
          </div>
        </div>
      </section>

      {/* INTRO / ABOUT — photo beside text */}
      <section className="relative w-full py-24 bg-[#0b0b07]">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <img
            src="https://echols.ai/api/stock?type=photo&q=yoga&i=1&orient=portrait"
            alt="Studio light through arched windows"
            className="w-full h-[60vh] object-cover rounded-2xl shadow-2xl"
          />
          <div className="flex flex-col gap-6">
            <span className="text-[#fff]/60 text-0.8rem uppercase tracking-0.3em">The room itself</span>
            <h2 className="font-display text-[#fff] font-600 leading-1.1" style={{ fontSize: "clamp(1.8rem, 3.5vw, 3rem)" }}>
              We built the studio before we built the brand.
            </h2>
            <p className="text-[#fff]/80 text-1.05rem leading-1.7 font-light max-w-prose">
              The floor is sprung maple, the windows face east, and the first class of the morning starts when the light
              crosses the seam. Stretch Health began as a room a few friends could trust — then became a place people
              come to slow down on purpose.
            </p>
            <p className="text-[#fff]/80 text-1.05rem leading-1.7 font-light max-w-prose">
              No performance metrics, no leaderboard. We teach breath, then alignment, then ease — in that order.
            </p>
            <div className="mt-4 flex gap-8 text-[#fff]/60 text-0.8rem uppercase tracking-0.2em">
              <span>3 instructors</span>
              <span>4 daily classes</span>
              <span>1 quiet room</span>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES / CLASSES GRID */}
      <section className="relative w-full py-24 bg-[#0b0b07]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-[#fff]/60 text-0.8rem uppercase tracking-0.3em">Classes we run</span>
            <h2 className="font-display text-[#fff] font-600 mt-3" style={{ fontSize: "clamp(1.8rem, 3.5vw, 3rem)" }}>
              Six sessions a day, one breath at a time.
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { t: "Dawn Breath", d: "5:45 AM · slow rise, guided inhale, no talking.", i: 2 },
              { t: "Slow Stretch", d: "9:00 AM · long-hold positions, floor work, low light.", i: 3 },
              { t: "Midday Flow", d: "12:30 PM · continuous movement, no pauses, no poses.", i: 4 },
              { t: "Anchor Hold", d: "3:15 PM · stillness training, held silence.", i: 5 },
              { t: "Evening Unwind", d: "6:30 PM · full-body lengthen, dim lamps, low voices.", i: 6 },
              { t: "Night Breath", d: "8:45 PM · one exhale, shared, then home.", i: 7 },
            ].map((c) => (
              <div
                key={c.t}
                className="bg-[#0b0b07] border border-[#fff]/15 rounded-2xl p-6 transition-all duration-200 hover:translate-y--4 hover:bg-[#fff]/5"
              >
                <img
                  src={`https://echols.ai/api/stock?type=photo&q=yoga&i=${c.i}&orient=portrait`}
                  alt={c.t}
                  className="w-full h-32 object-cover rounded-xl mb-4"
                />
                <h3 className="font-display text-[#fff] text-1.5rem font-600">{c.t}</h3>
                <p className="text-[#fff]/70 text-0.95rem mt-2 font-light leading-1.6">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* IMAGE GALLERY */}
      <section className="relative w-full py-24 bg-[#0b0b07]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-[#fff]/60 text-0.8rem uppercase tracking-0.3em">The room, in moments</span>
            <h2 className="font-display text-[#fff] font-600 mt-3" style={{ fontSize: "clamp(1.8rem, 3.5vw, 3rem)" }}>
              Light, hands, and the floor.
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[8, 9, 10, 11, 12, 13].map((n, idx) => (
              <img
                key={n}
                src={`https://echols.ai/api/stock?type=photo&q=yoga&i=${n}${idx % 2 ? "&orient=portrait" : ""}`}
                alt={`Studio moment ${idx + 1}`}
                className="w-full h-48 object-cover rounded-xl shadow-xl transition-all duration-200 hover:scale-1.03"
              />
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS / STATS */}
      <section className="relative w-full py-24 bg-[#0b0b07]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-[#fff]/60 text-0.8rem uppercase tracking-0.3em">From the room</span>
            <h2 className="font-display text-[#fff] font-600 mt-3" style={{ fontSize: "clamp(1.8rem, 3.5vw, 3rem)" }}>
              What people carry out the door.
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8 mt-8">
            {[
              { q: "I came in wired. I left certain.", a: "— Maren, 14 months in", i: 14 },
              { q: "They never told me to relax. They just made it the only option.", a: "— Theo, regular", i: 15 },
              { q: "The room holds the practice. We just show up.", a: "— Instructor Wren", i: 16 },
            ].map((t) => (
              <div key={t.q} className="flex flex-col gap-4">
                <img
                  src={`https://echols.ai/api/stock?type=photo&q=yoga&i=${t.i}&orient=portrait`}
                  alt={t.a}
                  className="w-16 h-16 object-cover rounded-full"
                />
                <p className="font-display text-[#fff] text-1.4rem font-600 leading-1.4">"{t.q}"</p>
                <span className="text-[#fff]/60 text-0.8rem uppercase tracking-0.2em">{t.a}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BAND */}
      <section className="relative w-full py-24 bg-[#0b0b07]">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <span className="text-[#fff]/60 text-0.8rem uppercase tracking-0.3em">Come through</span>
          <h2 className="font-display text-[#fff] font-700 mt-3" style={{ fontSize: "clamp(2rem, 4.5vw, 3.5rem)" }}>
            There's a mat here with your name on it.
          </h2>
          <p className="mt-6 text-[#fff]/80 text-1.1rem font-light max-w-2xl mx-auto">
            Bring your shoulders, bring your jaw, bring whatever year you're carrying. Leave with a longer breath.
          </p>
          <button className="mt-8 bg-[#fff] text-[#0b0b07] px-8 py-4 rounded-full text-0.9rem uppercase tracking-0.2em font-700 transition-all duration-200 hover:scale-1.04">
            Reserve a session
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="w-full py-16 bg-[#0b0b07] border-t border-[#fff]/10">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8 text-[#fff]/60 text-0.9rem">
          <span className="font-display text-[#fff] text-1.2rem">Stretch Health</span>
          <nav className="flex flex-wrap gap-6 uppercase tracking-0.18em text-0.7rem">
            <span>Classes</span>
            <span>Philosophy</span>
            <span>Gallery</span>
            <span>Voice</span>
            <span>Book</span>
          </nav>
          <span className="text-[#fff]/40 text-0.75rem">est. 2018 · mill district · all rights reserved</span>
        </div>
      </footer>
    </div>
  );
}
