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
    title: "17+ Years of Experience",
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

  return (
    <main className="overflow-hidden bg-white text-slate-900">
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