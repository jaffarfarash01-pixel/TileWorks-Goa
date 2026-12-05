import { Link, useParams } from "react-router-dom";
import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Menu,
  X,
  ChevronDown,
} from "lucide-react";

const whatsappNumber = "918806121167";

const serviceDetails = [
  {
    slug: "paver-blocks-fitting",
    title: "Professional Paver Blocks Fitting Across Goa",
    shortTitle: "Paver Blocks Fitting",
    intro:
      "Paver blocks are a practical option for outdoor spaces, pathways and driveways. Tile Works Goa provides paver block fitting services across Goa.",
    sections: [
      {
        heading: "Paver Block Installation for Outdoor Spaces",
        text: "Paver blocks can be used to create organised and attractive outdoor surfaces. We undertake paver block fitting work for suitable residential and other outdoor spaces.",
      },
      {
        heading: "Driveways and Pathways",
        text: "Whether you are planning a driveway, a pathway or another outdoor area, discuss your space and requirements with us so we can understand the work involved.",
      },
      {
        heading: "Planning Your Paver Block Work",
        text: "The area, surface condition, block selection and layout are important parts of a paver block project. Contact us to discuss the details of your project.",
      },
    ],
  },
  {
    slug: "parking-tiles-fitting",
    title: "Professional Parking Tiles Fitting Across Goa",
    shortTitle: "Parking Tiles Fitting",
    intro:
      "Parking areas need suitable tiles and careful fitting. Tile Works Goa provides parking tile fitting services for homes and other properties across Goa.",
    sections: [
      {
        heading: "Parking Area Tile Installation",
        text: "We undertake tile fitting work for residential parking spaces and other parking areas. The tile selection should suit the intended use and conditions of the space.",
      },
      {
        heading: "Driveway and Outdoor Parking Tiles",
        text: "If you are planning to install or replace tiles in a driveway or parking space, contact us to discuss the area, tile type and project requirements.",
      },
      {
        heading: "Parking Tile Replacement",
        text: "If your parking area needs new tiles, we can discuss the existing surface and the work required for replacement.",
      },
    ],
  },
  {
    slug: "house-floor-tiles",
    title: "House Floor Tiles Fitting Across Goa",
    shortTitle: "House Floor Tiles Fitting",
    intro:
      "Floor tiles play an important role in the appearance and everyday use of a home. Tile Works Goa provides house floor tile fitting services across Goa.",
    sections: [
      {
        heading: "Living Room and Bedroom Floor Tiles",
        text: "We undertake floor tile fitting for different rooms in a house. You can discuss your preferred tile design, room size and project requirements with us.",
      },
      {
        heading: "New Floor Tile Installation",
        text: "Whether you are building a new home or updating an existing space, we can discuss the floor tile fitting work needed for your property.",
      },
      {
        heading: "Floor Tile Replacement",
        text: "Damaged or outdated floor tiles can affect the appearance of a room. Contact us to discuss removing and replacing existing tiles.",
      },
    ],
  },
  {
    slug: "bathroom-kitchen-tiles",
    title: "Bathroom and Kitchen Tiles Fitting Across Goa",
    shortTitle: "Bathroom & Kitchen Tiles",
    intro:
      "Bathroom and kitchen tiles help create practical and attractive spaces. Tile Works Goa provides bathroom and kitchen tile fitting services across Goa.",
    sections: [
      {
        heading: "Bathroom Wall and Floor Tiles",
        text: "We undertake bathroom tile fitting for walls and floors. Discuss the size of your bathroom, tile selection and the work you want completed.",
      },
      {
        heading: "Kitchen Wall and Floor Tiles",
        text: "Kitchen tiles can add a neat finish to cooking and utility areas. We provide tile fitting for kitchen walls and floors according to your project requirements.",
      },
      {
        heading: "Bathroom and Kitchen Renovation Work",
        text: "If you are renovating an existing bathroom or kitchen, contact us to discuss tile replacement and new fitting work.",
      },
    ],
  },
  {
    slug: "marble-granite-fitting",
    title: "Marble and Granite Fitting Across Goa",
    shortTitle: "Marble & Granite Fitting",
    intro:
      "Marble and granite are popular choices for different surfaces in residential spaces. Tile Works Goa provides marble and granite fitting services across Goa.",
    sections: [
      {
        heading: "Marble Fitting Work",
        text: "We undertake marble fitting work for suitable residential projects. Contact us with details of the area and the type of marble work you require.",
      },
      {
        heading: "Granite Fitting Work",
        text: "Granite can be used for a variety of surfaces. Discuss your project requirements with us to understand the fitting work involved.",
      },
      {
        heading: "Discuss Your Project",
        text: "The material, measurements and surface requirements can vary from project to project. Get in touch to discuss your marble or granite fitting needs.",
      },
    ],
  },
  {
    slug: "tile-repair",
    title: "Tile Repair and Replacement Across Goa",
    shortTitle: "Tile Repair & Replacement",
    intro:
      "Cracked, loose or damaged tiles can affect the appearance and use of a space. Tile Works Goa provides tile repair and replacement services across Goa.",
    sections: [
      {
        heading: "Damaged Tile Replacement",
        text: "We undertake replacement of damaged tiles in suitable areas. Share details of the affected space and the type of tile work required.",
      },
      {
        heading: "Loose Tile Repair",
        text: "Loose tiles may need attention to restore the surface. Contact us to discuss the condition of the tiles and the repair work required.",
      },
      {
        heading: "Floor and Wall Tile Repairs",
        text: "Tile repair and replacement can be required on both floors and walls. We can discuss the affected area and possible work for your property.",
      },
    ],
  },
  {
    slug: "other-tile-work",
    title: "Other Tile Fitting Services Across Goa",
    shortTitle: "Other Tile Work",
    intro:
      "Every property can have different tile fitting requirements. Tile Works Goa also takes enquiries for other types of tile work across Goa.",
    sections: [
      {
        heading: "Tile Work for Different Spaces",
        text: "If your project involves a type of tile fitting not listed on this website, contact us and explain the work you need.",
      },
      {
        heading: "Discuss Your Requirements",
        text: "Share the location, size of the area and details of the work. We can discuss your requirements and the next steps.",
      },
      {
        heading: "Get in Touch",
        text: "For a specific tile fitting enquiry, contact Tile Works Goa by phone or WhatsApp.",
      },
    ],
  },
];

