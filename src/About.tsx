
import { Link } from "react-router-dom";
import { useState } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Menu,
  X,
  Award,
  Users,
  ShieldCheck,
  ClipboardCheck,
  MapPin,
  Phone,
} from "lucide-react";

// Keep these slugs in sync with the routes in your App.tsx.
const services = [
  { title: "Paver Blocks Fitting", slug: "paver-blocks-fitting" },
  { title: "Parking Tiles Fitting", slug: "parking-tiles-fitting" },
  { title: "House Floor Tiles Fitting", slug: "house-floor-tiles" },
  { title: "Bathroom & Kitchen Tiles", slug: "bathroom-kitchen-tiles" },
  { title: "Marble & Granite Fitting", slug: "marble-granite-fitting" },
  { title: "Tile Repair & Replacement", slug: "tile-repair" },
  { title: "Other Tile Work", slug: "other-tile-work" },
];

const reasons = [
  {
    icon: Award,
    title: "20+ Years of Experience",
    description:
      "Our business is backed by over 17 years of hands-on experience in tile fitting and related work.",
  },
  {
    icon: Users,
    title: "Experienced Team",
    description:
      "Our team works together to handle different tile fitting requirements with care and attention.",
  },
  {
    icon: ShieldCheck,
    title: "Focus on Quality",
    description:
      "We focus on proper fitting, neat finishing and attention to detail in every project.",
  },
  {
    icon: ClipboardCheck,
    title: "Different Types of Tile Work",
    description:
      "From floor and wall tiles to paver blocks, marble and repairs, we handle a range of tile work.",
  },
];

