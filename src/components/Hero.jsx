// 📁 src/Image/ — lagay mo dito yung screenshot ng dashboard
import dashboardImg from '../Image/ashboard_screenshot.png'; // ← PALITAN NG TAMANG FILENAME

const Hero = () => {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="bg-blitz-blue relative overflow-hidden py-16 px-8">
      {/* Hexagon decorations */}
      <div className="absolute -top-14 -left-14 w-64 h-64 bg-white/10"
        style={{ clipPath: 'polygon(50% 0%,100% 25%,100% 75%,50% 100%,0% 75%,0% 25%)' }} />
      <div className="absolute -bottom-12 -right-10 w-52 h-52 bg-white/10"
        style={{ clipPath: 'polygon(50% 0%,100% 25%,100% 75%,50% 100%,0% 75%,0% 25%)' }} />
      <div className="absolute top-6 right-20 w-36 h-36 bg-white/10"
        style={{ clipPath: 'polygon(50% 0%,100% 25%,100% 75%,50% 100%,0% 75%,0% 25%)' }} />

      {/* 2-column layout: text left, image right */}
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12 relative z-10">

        {/* Left: text content */}
        <div className="flex-1 text-center md:text-left">
          <div className="inline-flex items-center gap-2 bg-white/15 border border-white/30 text-white text-xs font-semibold px-4 py-1.5 rounded-full mb-6 tracking-wide">
            <span className="w-1.5 h-1.5 rounded-full bg-[#5DCAA5]" />
            Built for merchandising &amp; retail execution
          </div>

          <h1 className="font-heading text-4xl md:text-5xl font-semibold text-white leading-tight mb-4">
            The Complete<br />
            <span className="text-blitz-accent">Marketing Portal</span><br />
            for Your Business
          </h1>

          <p className="text-white/80 text-sm md:text-base max-w-lg mb-8 leading-relaxed">
            From marketing requests to final approval — manage your entire merchandising
            execution, budget tracking, and reporting in one powerful platform.
          </p>

          <div className="flex items-center gap-3 flex-wrap md:justify-start justify-center">
            <button
              onClick={() => scrollTo('features')}
              className="bg-white text-blitz-blue font-semibold text-sm px-7 py-3 rounded-lg hover:bg-blitz-bg transition"
            >
              View features
            </button>
            <button
              onClick={() => scrollTo('demo')}
              className="bg-transparent border border-white/50 text-white text-sm px-7 py-3 rounded-lg hover:bg-white/10 transition"
            >
              Book a demo
            </button>
          </div>
        </div>

        {/* Right: product screenshot in browser frame */}
        <div className="flex-1 w-full max-w-xl">
          {/* Browser chrome frame */}
          <div className="bg-[#1a3a4d] rounded-xl overflow-hidden shadow-2xl border border-white/10">
            {/* Fake browser top bar */}
            <div className="flex items-center gap-2 px-4 py-2.5 bg-[#152e3e] border-b border-white/10">
              <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
              <div className="flex-1 ml-3 bg-white/10 rounded px-3 py-1 text-white/50 text-xs">
                blitzportal.net
              </div>
            </div>

            {/* =====================================================
                🖼️ IMAGE PLACEHOLDER — Hero Screenshot
                Replace dashboardImg import sa taas ng file
                Recommended: Records page or Dashboard screenshot
                Size: kahit anong resolution, mag-a-auto fit
            ===================================================== */}
            <img
              src={dashboardImg}
              alt="BLITZ Portal Dashboard"
              className="w-full object-cover object-top"
              style={{ maxHeight: '340px' }}
            />

            {/* KUNG WALA PA KANG IMAGE — comment out ang <img> taas,
                uncomment ito bilang placeholder: */}
            {/*
            <div className="w-full bg-blitz-bg flex items-center justify-center" style={{ height: '300px' }}>
              <p className="text-blitz-blue/40 text-sm font-heading">[ Dashboard Screenshot ]</p>
            </div>
            */}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;