export default function ServiceDetails() {
  const { slug } = useParams();

  const service = serviceDetails.find((item) => item.slug === slug);
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  if (!service) {
    return (
      <main className="min-h-screen p-10 text-center">
        <h1 className="text-3xl font-bold">Service Not Found</h1>
        <Link to="/" className="mt-5 inline-block text-blue-600">
          Return to Home
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white text-slate-900">
      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 shadow-sm backdrop-blur">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-10">
          <Link
            to="/"
            className="text-xl font-black tracking-tight text-slate-900"
          >
            TILE WORKS <span className="text-yellow-400">GOA.</span>
            <span className="block text-[10px] font-medium tracking-[3px] text-slate-500">
              TILE FITTING SPECIALISTS
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-7 text-sm font-semibold lg:flex">
            <Link to="/#home" className="hover:text-blue-600">
              Home
            </Link>

            <Link to="/#about" className="hover:text-blue-600">
              About Us
            </Link>

            {/* Services Dropdown */}
            <div className="group relative">
              <button className="flex items-center gap-1 py-3 hover:text-blue-600">
                Services
                <ChevronDown
                  size={16}
                  className="transition-transform duration-200 group-hover:rotate-180"
                />
              </button>

              <div className="invisible absolute left-0 top-full z-50 w-72 translate-y-2 bg-white py-3 opacity-0 shadow-xl transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                {serviceDetails.map((item) => (
                  <Link
                    key={item.slug}
                    to={`/services/${item.slug}`}
                    className="flex items-center gap-3 px-6 py-3 font-medium text-slate-700 transition hover:bg-blue-50 hover:text-blue-600"
                  >
                    <span className="size-2 rounded-full bg-green-500" />
                    {item.shortTitle}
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
            href={`https://wa.me/${whatsappNumber}`}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-2 rounded-full bg-yellow-400 px-6 py-3 text-sm font-bold text-slate-950 hover:bg-yellow-300 lg:flex"
          >
            Get a Quote <ArrowUpRight size={17} />
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-lg p-2 lg:hidden"
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </nav>

        {/* Mobile Navigation */}
        {menuOpen && (
          <div className="border-t border-slate-100 bg-white px-6 py-5 lg:hidden">
            <Link
              to="/#home"
              onClick={() => setMenuOpen(false)}
              className="block border-b border-slate-100 py-3 font-semibold"
            >
              Home
            </Link>

            <Link
              to="/#about"
              onClick={() => setMenuOpen(false)}
              className="block border-b border-slate-100 py-3 font-semibold"
            >
              About Us
            </Link>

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
                {serviceDetails.map((item) => (
                  <Link
                    key={item.slug}
                    to={`/services/${item.slug}`}
                    onClick={() => {
                      setMenuOpen(false);
                      setServicesOpen(false);
                    }}
                    className="block px-5 py-3 text-sm text-slate-600 hover:text-blue-600"
                  >
                    {item.shortTitle}
                  </Link>
                ))}
              </div>
            )}

            <Link
              to="/#gallery"
              onClick={() => setMenuOpen(false)}
              className="block border-b border-slate-100 py-3 font-semibold"
            >
              Photo Gallery
            </Link>

            <Link
              to="/#contact"
              onClick={() => setMenuOpen(false)}
              className="block py-3 font-semibold"
            >
              Contact Us
            </Link>

            <a
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
              className="mt-4 flex items-center justify-center gap-2 rounded-full bg-yellow-400 px-6 py-3 font-bold text-slate-950"
            >
              Get a Quote <ArrowUpRight size={17} />
            </a>
          </div>
        )}
      </header>

      {/* Page Banner */}
      <section className="bg-[#082b59] px-6 py-20 text-white">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-bold uppercase tracking-[3px] text-yellow-400">
            Our Services / {service.shortTitle}
          </p>

          <h1 className="mt-5 max-w-4xl text-4xl font-black leading-tight md:text-5xl">
            {service.title}
          </h1>

          <p className="mt-5 flex items-center gap-2 text-blue-100">
            <MapPin size={18} />
            Serving Across Goa, India
          </p>
        </div>
      </section>

      {/* Main Content and Sidebar */}
      <section className="px-6 py-16 lg:px-10">
        <div className="mx-auto grid max-w-7xl items-start gap-12 lg:grid-cols-[1fr_320px]">
          {/* Service Information */}
          <article>
            <img
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85"
              alt={service.shortTitle}
              className="mb-9 h-[300px] w-full rounded-2xl object-cover md:h-[430px]"
            />

            <h2 className="text-3xl font-black leading-tight text-[#082b59]">
              {service.title}
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              {service.intro}
            </p>

            {service.sections.map((section) => (
              <section key={section.heading} className="mt-10">
                <h3 className="text-2xl font-bold text-[#082b59]">
                  {section.heading}
                </h3>

                <p className="mt-4 leading-8 text-slate-600">{section.text}</p>
              </section>
            ))}

            <section className="mt-10">
              <h3 className="text-2xl font-bold text-[#082b59]">
                Why Choose Tile Works Goa?
              </h3>

              <p className="mt-4 leading-8 text-slate-600">
                Tile Works Goa provides tile fitting services across Goa.
                Whether your project is residential or outdoor, contact us with
                your location and project details to discuss your requirements.
              </p>

              <ul className="mt-5 space-y-3">
                {[
                  "Multiple tile fitting services",
                  "Residential and outdoor tile work",
                  "Direct communication about your project",
                  "Services available across Goa",
                ].map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-slate-600"
                  >
                    <CheckCircle2
                      className="mt-1 shrink-0 text-blue-600"
                      size={19}
                    />
                    {point}
                  </li>
                ))}
              </ul>
            </section>

            <section className="mt-10">
              <h3 className="text-2xl font-bold text-[#082b59]">
                Service Areas Covered
              </h3>

              <p className="mt-4 leading-8 text-slate-600">
                Tile Works Goa provides tile fitting services in Ponda and
                nearby areas in Goa. Contact us to confirm whether your project
                location is covered.
              </p>
            </section>

            {/* Contact CTA */}
            <div className="mt-12 rounded-2xl bg-blue-50 p-7">
              <h3 className="text-2xl font-black text-[#082b59]">
                Need {service.shortTitle}?
              </h3>

              <p className="mt-3 leading-7 text-slate-600">
                Contact Tile Works Goa to discuss your project requirements.
              </p>

              <a
                href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(`Hi, I am interested in ${service.shortTitle}. Please share more details.`)}`}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-yellow-400 px-7 py-4 font-bold text-slate-950 hover:bg-yellow-300"
              >
                <MessageCircle size={19} />
                Enquire on WhatsApp
                <ArrowUpRight size={18} />
              </a>
            </div>
          </article>

          {/* Sidebar */}
          <aside className="rounded-2xl bg-slate-100 p-6 lg:sticky lg:top-28">
            <h3 className="text-xl font-black text-[#082b59]">Our Services</h3>

            <div className="mt-5 space-y-1">
              {serviceDetails.map((item) => (
                <Link
                  key={item.slug}
                  to={`/services/${item.slug}`}
                  className={`flex items-center justify-between gap-3 rounded-lg px-3 py-4 text-sm font-semibold transition ${
                    item.slug === slug
                      ? "bg-blue-600 text-white"
                      : "text-slate-700 hover:bg-white hover:text-blue-600"
                  }`}
                >
                  {item.shortTitle}
                  <ArrowRight size={16} />
                </Link>
              ))}
            </div>

            <div className="mt-7 rounded-xl bg-[#082b59] p-5 text-white">
              <h4 className="font-bold">Need Help With Your Project?</h4>

              <p className="mt-2 text-sm leading-6 text-blue-100">
                Contact us to discuss your tile fitting requirements.
              </p>

              <a
                href={`tel:+917499491064`}
                className="mt-4 inline-flex items-center gap-2 font-bold text-yellow-400"
              >
                Call Now <ArrowUpRight size={16} />
              </a>
            </div>
          </aside>
        </div>
      </section>

      {/* Back to Home */}
      <div className="border-t border-slate-100 px-6 py-8 text-center">
        <Link to="/" className="font-bold text-blue-600 hover:text-blue-800">
          ← Back to Home
        </Link>
      </div>
    </main>
  );
}