export default function About() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
    setServicesOpen(false);
  };

  return (
    <main className="overflow-hidden bg-white text-slate-900">

      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 shadow-sm backdrop-blur">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-10">

          <Link
            to="/"
            onClick={closeMenu}
            className="text-xl font-black tracking-tight text-slate-900"
          >
            TILE WORKS <span className="text-yellow-400">GOA.</span>
            <span className="block text-[10px] font-medium tracking-[3px] text-slate-500">
              TILE FITTING SPECIALISTS
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-7 text-sm font-semibold lg:flex">

            <Link to="/" className="hover:text-blue-600">
              Home
            </Link>

            <Link to="/about" className="text-blue-600">
              About Us
            </Link>

            {/* Services Dropdown */}
            <div className="group relative">
              <button
                type="button"
                aria-haspopup="true"
                className="flex items-center gap-1 py-3 hover:text-blue-600"
              >
                Services
                <ChevronDown
                  size={16}
                  className="transition-transform duration-200 group-hover:rotate-180"
                />
              </button>

              <div className="invisible absolute left-0 top-full z-50 w-72 translate-y-2 bg-white py-3 opacity-0 shadow-xl transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                {services.map((service) => (
                  <Link
                    key={service.slug}
                    to={`/services/${service.slug}`}
                    className="flex items-center gap-3 px-6 py-3 font-medium text-slate-700 transition hover:bg-blue-50 hover:text-blue-600"
                  >
                    <span className="size-2 rounded-full bg-green-500" />
                    {service.title}
                  </Link>
                ))}
              </div>
            </div>

            <Link to="/#gallery" className="hover:text-blue-600">
              Photo Gallery
            </Link>

            <Link to="/#contact" className="hover:text-blue-600">
              Contact Us
            </Link>
          </div>

          {/* WhatsApp Button */}
          <a
            href="https://wa.me/918806121167"
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-2 rounded-full bg-yellow-400 px-6 py-3 text-sm font-bold text-slate-950 hover:bg-yellow-300 lg:flex"
          >
            Get a Quote <ArrowUpRight size={17} />
          </a>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="rounded-lg p-2 lg:hidden"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </nav>

        {/* Mobile Navigation */}
        {menuOpen && (
          <div className="border-t border-slate-100 bg-white px-6 py-5 lg:hidden">

            <Link
              to="/"
              onClick={closeMenu}
              className="block border-b border-slate-100 py-3 font-semibold"
            >
              Home
            </Link>

            <Link
              to="/about"
              onClick={closeMenu}
              className="block border-b border-slate-100 py-3 font-semibold text-blue-600"
            >
              About Us
            </Link>

            {/* Mobile Services Dropdown */}
            <button
              type="button"
              onClick={() => setServicesOpen((open) => !open)}
              className="flex w-full items-center justify-between border-b border-slate-100 py-3 font-semibold"
              aria-expanded={servicesOpen}
            >
              Services
              <ChevronDown
                size={18}
                className={`transition-transform ${
                  servicesOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {servicesOpen && (
              <div className="border-b border-slate-100 bg-slate-50 px-4 py-2">
                {services.map((service) => (
                  <Link
                    key={service.slug}
                    to={`/services/${service.slug}`}
                    onClick={closeMenu}
                    className="block py-3 text-sm font-medium text-slate-600 hover:text-blue-600"
                  >
                    {service.title}
                  </Link>
                ))}
              </div>
            )}

            <Link
              to="/#gallery"
              onClick={closeMenu}
              className="block border-b border-slate-100 py-3 font-semibold"
            >
              Photo Gallery
            </Link>

            <Link
              to="/#contact"
              onClick={closeMenu}
              className="block border-b border-slate-100 py-3 font-semibold"
            >
              Contact Us
            </Link>

            <a
              href="https://wa.me/918806121167"
              target="_blank"
              rel="noreferrer"
              onClick={closeMenu}
              className="mt-5 flex items-center justify-center gap-2 rounded-full bg-yellow-400 px-6 py-3 font-bold text-slate-950"
            >
              Get a Quote <ArrowUpRight size={18} />
            </a>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="bg-blue-50 px-6 py-20 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-7xl text-center">
          <p className="text-xs font-black uppercase tracking-[3px] text-blue-600">
            About Tile Works Goa
          </p>

          <h1 className="mx-auto mt-5 max-w-4xl text-4xl font-black leading-tight md:text-6xl">
            Building Better Spaces
            <span className="text-blue-600"> Through Quality Tile Work.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600 md:text-lg">
            A family-run tile fitting business bringing experience,
            dedication and careful workmanship to projects across Goa.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link
              to="/#contact"
              className="inline-flex items-center gap-2 rounded-full bg-yellow-400 px-7 py-4 font-bold text-slate-900 transition hover:bg-yellow-300"
            >
              Contact Us <ArrowUpRight size={18} />
            </Link>

            <Link
              to="/#services"
              className="inline-flex items-center gap-2 rounded-full border-2 border-blue-600 px-7 py-4 font-bold text-blue-600 transition hover:bg-blue-600 hover:text-white"
            >
              Our Services
            </Link>
          </div>
        </div>
      </section>

      {/* About Business */}
      <section className="px-6 py-20 lg:px-10 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">

          <div className="relative">
            <div className="overflow-hidden rounded-3xl">
              <img
                src="./projects/About-page.jpg?auto=format&fit=crop&w=1200&q=85"
                alt="Modern tiled home interior"
                className="h-[350px] w-full object-cover md:h-[480px]"
              />
            </div>

            <div className="absolute -bottom-6 right-5 rounded-2xl bg-yellow-400 p-5 shadow-xl md:right-[-20px]">
              <p className="text-4xl font-black">20+</p>
              <p className="mt-1 text-sm font-bold">
                Years of Experience
              </p>
            </div>
          </div>

          <div className="mt-5 md:mt-0">
            <p className="text-xs font-black uppercase tracking-[3px] text-blue-600">
              Who We Are
            </p>

            <h2 className="mt-4 text-3xl font-black leading-tight md:text-5xl">
              A Family Business Built on
              <span className="text-blue-600"> Experience & Trust.</span>
            </h2>

            <p className="mt-6 leading-8 text-slate-600">
              Tile Works Goa is a family-run tile fitting business built around
              practical experience and a passion for quality workmanship. Our
              journey is led by my father, who brings over 17 years of
              experience in tile fitting and installation.
            </p>

            <p className="mt-4 leading-8 text-slate-600">
              Over the years, we have worked on different types of tile
              projects, including house flooring, bathrooms, kitchens, parking
              areas, paver blocks, marble and granite work.
            </p>

            <p className="mt-4 leading-8 text-slate-600">
              Today, with our team, we continue to help customers across Goa
              with their tile fitting requirements, focusing on careful work
              and a neat finish.
            </p>

            <div className="mt-7 space-y-3">
              {[
                "20+ years of hands-on experience",
                "A dedicated tile fitting team",
                "Residential and other tile work",
                "Serving customers across Goa",
              ].map((item) => (
                <p
                  key={item}
                  className="flex items-center gap-3 font-semibold text-slate-700"
                >
                  <CheckCircle2
                    className="shrink-0 text-blue-600"
                    size={20}
                  />
                  {item}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Experience Highlights */}
      <section className="bg-blue-600 px-6 py-14 text-center text-white lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-10 sm:grid-cols-3">

          <div>
            <Award className="mx-auto mb-3" size={36} />
            <p className="text-3xl font-black">20+</p>
            <p className="mt-2 text-sm text-blue-100">
              Years of Experience
            </p>
          </div>

          <div>
            <Users className="mx-auto mb-3" size={36} />
            <p className="text-xl font-black">Dedicated Team</p>
            <p className="mt-2 text-sm text-blue-100">
              Working together on every project
            </p>
          </div>

          <div>
            <MapPin className="mx-auto mb-3" size={36} />
            <p className="text-xl font-black">Across Goa</p>
            <p className="mt-2 text-sm text-blue-100">
              Tile fitting services throughout Goa
            </p>
          </div>

        </div>
      </section>

      {/* Our Team */}
      <section className="bg-blue-50 px-6 py-20 lg:px-10 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">

          <div>
            <p className="text-xs font-black uppercase tracking-[3px] text-blue-600">
              The People Behind Our Work
            </p>

            <h2 className="mt-4 text-3xl font-black leading-tight md:text-5xl">
              A Team That Takes
              <span className="text-blue-600"> Pride in Its Work.</span>
            </h2>

            <p className="mt-6 leading-8 text-slate-600">
              Every successful tile installation requires experience,
              coordination and attention to detail. Our team works together
              to complete different types of tile fitting projects.
            </p>

            <p className="mt-4 leading-8 text-slate-600">
              From preparing surfaces and placing tiles to alignment and
              finishing, we understand the importance of every step in the work.
            </p>

            <p className="mt-4 leading-8 text-slate-600">
              Our aim is to provide customers with a smooth working experience
              and tile work they can be happy with.
            </p>
          </div>

          <div className="overflow-hidden rounded-3xl shadow-lg">
            <img
              src="./projects/teamWork.jpg?auto=format&fit=crop&w=1200&q=85"
              alt="Construction professionals working together"
              className="h-[350px] w-full object-cover md:h-[430px]"
            />
          </div>

        </div>
      </section>

      {/* Why Choose Us */}
      <section className="px-6 py-20 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-7xl">

          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-black uppercase tracking-[3px] text-blue-600">
              Why Choose Us
            </p>

            <h2 className="mt-4 text-3xl font-black md:text-5xl">
              Why Customers Choose
              <span className="text-blue-600"> Tile Works Goa.</span>
            </h2>

            <p className="mt-5 leading-7 text-slate-600">
              We bring experience, teamwork and attention to detail to
              different types of tile fitting projects.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map((reason) => {
              const Icon = reason.icon;

              return (
                <div
                  key={reason.title}
                  className="rounded-3xl border border-slate-100 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                >
                  <div className="flex size-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                    <Icon size={28} />
                  </div>

                  <h3 className="mt-6 text-xl font-black">
                    {reason.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {reason.description}
                  </p>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* Services */}
      <section className="bg-blue-50 px-6 py-20 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-7xl">

          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-black uppercase tracking-[3px] text-blue-600">
              What We Do
            </p>

            <h2 className="mt-4 text-3xl font-black md:text-5xl">
              Tile Fitting Services
              <span className="text-blue-600"> Across Goa.</span>
            </h2>

            <p className="mt-5 leading-7 text-slate-600">
              We handle a variety of tile fitting and installation
              requirements for different spaces.
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <Link
                key={service.slug}
                to={`/services/${service.slug}`}
                className="flex items-center gap-3 rounded-2xl border border-blue-100 bg-white p-5 shadow-sm transition hover:border-blue-300 hover:shadow-md"
              >
                <CheckCircle2
                  className="shrink-0 text-blue-600"
                  size={21}
                />
                <span className="font-bold text-slate-700">
                  {service.title}
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/#services"
              className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-8 py-4 font-bold text-white transition hover:bg-blue-700"
            >
              Explore Our Services <ArrowUpRight size={18} />
            </Link>
          </div>

        </div>
      </section>

      {/* Final CTA */}
      <section className="px-6 py-20 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-7xl rounded-[32px] bg-blue-600 px-7 py-14 text-center text-white md:px-16 md:py-20">

          <p className="text-xs font-black uppercase tracking-[3px] text-blue-100">
            Let's Discuss Your Project
          </p>

          <h2 className="mx-auto mt-5 max-w-3xl text-3xl font-black leading-tight md:text-5xl">
            Planning Your Next Tile Fitting Project?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-blue-100">
            Get in touch with Tile Works Goa to discuss your tile fitting
            requirements. We are here to help with your project.
          </p>

          <Link
            to="/#contact"
            className="mt-9 inline-flex items-center gap-2 rounded-full bg-yellow-400 px-8 py-4 font-bold text-slate-900 transition hover:bg-yellow-300"
          >
            <Phone size={18} />
            Contact Us <ArrowUpRight size={18} />
          </Link>

        </div>
      </section>

    </main>
  );
}
