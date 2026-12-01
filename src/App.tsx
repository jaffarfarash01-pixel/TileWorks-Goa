import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Phone,
  MessageCircle,
  ArrowUpRight,
  CheckCircle2,
  Menu,
  X,
  Upload,
  MapPin,
  Hammer,
  House,
  CarFront,
  Bath,
  Gem,
  RefreshCw,
  ChevronDown,
  Play,
  Camera,
} from "lucide-react";

type GalleryItem = {
  id: number;
  url: string;
  type: "image" | "video";
  name: string;
};

const services = [
  {
    slug: "house-floor-tiles",
    title: "House Floor Tiles Fitting",
    description: "Beautiful floor tile fitting for residential spaces.",
    icon: House,
  },
  {
    slug: "paver-blocks-fitting",
    title: "Paver Blocks Fitting",
    description:
      "Professional paver block fitting for outdoor spaces, pathways and driveways.",
    icon: CarFront,
  },
  {
    slug: "parking-tiles-fitting",
    title: "Parking Tiles Fitting",
    description: "Durable tile fitting for parking areas and driveways.",
    icon: Hammer,
  },
  {
    slug: "bathroom-kitchen-tiles",
    title: "Bathroom & Kitchen Tiles",
    description: "Neat and precise tile fitting for bathrooms and kitchens.",
    icon: Bath,
  },
  {
    slug: "marble-granite-fitting",
    title: "Marble & Granite Fitting",
    description: "Professional fitting for marble and granite surfaces.",
    icon: Gem,
  },
  {
    slug: "tile-repair",
    title: "Tile Repair & Replacement",
    description: "Repair and replacement of damaged or loose tiles.",
    icon: RefreshCw,
  },
  {
    slug: "other-tile-work",
    title: "Other Tile Work",
    description:
      "Contact us to discuss your specific tile fitting requirements.",
    icon: Hammer,
  },
];

const phoneNumber = "+917499491064";
const whatsappNumber = "918806121167";

