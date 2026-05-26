import {
  Instagram,
  Twitter,
  Language,
  ArrowOutward,
} from "@mui/icons-material";

export default function Footer() {
  return (
    <section className="bg-[#0F0F0F] text-white p-5">
      <div className="max-w-7xl mx-auto space-y-4">
        
        {/* TOP BOX */}
        <div className="bg-[#d1866b] rounded-xl p-8 flex flex-col lg:flex-row justify-between items-center gap-5">
          <div>
            <h1 className="text-4xl font-bold uppercase text-black">
              Ready To Transform Your Digital Presence?
            </h1>

            <p className="text-black/80 mt-3 max-w-2xl">
              Take the first step towards digital success with NexGen by your
              side. Our team of experts is eager to craft tailored solutions.
            </p>
          </div>

          <button className="bg-black text-white px-6 py-3 rounded-lg flex items-center gap-2 hover:bg-neutral-800 duration-300">
            Get In Touch
            <ArrowOutward />
          </button>
        </div>

        {/* MARQUEE */}
        <div className="border-y border-neutral-800 py-3 overflow-hidden whitespace-nowrap text-sm text-gray-500 uppercase">
          <div className="animate-pulse">
            • Follow Us On Social Media • Follow Us On Social Media • Follow Us
            On Social Media • Follow Us On Social Media •
          </div>
        </div>

        {/* FOOTER GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
          
          {/* LEFT CARDS */}
          <div className="grid grid-cols-2 gap-4 lg:col-span-2">
            
            {/* CARD */}
            <div className="bg-[#111] rounded-xl p-5 flex flex-col justify-between min-h-[220px]">
              <div className="flex justify-between">
                <div className="w-10 h-10 rounded-lg bg-[#1a1a1a] flex items-center justify-center text-[#d1866b]">
                  <Instagram />
                </div>

                <button className="w-9 h-9 rounded-full border border-neutral-700 flex items-center justify-center">
                  <ArrowOutward fontSize="small" />
                </button>
              </div>

              <div>
                <h2 className="text-2xl font-semibold uppercase mb-2">
                  Instagram
                </h2>

                <p className="text-gray-400 text-sm">
                  Share visually appealing snippets of our latest web projects.
                </p>
              </div>
            </div>

            {/* CARD */}
            <div className="bg-[#111] rounded-xl p-5 flex flex-col justify-between min-h-[220px]">
              <div className="flex justify-between">
                <div className="w-10 h-10 rounded-lg bg-[#1a1a1a] flex items-center justify-center text-[#d1866b]">
                  <Twitter />
                </div>

                <button className="w-9 h-9 rounded-full border border-neutral-700 flex items-center justify-center">
                  <ArrowOutward fontSize="small" />
                </button>
              </div>

              <div>
                <h2 className="text-2xl font-semibold uppercase mb-2">
                  Twitter
                </h2>

                <p className="text-gray-400 text-sm">
                  Tweet about interesting coding challenges you've overcome.
                </p>
              </div>
            </div>

            {/* CARD */}
            <div className="bg-[#111] rounded-xl p-5 flex flex-col justify-between min-h-[220px]">
              <div className="flex justify-between">
                <div className="w-10 h-10 rounded-lg bg-[#1a1a1a] flex items-center justify-center text-[#d1866b]">
                  <Language />
                </div>

                <button className="w-9 h-9 rounded-full border border-neutral-700 flex items-center justify-center">
                  <ArrowOutward fontSize="small" />
                </button>
              </div>

              <div>
                <h2 className="text-2xl font-semibold uppercase mb-2">
                  Dribbble
                </h2>

                <p className="text-gray-400 text-sm">
                  Showcase design elements of our web projects.
                </p>
              </div>
            </div>

            {/* CARD */}
            <div className="bg-[#111] rounded-xl p-5 flex flex-col justify-between min-h-[220px]">
              <div className="flex justify-between">
                <div className="w-10 h-10 rounded-lg bg-[#1a1a1a] flex items-center justify-center text-[#d1866b]">
                  <Language />
                </div>

                <button className="w-9 h-9 rounded-full border border-neutral-700 flex items-center justify-center">
                  <ArrowOutward fontSize="small" />
                </button>
              </div>

              <div>
                <h2 className="text-2xl font-semibold uppercase mb-2">
                  Behance
                </h2>

                <p className="text-gray-400 text-sm">
                  Create detailed presentations for web projects.
                </p>
              </div>
            </div>
          </div>
          <div className="lg:col-span-2 space-y-4">
            <div className="bg-[#111] rounded-xl p-6 grid grid-cols-2 md:grid-cols-4 gap-6">
              
              <div>
                <h3 className="font-bold mb-4">Home</h3>

                <ul className="space-y-2 text-gray-400 text-sm">
                  <li>Why Us</li>
                  <li>About Us</li>
                  <li>Testimonials</li>
                  <li>FAQs</li>
                </ul>
              </div>

              <div>
                <h3 className="font-bold mb-4">Services</h3>

                <ul className="space-y-2 text-gray-400 text-sm">
                  <li>Web Development</li>
                  <li>App Development</li>
                  <li>Web Design</li>
                  <li>Digital Marketing</li>
                </ul>
              </div>

              <div>
                <h3 className="font-bold mb-4">Projects</h3>

                <ul className="space-y-2 text-gray-400 text-sm">
                  <li>Klothink</li>
                  <li>Zenith</li>
                  <li>Novus</li>
                  <li>Apex</li>
                </ul>
              </div>

              <div>
                <h3 className="font-bold mb-4">Blogs</h3>

                <ul className="space-y-2 text-gray-400 text-sm">
                  <li>Business</li>
                  <li>Design</li>
                  <li>Development</li>
                </ul>
              </div>
            </div>

            <div className="bg-[#111] rounded-xl p-6 flex flex-col md:flex-row justify-between items-center gap-5">
              <div>
                <p className="text-gray-500 text-sm uppercase">
                  Newsletter
                </p>

                <h2 className="text-2xl font-semibold uppercase">
                  Subscribe To Our Newsletter
                </h2>
              </div>

              <div className="flex items-center gap-3 w-full md:w-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="bg-transparent border-b border-neutral-700 outline-none py-2 w-full md:w-[250px]"
                />

                <button className="w-10 h-10 rounded-full bg-[#1a1a1a] flex items-center justify-center">
                  <ArrowOutward />
                </button>
              </div>
            </div>

            <div className="bg-[#111] rounded-xl p-5 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
              <p>© 2024 NexGen. All rights reserved.</p>

              <div className="flex gap-5">
                <p>Terms & Conditions</p>
                <p>Privacy Policy</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}