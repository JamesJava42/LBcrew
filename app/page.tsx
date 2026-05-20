import Link from "next/link";
import {
  CheckCircle2,
  Star,
  Shield,
  Camera,
  Layers,
  Sparkles,
  Truck,
  ArrowRight,
  Phone,
  MessageSquare,
  HelpCircle,
} from "lucide-react";

export const metadata = {
  title: "Long Beach Turnover Crew — Complete Rental Turnover Coordination",
  description:
    "Professional junk removal and deep cleaning coordination for rental turnovers in Long Beach, CA. Non-binding estimates, firm quote after photo review.",
};

export default function HomePage() {
  return (
    <div className="bg-white">

      {/* Navigation */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <Layers className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-gray-900 text-sm sm:text-base">LB Turnover Crew</span>
          </div>
          <div className="flex items-center gap-3">
            <a href="tel:+15628263512" className="hidden sm:flex items-center gap-1.5 text-sm text-gray-600 hover:text-blue-600 transition-colors">
              <Phone className="w-4 h-4" />
              (562) 826-3512
            </a>
            <Link href="/quote" className="px-4 py-2 bg-blue-600 text-white text-sm font-semibold rounded-xl hover:bg-blue-700 transition-colors">
              Get a Quote
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-gradient-to-b from-blue-50 to-white py-16 sm:py-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-100 text-blue-700 rounded-full text-xs font-semibold mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
            Serving Long Beach, CA
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
            Complete Rental Turnover{" "}
            <span className="text-blue-600">Coordination</span>{" "}
            in Long Beach
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
            We coordinate junk removal and deep cleaning for rental turnovers — one point of contact, one invoice, comprehensive photo documentation delivered.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/quote"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-blue-600 text-white font-bold text-base rounded-2xl hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl active:scale-[0.98]"
            >
              Build Your Scope in 60 Seconds
              <ArrowRight className="w-5 h-5" />
            </Link>
            <a
              href="sms:+15628263512?&body=Hi! I need a rental turnover quote in Long Beach. Can you help?"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-gray-200 text-gray-700 font-semibold text-base rounded-2xl hover:border-blue-300 hover:bg-blue-50 transition-all"
            >
              <MessageSquare className="w-5 h-5 text-green-600" />
              Text for a Quick Quote
            </a>
          </div>
          <p className="text-xs text-gray-400 mt-4">No automatic booking. No surprise job-day pricing. Firm quote only after photo review.</p>
        </div>
      </section>

      {/* Trust Strip */}
      <section className="border-y border-gray-100 py-4 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4">
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10">
            {[
              { icon: <Shield className="w-4 h-4 text-blue-600" />, text: "Long Beach Local" },
              { icon: <CheckCircle2 className="w-4 h-4 text-emerald-600" />, text: "Fully Licensed Partners" },
              { icon: <Camera className="w-4 h-4 text-blue-600" />, text: "Photo Documentation Provided" },
              { icon: <Star className="w-4 h-4 text-amber-500" />, text: "Transparent, Honest Pricing" },
            ].map((item) => (
              <div key={item.text} className="flex items-center gap-2 text-sm text-gray-600 font-medium">
                {item.icon}
                {item.text}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-16 sm:py-20 px-4" id="services">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">Services We Coordinate</h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              Choose one service or let us handle the full turnover sequence — junk removal first, deep cleaning second, photos at the end.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: <Layers className="w-7 h-7" />,
                badge: "Most Popular",
                badgeColor: "bg-blue-100 text-blue-700",
                borderColor: "border-blue-200 hover:border-blue-400",
                iconBg: "bg-blue-100 text-blue-600",
                title: "Total Turnover Package",
                desc: "Full coordination: junk removal crew first, deep cleaning second, comprehensive photo documentation at the end.",
                points: ["One point of contact", "One invoice", "Photo proof delivered"],
              },
              {
                icon: <Sparkles className="w-7 h-7" />,
                badge: null,
                badgeColor: "",
                borderColor: "border-emerald-200 hover:border-emerald-400",
                iconBg: "bg-emerald-100 text-emerald-600",
                title: "Deep Move-Out Cleaning",
                desc: "For units already 100% cleared. Pure deep-cleaning from wall to wall — inspection ready.",
                points: ["Oven, fridge, cabinet add-ons", "Pet hair remediation", "Heavy soil treatment"],
              },
              {
                icon: <Truck className="w-7 h-7" />,
                badge: null,
                badgeColor: "",
                borderColor: "border-orange-200 hover:border-orange-400",
                iconBg: "bg-orange-100 text-orange-600",
                title: "Junk & Debris Haul-Away",
                desc: "Fast, professional removal of furniture, mattresses, tenant trash, and accumulated debris.",
                points: ["Single items to full cleanouts", "Same-day available", "Responsible disposal"],
              },
            ].map((svc) => (
              <div key={svc.title} className={`bg-white rounded-2xl border-2 p-6 transition-all ${svc.borderColor}`}>
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${svc.iconBg}`}>
                    {svc.icon}
                  </div>
                  {svc.badge && (
                    <span className={`text-xs px-2 py-1 rounded-full font-semibold ${svc.badgeColor}`}>
                      {svc.badge}
                    </span>
                  )}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{svc.title}</h3>
                <p className="text-sm text-gray-500 mb-4 leading-relaxed">{svc.desc}</p>
                <ul className="space-y-1.5">
                  {svc.points.map((p) => (
                    <li key={p} className="flex items-center gap-2 text-sm text-gray-600">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Planner CTA */}
      <section className="py-16 sm:py-20 px-4 bg-blue-600" id="planner">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Build Your Move-Out Turnover Scope</h2>
          <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto leading-relaxed">
            Select the services you need, see a realistic starting range, and send photos for a firm coordinator-reviewed quote. Takes about 60 seconds.
          </p>
          <div className="bg-white/10 backdrop-blur rounded-2xl p-6 sm:p-8 border border-white/20 mb-8">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
              {[
                { step: "1", title: "Choose Your Scope", desc: "Unit size, service type, add-ons, junk volume, and access details." },
                { step: "2", title: "See an Estimate Range", desc: "Get a non-binding starting investment range — not a guaranteed price." },
                { step: "3", title: "Send Photos for Firm Quote", desc: "A coordinator reviews your photos and sends a real price by SMS or email." },
              ].map((item) => (
                <div key={item.step} className="flex gap-3">
                  <div className="w-8 h-8 bg-white text-blue-600 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0">{item.step}</div>
                  <div>
                    <p className="font-semibold text-white text-sm">{item.title}</p>
                    <p className="text-blue-200 text-xs mt-0.5 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <Link href="/quote" className="inline-flex items-center gap-2 px-8 py-4 bg-white text-blue-700 font-bold text-base rounded-2xl hover:bg-blue-50 transition-all shadow-xl active:scale-[0.98]">
            Start the Turnover Planner
            <ArrowRight className="w-5 h-5" />
          </Link>
          <p className="text-blue-200 text-xs mt-4">No automatic booking. Estimate ranges are non-binding. Final pricing confirmed after photo review.</p>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 sm:py-20 px-4 bg-gray-50" id="how-it-works">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">How It Works</h2>
            <p className="text-gray-500">From planner to keys-ready unit.</p>
          </div>
          <div className="space-y-4">
            {[
              { n: 1, title: "Fill Out the Turnover Planner", desc: "Choose your scope, get a starting estimate range, and submit photos." },
              { n: 2, title: "Coordinator Reviews Your Photos", desc: "A real person reviews your selections, photos, access details, and timeline." },
              { n: 3, title: "Receive a Firm Quote by SMS or Email", desc: "Your guaranteed price is delivered in advance — never as a surprise on job day." },
              { n: 4, title: "Approve and Pay 50% Deposit", desc: "Lock your schedule with a simple deposit payment link sent after quote approval." },
              { n: 5, title: "Vendors Execute — Junk First, Clean Second", desc: "Coordinated crew windows with full oversight on our end." },
              { n: 6, title: "Receive Photo Documentation", desc: "Before and after photos plus checklist delivered to you when the job is done." },
            ].map((step) => (
              <div key={step.n} className="flex gap-4 bg-white rounded-xl border border-gray-200 p-5">
                <div className="w-10 h-10 bg-blue-600 text-white rounded-xl flex items-center justify-center font-bold text-sm flex-shrink-0">{step.n}</div>
                <div>
                  <p className="font-semibold text-gray-900">{step.title}</p>
                  <p className="text-sm text-gray-500 mt-0.5">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Exclusions */}
      <section className="py-10 px-4 bg-amber-50 border-y border-amber-100">
        <div className="max-w-4xl mx-auto flex gap-3">
          <Shield className="w-6 h-6 text-amber-500 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="text-base font-bold text-amber-800 mb-2">Service Limitations & Exclusions</h3>
            <p className="text-sm text-amber-700 leading-relaxed">
              We do not handle hazardous materials, biohazards, chemicals, un-solidified paint, motor oil, severe mold remediation, pest-infested items, extreme hoarding conditions, or heavy construction/demolition debris unless a specialty vendor is explicitly quoted and approved. Hidden debris, unshown rooms, or undisclosed conditions require approval by digital change order before extra work begins.
            </p>
          </div>
        </div>
      </section>

      {/* Property Managers */}
      <section className="py-16 sm:py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gray-900 rounded-3xl p-8 sm:p-12 text-white">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/10 rounded-full text-xs font-semibold mb-6">
                <Shield className="w-3.5 h-3.5" /> For Property Managers & Landlords
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold mb-4">Manage Multiple Units Without the Vendor Chaos</h2>
              <p className="text-gray-300 mb-6 leading-relaxed">We handle vendor coordination, sequencing, and documentation. You get a single contact, a single invoice, and photo proof for every unit turn.</p>
              <ul className="space-y-2 mb-8">
                {["Coordinated junk + cleaning windows", "Per-unit photo documentation folders", "Change order process protects both parties", "Flexible for standard and urgent timelines"].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-gray-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />{item}
                  </li>
                ))}
              </ul>
              <Link href="/quote" className="inline-flex items-center gap-2 px-6 py-3 bg-white text-gray-900 font-bold rounded-xl hover:bg-gray-100 transition-all">
                Request a Quote <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 sm:py-20 px-4 bg-gray-50" id="faq">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-4">
            {[
              { q: "Can I book a service directly through the planner?", a: "No. The planner generates a non-binding starting estimate and routes your request for photo review. No service is booked until you approve the firm quote and pay the deposit." },
              { q: "Why do you need photos before giving a firm price?", a: "Move-out jobs are completely unique. Heavy soil, unrepresented trash volumes, access constraints, and undisclosed conditions directly affect labor times. We build firm quotes off photos to protect you from job-day surprises." },
              { q: "How fast will I get my firm quote?", a: "Most firm quotes are delivered within a few hours of receiving photos. Urgent same-day requests are prioritized." },
              { q: "What does the Total Turnover Package include?", a: "Coordinated junk haul-away first, deep cleaning second, and before/after photo documentation delivered at the end — under one point of contact and one invoice." },
              { q: "Do you handle hazardous materials?", a: "No. Hazardous materials, biohazards, chemicals, severe mold, pest-infested items, and construction debris are excluded unless a specialty vendor is explicitly quoted and approved." },
              { q: "When is the deposit collected?", a: "The deposit payment link is sent only after you approve the firm coordinator quote — never inside the planner tool." },
            ].map((faq) => (
              <details key={faq.q} className="group bg-white rounded-xl border border-gray-200 overflow-hidden">
                <summary className="flex items-center justify-between p-5 cursor-pointer list-none font-semibold text-gray-900 text-sm hover:bg-gray-50 transition-colors">
                  <span className="flex items-center gap-3">
                    <HelpCircle className="w-4 h-4 text-blue-500 flex-shrink-0" />
                    {faq.q}
                  </span>
                  <span className="text-gray-400 group-open:rotate-45 transition-transform text-xl font-light flex-shrink-0 ml-4">+</span>
                </summary>
                <div className="px-5 pb-5 text-sm text-gray-500 leading-relaxed border-t border-gray-100 pt-4 ml-7">{faq.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 sm:py-20 px-4 bg-blue-600">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Ready to Start Your Turnover?</h2>
          <p className="text-blue-100 mb-8">Fill out the planner, get a realistic starting range, and a real coordinator will send you a firm price after reviewing your photos.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/quote" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-blue-700 font-bold text-base rounded-2xl hover:bg-blue-50 transition-all shadow-xl">
              Start the Planner <ArrowRight className="w-5 h-5" />
            </Link>
            <a href="tel:+15628263512" className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-white/30 text-white font-semibold text-base rounded-2xl hover:bg-white/10 transition-all">
              <Phone className="w-5 h-5" /> (562) 826-3512
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 py-8 px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-center gap-2 mb-3">
            <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center">
              <Layers className="w-4 h-4 text-white" />
            </div>
            <span className="text-white font-bold">Long Beach Turnover Crew</span>
          </div>
          <p className="text-gray-500 text-xs mb-4">Serving Long Beach, CA and surrounding areas. Licensed partner network.</p>
          <div className="flex justify-center gap-6 text-xs text-gray-600">
            <a href="#" className="hover:text-gray-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gray-400 transition-colors">Terms of Service</a>
            <a href="tel:+15628263512" className="hover:text-gray-400 transition-colors">(562) 826-3512</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