const projects = [
  {
    image: "/projects/floor-1.png",
    title: "House Floor Tiles",
    category: "Flooring",
  },
  {
    image: "/projects/floor-2.png",
    title: "Floor Tile Installation",
    category: "Flooring",
  },
  {
    image: "/projects/bathroom-1.jpg",
    title: "Bathroom Tile Work",
    category: "Bathroom",
  },
  {
    image: "/projects/kitchen-1.jpg",
    title: "Kitchen Tile Work",
    category: "Kitchen",
  },
  {
    image: "/projects/parking-1.jpg",
    title: "Parking Tiles",
    category: "Parking",
  },
  {
    image: "/projects/paver-1.jpg",
    title: "Paver Block Fitting",
    category: "Outdoor",
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const [servicesOpen, setServicesOpen] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [selectedService, setSelectedService] = useState("");
  const [phoneError, setPhoneError] = useState("");

  return (
    <main className="min-h-screen bg-white text-slate-900">
      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 shadow-sm backdrop-blur">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-10">
          <a
            href="#home"
            className="text-xl font-black tracking-tight text-slate-900"
          >
            TILE WORKS <span className="text-blue-600">GOA.</span>
            <span className="block text-[10px] font-medium tracking-[3px] text-slate-500">
              TILE FITTING SPECIALISTS
            </span>
          </a>

          <div className="hidden items-center gap-7 text-sm font-semibold lg:flex">
            <a href="#home" className="hover:text-blue-600">
              Home
            </a>

            <a href="#about" className="hover:text-blue-600">
              About Us
            </a>

            {/* Services Dropdown */}
            <div className="group relative">
              <button className="flex items-center gap-1 py-3 hover:text-blue-600">
                Services
                <ChevronDown
                  size={16}
                  className="transition-transform duration-200 group-hover:rotate-180"
                />
              </button>

              <div className="invisible absolute left-0 top-full z-50 w-72 translate-y-2 border-b-2 border-orange-500 bg-white py-3 opacity-0 shadow-xl transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                {services.map((service) => (
                  <Link
                    key={service.title}
                    to={`/services/${service.slug}`}
                    className="flex items-center gap-3 px-6 py-3 font-medium text-slate-700 transition hover:bg-blue-50 hover:text-blue-600"
                  >
                    <span className="size-2 rounded-full bg-orange-500" />
                    {service.title}
                  </Link>
                ))}
              </div>
            </div>

            <a href="#process" className="hover:text-blue-600">
              Process
            </a>
            <a href="#gallery" className="hover:text-blue-600">
              Photo Gallery
            </a>
            <a href="#contact" className="hover:text-blue-600">
              Contact Us
            </a>
          </div>

          <a
            href={`https://wa.me/${whatsappNumber}`}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-2 rounded-full bg-yellow-400 px-6 py-3 text-sm font-bold text-slate-950 hover:bg-yellow-300 lg:flex"
          >
            Get a Quote <ArrowUpRight size={17} />
          </a>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-lg p-2 lg:hidden"
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </nav>

        {menuOpen && (
          <div className="border-t border-slate-100 bg-white px-6 py-5 lg:hidden">
            <a
              href="#home"
              onClick={() => setMenuOpen(false)}
              className="block border-b border-slate-100 py-3 font-semibold"
            >
              Home
            </a>

            <a
              href="#about"
              onClick={() => setMenuOpen(false)}
              className="block border-b border-slate-100 py-3 font-semibold"
            >
              About Us
            </a>

            <button
              onClick={() => setServicesOpen(!servicesOpen)}
              className="flex w-full items-center justify-between border-b border-slate-100 py-3 font-semibold"
            >
              Services
              <ChevronDown
                size={18}
                className={`transition-transform ${servicesOpen ? "rotate-180" : ""}`}
              />
            </button>

            {servicesOpen && (
              <div className="bg-slate-50 py-2">
                {services.map((service) => (
                  <Link
                    key={service.title}
                    to={`/services/${service.slug}`}
                    onClick={() => {
                      setMenuOpen(false);
                      setServicesOpen(false);
                    }}
                    className="block px-5 py-3 text-sm text-slate-600 hover:text-blue-600"
                  >
                    {service.title}
                  </Link>
                ))}
              </div>
            )}

            <a
              href="#process"
              onClick={() => setMenuOpen(false)}
              className="block border-b border-slate-100 py-3 font-semibold"
            >
              Process
            </a>

            <a
              href="#gallery"
              onClick={() => setMenuOpen(false)}
              className="block border-b border-slate-100 py-3 font-semibold"
            >
              Photo Gallery
            </a>

            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="block py-3 font-semibold"
            >
              Contact Us
            </a>
          </div>
        )}
      </header>

      {/* Hero */}
      <section
        id="home"
        className="relative flex min-h-[570px] items-center overflow-hidden bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(255,255,255,0.98) 0%, rgba(255,255,255,0.92) 42%, rgba(255,255,255,0.08) 100%), url('./projects/paver-1.jpg')",
        }}
      >
        <div className="mx-auto w-full max-w-7xl px-6 py-24 lg:px-10">
          <span className="inline-block rounded-full bg-blue-50 px-4 py-2 text-xs font-bold text-blue-700">
            Professional Tile Fitting Services Across Goa
          </span>

          <h2 className="mt-4 text-4xl font-black leading-tight md:text-5xl">
            Your Trusted Tile Fitting Service
            <span className="text-blue-600"> Across Goa.</span>
          </h2>

          <p className="mt-6 leading-8 text-slate-600">
            Tile Works Goa provides tile fitting services across Goa. From house
            flooring and bathroom tiles to parking tiles, paver blocks, marble
            and granite fitting, we take enquiries for a wide range of
            residential and outdoor tile work.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-full bg-yellow-400 px-7 py-4 font-bold text-slate-950 shadow-lg shadow-yellow-400/20 hover:bg-yellow-300"
            >
              <MessageCircle size={19} />
              Get a Free Quote
              <ArrowUpRight size={18} />
            </a>

            <a
              href={`tel:${phoneNumber}`}
              className="flex items-center gap-2 rounded-full border border-slate-300 bg-white px-7 py-4 font-bold hover:bg-slate-50"
            >
              <Phone size={19} />
              Call Now
            </a>
          </div>

          <div className="mt-12 flex flex-wrap gap-7 text-sm font-semibold text-slate-600">
            <span className="flex items-center gap-2">
              <CheckCircle2 className="text-blue-600" size={18} />
              Multiple Tile Services
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle2 className="text-blue-600" size={18} />
              Residential & Outdoor Work
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle2 className="text-blue-600" size={18} />
              Direct Enquiries
            </span>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="bg-white px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="text-xs font-black uppercase tracking-[3px] text-blue-600">
              Our Services
            </p>

            <h2 className="mt-3 text-4xl font-black tracking-tight md:text-5xl">
              Complete Tile Fitting Services
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-slate-500">
              From flooring to outdoor paver blocks, explore our tile fitting
              services.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <article
                  key={service.title}
                  className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl"
                >
                  <div className="flex h-16 items-center justify-between px-6">
                    <div className="flex size-11 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                      <Icon size={22} />
                    </div>

                    <span className="text-sm font-bold text-slate-300">
                      0{index + 1}
                    </span>
                  </div>

                  <div className="px-6 pb-7">
                    <h3 className="text-xl font-bold">{service.title}</h3>

                    <p className="mt-3 min-h-14 leading-7 text-slate-500">
                      {service.description}
                    </p>

                    <Link
                      to={`/services/${service.slug}`}
                      className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-blue-600 hover:text-blue-800"
                    >
                      Read More
                      <ArrowUpRight size={17} />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="bg-blue-50 px-6 py-24 lg:px-10">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
          <div className="overflow-hidden rounded-3xl">
            <img
              src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=85"
              alt="Modern tiled home interior"
              className="h-[400px] w-full object-cover"
            />
          </div>

          <div>
            <p className="text-xs font-black uppercase tracking-[3px] text-blue-600">
              About Tile Works Goa
            </p>

            <h2 className="mt-4 text-4xl font-black leading-tight md:text-5xl">
              Your Local Tile Fitting Service in
              <span className="text-blue-600"> Goa.</span>
            </h2>

            <p className="mt-6 leading-8 text-slate-600">
              Tile Works Goa provides tile fitting services in Ponda and nearby
              areas. From house flooring and bathroom tiles to parking tiles,
              paver blocks, marble and granite fitting, we help customers with
              their tile work requirements.
            </p>

            <div className="mt-7 grid grid-cols-2 gap-4">
              {[
                "House Floor Tiles",
                "Parking Tile Work",
                "Bathroom & Kitchen",
                "Tile Repair Work",
              ].map((item) => (
                <p
                  key={item}
                  className="flex items-center gap-2 text-sm font-semibold"
                >
                  <CheckCircle2 className="shrink-0 text-blue-600" size={18} />
                  {item}
                </p>
              ))}
            </div>

            <a
              href="#contact"
              className="mt-9 inline-flex items-center gap-2 rounded-full bg-yellow-400 px-7 py-4 font-bold hover:bg-yellow-300"
            >
              Contact Us <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* Process */}
      <section id="process" className="px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-7xl text-center">
          <p className="text-xs font-black uppercase tracking-[3px] text-blue-600">
            How It Works
          </p>

          <h2 className="mt-3 text-4xl font-black md:text-5xl">
            Our Simple 4-Step Process
          </h2>

          <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {[
              [
                "01",
                "Contact Us",
                "Tell us about your tile fitting requirements.",
              ],
              [
                "02",
                "Discuss Your Project",
                "Share the location and details of the work.",
              ],
              [
                "03",
                "Plan the Work",
                "Discuss the work and project requirements.",
              ],
              [
                "04",
                "Complete the Work",
                "Get in touch to arrange your tile fitting work.",
              ],
            ].map(([number, title, description]) => (
              <div key={number} className="text-center">
                <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-blue-600 text-xl font-black text-white shadow-lg shadow-blue-200">
                  {number}
                </div>
                <h3 className="mt-5 text-xl font-bold">{title}</h3>
                <p className="mx-auto mt-3 max-w-xs leading-7 text-slate-500">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="overflow-hidden bg-[#082b59] px-6 py-20 text-white lg:px-10">
        <div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-[3px] text-yellow-400">
              Why Choose Us
            </p>

            <h2 className="mt-4 text-4xl font-black md:text-5xl">
              Tile Work That Makes Your Space Better.
            </h2>

            <p className="mt-5 max-w-xl leading-8 text-blue-100">
              We provide a range of tile fitting services across Goa. Contact us
              to discuss your project, share its location and understand the
              work required.
            </p>

            <div className="mt-9 grid grid-cols-2 gap-6">
              {[
                "Multiple Tile Services",
                "Residential & Outdoor Work",
                "Direct Communication",
                "Service Across Goa",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="shrink-0 text-yellow-400" />
                  <span className="text-sm font-semibold">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl">
            <img
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85"
              alt="Modern tiled interior project"
              className="h-[340px] w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Project Gallery */}
      <section id="gallery" className="bg-slate-50 px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="text-xs font-black uppercase tracking-[3px] text-blue-600">
              Our Portfolio
            </p>

            <h2 className="mt-3 text-4xl font-black md:text-5xl">
              Our Recent Projects
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-slate-500">
              Take a look at some of our tile fitting and flooring work.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <div
                key={project.image}
                className="group overflow-hidden rounded-2xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="h-64 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                </div>

                <div className="p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
                    {project.category}
                  </p>

                  <h3 className="mt-2 text-lg font-bold text-slate-900">
                    {project.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <a
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-yellow-400 px-7 py-4 font-bold text-slate-950 hover:bg-yellow-300"
            >
              Discuss Your Project
              <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-6 py-24 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2">
          <div>
            <p className="text-xs font-black uppercase tracking-[3px] text-blue-600">
              FAQ
            </p>

            <h2 className="mt-4 text-4xl font-black">
              Frequently Asked Questions
            </h2>

            <p className="mt-5 leading-8 text-slate-500">
              Have questions about our tile fitting services? Contact us for
              more information.
            </p>

            <a
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 font-bold text-white hover:bg-blue-700"
            >
              Ask on WhatsApp <ArrowUpRight size={18} />
            </a>
          </div>

          <div className="space-y-4">
            {[
              [
                "Which areas do you serve?",
                "We provide tile fitting services across Goa. Contact us with your project location to discuss your requirements.",
              ],
              [
                "What types of tile work do you provide?",
                "Our services include paver blocks, parking tiles, house flooring, bathroom and kitchen tiles, marble and granite fitting, and tile repair.",
              ],
              [
                "How can I enquire about a project?",
                "You can contact us directly by phone or WhatsApp to discuss your requirements.",
              ],
              [
                "Can I share project details and photos?",
                "Yes. You can share your project details and photos through WhatsApp.",
              ],
            ].map(([question, answer]) => (
              <details
                key={question}
                className="group rounded-xl border border-slate-200 p-5"
              >
                <summary className="cursor-pointer list-none font-bold">
                  {question}
                  <span className="float-right text-xl text-blue-600">+</span>
                </summary>
                <p className="mt-4 leading-7 text-slate-500">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-blue-50 px-6 py-20 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="text-xs font-black uppercase tracking-[3px] text-blue-600">
              Contact Us
            </p>

            <h2 className="mx-auto mt-4 max-w-2xl text-4xl font-black md:text-5xl">
              Planning Your Next Tile Fitting Project?
            </h2>

            <p className="mx-auto mt-5 max-w-xl leading-7 text-slate-500">
              Share your project details and location. We provide tile fitting
              services across Goa and will contact you to discuss your
              requirements.
            </p>
          </div>

          <div className="mt-12 grid items-start gap-8 lg:grid-cols-2">
            {/* Contact Details */}
            <div className="rounded-3xl bg-white p-7 shadow-sm sm:p-9">
              <h3 className="text-2xl font-bold text-slate-900">
                Get in Touch
              </h3>

              <p className="mt-3 leading-7 text-slate-500">
                You can call us directly or send us a message on WhatsApp.
              </p>

              <div className="mt-8 flex flex-col items-start gap-4">
                <a
                  href={`tel:${phoneNumber}`}
                  className="inline-flex items-center gap-3 rounded-full border border-slate-200 px-6 py-4 font-bold transition hover:border-blue-300 hover:bg-blue-50"
                >
                  <Phone size={19} className="text-blue-600" />
                  +91 74994 91064
                </a>

                <a
                  href={`https://wa.me/${whatsappNumber}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-3 rounded-full bg-yellow-400 px-6 py-4 font-bold text-slate-950 transition hover:bg-yellow-300"
                >
                  <MessageCircle size={19} />
                  WhatsApp Us
                </a>
              </div>

              <p className="mt-8 flex items-center gap-2 text-sm text-slate-500">
                <MapPin size={17} className="text-blue-600" />
                Based in Ponda, Goa · Serving Across Goa
              </p>
            </div>

            {/* Enquiry Form */}
            <form
              onSubmit={(event) => {
                event.preventDefault();

                if (!customerName.trim() || !selectedService) {
                  return;
                }

                if (!/^[6-9]\d{9}$/.test(customerPhone)) {
                  setPhoneError(
                    "Please enter a valid 10-digit Indian mobile number.",
                  );
                  return;
                }

                setPhoneError("");

                const message = [
                  "New Project Enquiry – Tile Works Goa",
                  "",
                  `Name: ${customerName.trim()}`,
                  `Phone: ${customerPhone}`,
                  `Service: ${selectedService}`,
                ].join("\n");

                const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

                window.open(whatsappUrl, "_blank", "noopener,noreferrer");
              }}
              className="rounded-3xl bg-white p-7 shadow-sm sm:p-9"
            >
              <h3 className="text-2xl font-bold text-slate-900">
                Send an Enquiry
              </h3>

              <p className="mt-3 leading-7 text-slate-500">
                Fill in the details below. Your enquiry will open in WhatsApp.
              </p>

              <div className="mt-7 space-y-5">
                {/* Name */}
                <div>
                  <label
                    htmlFor="customer-name"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Name
                  </label>

                  <input
                    id="customer-name"
                    type="text"
                    value={customerName}
                    onChange={(event) => setCustomerName(event.target.value)}
                    placeholder="Enter your name"
                    required
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                {/* Phone Number */}
                <div>
                  <label
                    htmlFor="customer-phone"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Phone Number
                  </label>

                  <input
                    id="customer-phone"
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel-national"
                    maxLength={10}
                    value={customerPhone}
                    onChange={(event) => {
                      const digits = event.target.value
                        .replace(/\D/g, "")
                        .slice(0, 10);

                      setCustomerPhone(digits);

                      if (phoneError) {
                        setPhoneError("");
                      }
                    }}
                    placeholder="Enter 10-digit mobile number"
                    required
                    aria-invalid={Boolean(phoneError)}
                    aria-describedby={phoneError ? "phone-error" : undefined}
                    className={`w-full rounded-xl border px-4 py-3 outline-none transition focus:ring-2 ${
                      phoneError
                        ? "border-red-500 focus:border-red-500 focus:ring-red-100"
                        : "border-slate-300 focus:border-blue-500 focus:ring-blue-100"
                    }`}
                  />

                  {phoneError && (
                    <p
                      id="phone-error"
                      className="mt-2 text-sm font-medium text-red-600"
                    >
                      {phoneError}
                    </p>
                  )}
                </div>

                {/* Service Type */}
                <div>
                  <label
                    htmlFor="service-type"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Service Type
                  </label>

                  <select
                    id="service-type"
                    value={selectedService}
                    onChange={(event) => setSelectedService(event.target.value)}
                    required
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  >
                    <option value="" disabled>
                      Select a service
                    </option>

                    {services.map((service) => (
                      <option key={service.slug} value={service.title}>
                        {service.title}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-yellow-400 px-7 py-4 font-bold text-slate-950 transition hover:bg-yellow-300"
                >
                  <MessageCircle size={19} />
                  Send Enquiry on WhatsApp
                  <ArrowUpRight size={18} />
                </button>

                <p className="text-center text-xs leading-5 text-slate-500">
                  WhatsApp will open with your enquiry message. Please press
                  Send in WhatsApp to submit it.
                </p>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#061d3b] px-6 py-12 text-white lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h2 className="text-2xl font-black">
              TILE WORKS <span className="text-yellow-400">GOA.</span>
            </h2>
            <p className="mt-4 max-w-xs text-sm leading-7 text-blue-100">
              Professional tile fitting services for residential and outdoor
              projects across Goa.{" "}
            </p>
          </div>

          <div>
            <h3 className="font-bold text-yellow-400">Quick Links</h3>
            <div className="mt-5 space-y-3 text-sm text-blue-100">
              <a href="#home" className="block hover:text-yellow-400">
                Home
              </a>
              <a href="#about" className="block hover:text-yellow-400">
                About Us
              </a>
              <a href="#services" className="block hover:text-yellow-400">
                Services
              </a>
              <a href="#gallery" className="block hover:text-yellow-400">
                Gallery
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-yellow-400">Our Services</h3>
            <div className="mt-5 space-y-3 text-sm text-blue-100">
              <p>Floor Tiles Fitting</p>
              <p>Parking Tiles Fitting</p>
              <p>Bathroom & Kitchen Tiles</p>
              <p>Marble & Granite Fitting</p>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-yellow-400">Contact</h3>
            <div className="mt-5 space-y-4 text-sm text-blue-100">
              <p className="flex items-center gap-2">
                <Phone size={16} /> +91 74994 91064
              </p>
              <p className="flex items-center gap-2">
                <MessageCircle size={16} /> +91 88061 21167
              </p>
              <p className="flex items-center gap-2">
                <MapPin size={16} /> Ponda, Goa
              </p>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-12 max-w-7xl border-t border-white/10 pt-6 text-center text-xs text-blue-200">
          © {new Date().getFullYear()} Tile Works Goa. All rights reserved.
        </div>
      </footer>
    </main>
  );
}

export default App;
