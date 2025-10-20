"use client";

import {
  Building2,
  User,
  Globe,
  Users,
  DollarSign,
  Monitor,
  CreditCard,
  Search,
  Calendar,
  MessageCircle,
  Target,
  GraduationCap,
  Shield,
  HardDrive,
  Package,
  MapPin,
  Clock,
  FileText,
  Briefcase,
  Zap,
  BarChart3,
  AlertTriangle,
  Key,
  Link2,
  Settings,
  Heart,
  Gift,
  Plane,
  File,
  Globe2,
  Megaphone,
  BookOpen,
  Users2,
  Mic2,
  Star,
  Sun,
  Moon,
  Menu,
  X,
  ChevronDown,
  ChevronRight,
} from "lucide-react";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";

const Navbar = () => {
  const [activeSubmenu, setActiveSubmenu] = useState<string>("hcm");
  const [isProductsOpen, setIsProductsOpen] = useState(false);
  const [isPlatformOpen, setIsPlatformOpen] = useState(false);
  const [isSolutionsOpen, setIsSolutionsOpen] = useState(false);
  const [isGlobalOpen, setIsGlobalOpen] = useState(false);
  const [isResourcesOpen, setIsResourcesOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const productsRef = useRef<HTMLDivElement>(null);
  const platformRef = useRef<HTMLDivElement>(null);
  const solutionsRef = useRef<HTMLDivElement>(null);
  const globalRef = useRef<HTMLDivElement>(null);
  const resourcesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        productsRef.current &&
        !productsRef.current.contains(event.target as Node)
      ) {
        setIsProductsOpen(false);
      }
      if (
        platformRef.current &&
        !platformRef.current.contains(event.target as Node)
      ) {
        setIsPlatformOpen(false);
      }
      if (
        solutionsRef.current &&
        !solutionsRef.current.contains(event.target as Node)
      ) {
        setIsSolutionsOpen(false);
      }
      if (
        globalRef.current &&
        !globalRef.current.contains(event.target as Node)
      ) {
        setIsGlobalOpen(false);
      }
      if (
        resourcesRef.current &&
        !resourcesRef.current.contains(event.target as Node)
      ) {
        setIsResourcesOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const closeAllDropdowns = () => {
    setIsProductsOpen(false);
    setIsPlatformOpen(false);
    setIsSolutionsOpen(false);
    setIsGlobalOpen(false);
    setIsResourcesOpen(false);
  };

  return (
    <nav className="bg-white/95 backdrop-blur-md border-b border-gray-200 fixed top-0 left-0 right-0 z-50 shadow-sm">
      <div className="flex items-center justify-between max-w-7xl mx-auto h-16 px-4 sm:px-6">
        {/* Logo */}
        <div className="flex items-center gap-6 lg:gap-8">
          <Link href="/" className="flex items-center gap-2.5 group">
            <svg
              width="28"
              height="28"
              viewBox="0 0 28 28"
              fill="none"
              className="text-[#402530]"
            >
              <rect
                x="4"
                y="4"
                width="8"
                height="8"
                rx="1.5"
                fill="currentColor"
              />
              <rect
                x="16"
                y="4"
                width="8"
                height="8"
                rx="1.5"
                fill="currentColor"
              />
              <rect
                x="4"
                y="16"
                width="8"
                height="8"
                rx="1.5"
                fill="currentColor"
              />
              <rect
                x="16"
                y="16"
                width="8"
                height="8"
                rx="1.5"
                fill="currentColor"
              />
            </svg>
            <span className="text-xl font-bold text-gray-900 tracking-tight">
              Entire
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {/* Products Dropdown */}
            <div className="relative" ref={productsRef}>
              <button
                onClick={() => {
                  setIsProductsOpen(!isProductsOpen);
                  setIsPlatformOpen(false);
                  setIsSolutionsOpen(false);
                  setIsGlobalOpen(false);
                  setIsResourcesOpen(false);
                }}
                className="flex items-center gap-1 h-10 px-3 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors cursor-pointer"
              >
                Products
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    isProductsOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {isProductsOpen && (
                <div className="absolute top-full left-0 mt-2 pt-2">
                  <div className="bg-white border border-gray-200 rounded-xl shadow-2xl overflow-hidden">
                    <div className="flex w-[900px]">
                      {/* Left Sidebar */}
                      <div className="w-48 border-r border-gray-200 bg-gray-50 p-2">
                        {[
                          {
                            id: "hcm",
                            label: "HCM",
                            icon: Users,
                            color: "text-emerald-600",
                          },
                          {
                            id: "payroll",
                            label: "Payroll",
                            icon: DollarSign,
                            color: "text-blue-600",
                          },
                          {
                            id: "it",
                            label: "IT",
                            icon: Monitor,
                            color: "text-violet-600",
                          },
                          {
                            id: "spend",
                            label: "Spend",
                            icon: CreditCard,
                            color: "text-orange-600",
                          },
                        ].map((item) => {
                          const Icon = item.icon;
                          return (
                            <button
                              key={item.id}
                              className={`w-full text-left px-3 py-2.5 text-sm font-medium transition-all rounded-lg flex items-center justify-between group cursor-pointer ${
                                activeSubmenu === item.id
                                  ? "text-gray-900 bg-white shadow-sm"
                                  : "text-gray-700 hover:text-gray-900 hover:bg-white"
                              }`}
                              onMouseEnter={() => setActiveSubmenu(item.id)}
                            >
                              <span className="flex items-center gap-2.5">
                                <Icon className={`h-4 w-4 ${item.color}`} />
                                {item.label}
                              </span>
                              <ChevronRight
                                className={`h-4 w-4 text-gray-400 transition-opacity ${
                                  activeSubmenu === item.id
                                    ? "opacity-100"
                                    : "opacity-0 group-hover:opacity-60"
                                }`}
                              />
                            </button>
                          );
                        })}
                      </div>

                      {/* Right Content */}
                      <div className="flex-1 p-8 max-h-[600px] overflow-y-auto">
                        {activeSubmenu === "hcm" && <HCMContent />}
                        {activeSubmenu === "payroll" && <PayrollContent />}
                        {activeSubmenu === "it" && <ITContent />}
                        {activeSubmenu === "spend" && <SpendContent />}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Platform Dropdown */}
            <div className="relative" ref={platformRef}>
              <button
                onClick={() => {
                  setIsPlatformOpen(!isPlatformOpen);
                  closeAllDropdowns();
                  setIsPlatformOpen(true);
                }}
                className="flex items-center gap-1 h-10 px-3 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors cursor-pointer"
              >
                Platform
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    isPlatformOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {isPlatformOpen && (
                <div className="absolute top-full left-0 mt-2 pt-2">
                  <div className="bg-white border border-gray-200 rounded-xl shadow-2xl overflow-hidden w-[800px] p-8">
                    <PlatformContent />
                  </div>
                </div>
              )}
            </div>

            {/* Solutions Dropdown */}
            <div className="relative" ref={solutionsRef}>
              <button
                onClick={() => {
                  setIsSolutionsOpen(!isSolutionsOpen);
                  closeAllDropdowns();
                  setIsSolutionsOpen(true);
                }}
                className="flex items-center gap-1 h-10 px-3 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors cursor-pointer"
              >
                Solutions
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    isSolutionsOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {isSolutionsOpen && (
                <div className="absolute top-full left-0 mt-2 pt-2">
                  <div className="bg-white border border-gray-200 rounded-xl shadow-2xl overflow-hidden w-[700px] p-8">
                    <SolutionsContent />
                  </div>
                </div>
              )}
            </div>

            {/* Global Dropdown */}
            <div className="relative" ref={globalRef}>
              <button
                onClick={() => {
                  setIsGlobalOpen(!isGlobalOpen);
                  closeAllDropdowns();
                  setIsGlobalOpen(true);
                }}
                className="flex items-center gap-1 h-10 px-3 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors cursor-pointer"
              >
                Global
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    isGlobalOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {isGlobalOpen && (
                <div className="absolute top-full left-0 mt-2 pt-2">
                  <div className="bg-white border border-gray-200 rounded-xl shadow-2xl overflow-hidden w-[600px] p-8">
                    <GlobalContent />
                  </div>
                </div>
              )}
            </div>

            {/* Resources Dropdown */}
            <div className="relative" ref={resourcesRef}>
              <button
                onClick={() => {
                  setIsResourcesOpen(!isResourcesOpen);
                  closeAllDropdowns();
                  setIsResourcesOpen(true);
                }}
                className="flex items-center gap-1 h-10 px-3 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors cursor-pointer"
              >
                Resources
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    isResourcesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {isResourcesOpen && (
                <div className="absolute top-full left-0 mt-2 pt-2">
                  <div className="bg-white border border-gray-200 rounded-xl shadow-2xl overflow-hidden w-[700px] p-8">
                    <ResourcesContent />
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/pricing"
              className="h-10 px-3 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors flex items-center cursor-pointer"
            >
              Pricing
            </Link>
          </div>
        </div>

        {/* Right Side Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 text-sm text-gray-700 hover:bg-gray-100 rounded-md cursor-pointer transition-colors">
            <span className="text-base">🇺🇸</span>
            <span className="text-sm font-medium">EN</span>
          </div>

          <Link
            href="/login"
            className="hidden lg:flex items-center gap-2 h-9 px-3 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
          >
            <User className="h-4 w-4" />
            <span>Login</span>
          </Link>

          <button className="hidden sm:flex items-center h-9 px-5 bg-[#402530] hover:bg-[#502D3C] text-white font-semibold rounded-lg shadow-sm transition-colors text-sm cursor-pointer">
            See a demo
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden h-9 w-9 flex items-center justify-center text-gray-700 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden border-t border-gray-200 bg-white">
          <div className="px-4 py-4 space-y-2">
            <MobileMenuItem label="Products" />
            <MobileMenuItem label="Platform" />
            <MobileMenuItem label="Solutions" />
            <MobileMenuItem label="Global" />
            <MobileMenuItem label="Resources" />
            <MobileMenuItem label="Pricing" />
            <div className="pt-4 border-t border-gray-200 space-y-2">
              <button className="w-full text-left px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer">
                Login
              </button>
              <button className="w-full px-4 py-2.5 bg-[#402530] hover:bg-[#502D3C] text-white font-semibold rounded-lg text-sm transition-colors cursor-pointer">
                See a demo
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

const MobileMenuItem = ({ label }: { label: string }) => (
  <button className="w-full text-left px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-lg transition-colors flex items-center justify-between cursor-pointer">
    {label}
    <ChevronDown className="h-4 w-4" />
  </button>
);

// Content Components
const HCMContent = () => (
  <div>
    <div className="mb-7">
      <h2 className="text-2xl font-bold text-gray-900 mb-2">Rippling HCM</h2>
      <p className="text-sm text-gray-600 mb-3">
        Drive business outcomes with the #1 rated HR solution.
      </p>
      <Link
        href="#"
        className="text-sm text-[#402530] hover:text-[#502D3C] font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer"
      >
        Learn more <ChevronRight className="h-3.5 w-3.5" />
      </Link>
    </div>

    <div className="grid grid-cols-3 gap-8">
      <Section
        title="HR MANAGEMENT"
        items={[
          {
            icon: Users,
            name: "HRIS",
            desc: "Manage employee data",
            color: "text-emerald-600",
          },
          {
            icon: DollarSign,
            name: "Compensation Bands",
            desc: "Prevent out-of-band comp",
            color: "text-green-600",
          },
          {
            icon: Settings,
            name: "HR Services",
            desc: "Automate HR compliance",
            color: "text-slate-600",
          },
        ]}
      />
      <Section
        title="WORKFORCE"
        items={[
          {
            icon: Clock,
            name: "Time & Attendance",
            desc: "Automate time tracking",
            color: "text-blue-600",
          },
          {
            icon: Calendar,
            name: "Scheduling",
            desc: "Build smarter schedules",
            color: "text-violet-600",
          },
          {
            icon: MessageCircle,
            name: "Chat",
            desc: "Simplify communication",
            color: "text-green-600",
          },
        ]}
      />
      <Section
        title="TALENT & BENEFITS"
        items={[
          {
            icon: Search,
            name: "Recruiting",
            desc: "Recruit better at every step",
            color: "text-purple-600",
          },
          {
            icon: Target,
            name: "Performance",
            desc: "Build high-performing teams",
            color: "text-red-600",
          },
          {
            icon: GraduationCap,
            name: "Learning",
            desc: "Upskill your talent",
            color: "text-indigo-600",
          },
          {
            icon: Briefcase,
            name: "Benefits",
            desc: "Manage employee benefits",
            color: "text-orange-600",
          },
        ]}
      />
    </div>
  </div>
);

const PayrollContent = () => (
  <div>
    <div className="mb-7">
      <h2 className="text-2xl font-bold text-gray-900 mb-2">
        Rippling Payroll
      </h2>
      <p className="text-sm text-gray-600 mb-3">
        Pay employees and contractors your way.
      </p>
      <Link
        href="#"
        className="text-sm text-[#402530] hover:text-[#502D3C] font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer"
      >
        Learn more <ChevronRight className="h-3.5 w-3.5" />
      </Link>
    </div>

    <div className="grid grid-cols-3 gap-8">
      <Section
        title="GLOBAL PAYROLL"
        items={[
          {
            icon: Globe2,
            name: "Global Payroll",
            desc: "Pay employees anywhere",
            color: "text-cyan-600",
          },
          {
            icon: MapPin,
            name: "Employer of Record",
            desc: "Hire globally without entities",
            color: "text-rose-600",
          },
          {
            icon: FileText,
            name: "Contractor of Record",
            desc: "Mitigate contractor risk",
            color: "text-indigo-600",
          },
        ]}
      />
      <Section
        title="US PAYROLL"
        items={[
          {
            icon: DollarSign,
            name: "Payroll",
            desc: "Easy, accurate payroll",
            color: "text-emerald-600",
          },
          {
            icon: DollarSign,
            name: "Contractors",
            desc: "Pay contractors",
            color: "text-green-600",
          },
        ]}
      />
      <div>
        <h3 className="text-xs font-bold text-gray-500 tracking-wider mb-4 uppercase">
          Resources
        </h3>
        <div className="space-y-3">
          <ResourceCard type="BLOG" title="Switching payroll systems" />
          <ResourceCard type="BLOG" title="How to pay payroll taxes" />
        </div>
      </div>
    </div>
  </div>
);

const ITContent = () => (
  <div>
    <div className="mb-7">
      <h2 className="text-2xl font-bold text-gray-900 mb-2">Rippling IT</h2>
      <p className="text-sm text-gray-600 mb-3">
        Strengthen security and eliminate busy work.
      </p>
      <Link
        href="#"
        className="text-sm text-[#402530] hover:text-[#502D3C] font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer"
      >
        Learn more <ChevronRight className="h-3.5 w-3.5" />
      </Link>
    </div>

    <div className="grid grid-cols-3 gap-8">
      <Section
        title="CORE IT"
        items={[
          {
            icon: Shield,
            name: "Identity & Access",
            desc: "Get access right every time",
            color: "text-cyan-600",
          },
          {
            icon: HardDrive,
            name: "Device Management",
            desc: "Securely manage devices",
            color: "text-blue-600",
          },
          {
            icon: Package,
            name: "Inventory",
            desc: "Retrieve and store devices",
            color: "text-orange-600",
          },
        ]}
      />
      <div>
        <h3 className="text-xs font-bold text-gray-500 tracking-wider mb-4 uppercase">
          Solutions
        </h3>
        <div className="space-y-2">
          {[
            "Zero Trust Controls",
            "Cross-OS Management",
            "User Authentication",
          ].map((item, idx) => (
            <a
              key={idx}
              href="#"
              className="flex items-center justify-between group p-3 rounded-lg hover:bg-gray-50 text-sm font-medium text-gray-900 transition-colors cursor-pointer"
            >
              <span>{item}</span>
              <ChevronRight className="h-4 w-4 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>
          ))}
        </div>
      </div>
      <div>
        <h3 className="text-xs font-bold text-gray-500 tracking-wider mb-4 uppercase">
          Resources
        </h3>
        <div className="space-y-3">
          <ResourceCard type="REPORT" title="State of the IT leader" />
          <ResourceCard type="EBOOK" title="Automate onboarding" />
        </div>
      </div>
    </div>
  </div>
);

const SpendContent = () => (
  <div>
    <div className="mb-7">
      <h2 className="text-2xl font-bold text-gray-900 mb-2">Rippling Spend</h2>
      <p className="text-sm text-gray-600 mb-3">
        Get granular control over company spend.
      </p>
      <Link
        href="#"
        className="text-sm text-[#402530] hover:text-[#502D3C] font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer"
      >
        Learn more <ChevronRight className="h-3.5 w-3.5" />
      </Link>
    </div>

    <div className="grid grid-cols-3 gap-8">
      <div className="col-span-2 grid grid-cols-2 gap-4">
        {[
          {
            icon: DollarSign,
            name: "Expense Management",
            desc: "Enforce expense policies",
            color: "text-emerald-600",
          },
          {
            icon: CreditCard,
            name: "Corporate Cards",
            desc: "Control card spend",
            color: "text-purple-600",
          },
          {
            icon: Plane,
            name: "Travel",
            desc: "Save time and money",
            color: "text-sky-600",
          },
          {
            icon: File,
            name: "Bill Pay",
            desc: "Generate and approve bills",
            color: "text-slate-600",
          },
        ].map((item, idx) => (
          <MenuItem key={idx} {...item} />
        ))}
      </div>
      <div>
        <h3 className="text-xs font-bold text-gray-500 tracking-wider mb-4 uppercase">
          Resources
        </h3>
        <div className="space-y-3">
          <ResourceCard type="REPORT" title="State of finance leader" />
          <ResourceCard type="EBOOK" title="Modern spend solutions" />
        </div>
      </div>
    </div>
  </div>
);

const PlatformContent = () => (
  <div>
    <div className="mb-7">
      <h2 className="text-2xl font-bold text-gray-900 mb-2">Platform</h2>
      <p className="text-sm text-gray-600 mb-3">
        Meet the platform tailored to your business.
      </p>
      <Link
        href="#"
        className="text-sm text-[#402530] hover:text-[#502D3C] font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer"
      >
        Learn more <ChevronRight className="h-3.5 w-3.5" />
      </Link>
    </div>

    <div className="grid grid-cols-3 gap-8">
      <div className="col-span-2">
        <h3 className="text-xs font-bold text-gray-500 tracking-wider mb-4 uppercase">
          Core Capabilities
        </h3>
        <div className="grid grid-cols-2 gap-4">
          {[
            {
              icon: Zap,
              name: "Workflow Studio",
              desc: "Trigger advanced workflows",
              color: "text-orange-600",
            },
            {
              icon: BarChart3,
              name: "Analytics",
              desc: "Report on anything",
              color: "text-indigo-600",
            },
            {
              icon: AlertTriangle,
              name: "Policies",
              desc: "Enforce rules automatically",
              color: "text-amber-600",
            },
            {
              icon: Key,
              name: "Permissions",
              desc: "Grant right access",
              color: "text-yellow-600",
            },
            {
              icon: Link2,
              name: "Integrations",
              desc: "Push apps to perform better",
              color: "text-pink-600",
            },
            {
              icon: Settings,
              name: "App Studio",
              desc: "Build custom apps",
              color: "text-slate-600",
            },
          ].map((item, idx) => (
            <MenuItem key={idx} {...item} />
          ))}
        </div>
      </div>
      <div>
        <h3 className="text-xs font-bold text-gray-500 tracking-wider mb-4 uppercase">
          Resources
        </h3>
        <div className="space-y-3">
          <ResourceCard title="Impactful HR teams" />
          <ResourceCard title="Seat at the table" />
        </div>
      </div>
    </div>
  </div>
);

const SolutionsContent = () => (
  <div>
    <div className="mb-7">
      <h2 className="text-2xl font-bold text-gray-900 mb-2">Solutions</h2>
      <p className="text-sm text-gray-600 mb-3">
        Tailored solutions for every business need.
      </p>
      <Link
        href="#"
        className="text-sm text-[#402530] hover:text-[#502D3C] font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer"
      >
        Learn more <ChevronRight className="h-3.5 w-3.5" />
      </Link>
    </div>

    <div className="grid grid-cols-2 gap-8">
      <div>
        <h3 className="text-xs font-bold text-gray-500 tracking-wider mb-4 uppercase">
          By Industry
        </h3>
        <div className="space-y-2">
          {[
            {
              icon: Heart,
              name: "Healthcare",
              desc: "Manage healthcare workforce",
              color: "text-red-600",
            },
            {
              icon: Star,
              name: "Retail",
              desc: "Streamline retail operations",
              color: "text-amber-600",
            },
            {
              icon: Gift,
              name: "Restaurants",
              desc: "Simplify restaurant HR",
              color: "text-pink-600",
            },
            {
              icon: Settings,
              name: "Construction",
              desc: "Handle field workers",
              color: "text-orange-600",
            },
          ].map((item, idx) => (
            <MenuItem key={idx} {...item} />
          ))}
        </div>
      </div>
      <div>
        <h3 className="text-xs font-bold text-gray-500 tracking-wider mb-4 uppercase">
          By Company Size
        </h3>
        <div className="space-y-2">
          {[
            {
              icon: Zap,
              name: "Startups",
              desc: "Scale from day one",
              color: "text-orange-600",
            },
            {
              icon: BarChart3,
              name: "Mid-Market",
              desc: "Grow efficiently",
              color: "text-indigo-600",
            },
            {
              icon: Building2,
              name: "Enterprise",
              desc: "Enterprise-grade solutions",
              color: "text-slate-600",
            },
          ].map((item, idx) => (
            <MenuItem key={idx} {...item} />
          ))}
        </div>
      </div>
    </div>
  </div>
);

const GlobalContent = () => (
  <div>
    <div className="mb-7">
      <h2 className="text-2xl font-bold text-gray-900 mb-2">
        Global Expansion
      </h2>
      <p className="text-sm text-gray-600 mb-3">
        Hire and manage teams anywhere in the world.
      </p>
      <Link
        href="#"
        className="text-sm text-[#402530] hover:text-[#502D3C] font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer"
      >
        Learn more <ChevronRight className="h-3.5 w-3.5" />
      </Link>
    </div>

    <div className="grid grid-cols-2 gap-4">
      {[
        {
          icon: MapPin,
          name: "Global Hiring",
          desc: "Hire in 150+ countries",
          color: "text-rose-600",
        },
        {
          icon: DollarSign,
          name: "International Payroll",
          desc: "Pay global teams compliantly",
          color: "text-emerald-600",
        },
        {
          icon: Shield,
          name: "Global Compliance",
          desc: "Stay compliant everywhere",
          color: "text-cyan-600",
        },
        {
          icon: Settings,
          name: "Entity Management",
          desc: "Manage global entities",
          color: "text-slate-600",
        },
      ].map((item, idx) => (
        <MenuItem key={idx} {...item} />
      ))}
    </div>
  </div>
);

const ResourcesContent = () => (
  <div>
    <div className="mb-7">
      <h2 className="text-2xl font-bold text-gray-900 mb-2">Resources</h2>
      <p className="text-sm text-gray-600 mb-3">
        Insights, guides, and tools to help you succeed.
      </p>
      <Link
        href="#"
        className="text-sm text-[#402530] hover:text-[#502D3C] font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer"
      >
        Learn more <ChevronRight className="h-3.5 w-3.5" />
      </Link>
    </div>

    <div className="grid grid-cols-2 gap-8">
      <div>
        <h3 className="text-xs font-bold text-gray-500 tracking-wider mb-4 uppercase">
          Learn
        </h3>
        <div className="space-y-2">
          {[
            {
              icon: BookOpen,
              name: "Blog",
              desc: "Latest insights and trends",
              color: "text-amber-600",
            },
            {
              icon: BookOpen,
              name: "Guides",
              desc: "In-depth how-to guides",
              color: "text-blue-600",
            },
            {
              icon: GraduationCap,
              name: "Rippling University",
              desc: "Free training courses",
              color: "text-indigo-600",
            },
          ].map((item, idx) => (
            <MenuItem key={idx} {...item} />
          ))}
        </div>
      </div>
      <div>
        <h3 className="text-xs font-bold text-gray-500 tracking-wider mb-4 uppercase">
          Connect
        </h3>
        <div className="space-y-2">
          {[
            {
              icon: Mic2,
              name: "Webinars",
              desc: "Live events and sessions",
              color: "text-teal-600",
            },
            {
              icon: Users2,
              name: "Community",
              desc: "Join the conversation",
              color: "text-lime-600",
            },
            {
              icon: Star,
              name: "Customer Stories",
              desc: "Real success stories",
              color: "text-yellow-600",
            },
          ].map((item, idx) => (
            <MenuItem key={idx} {...item} />
          ))}
        </div>
      </div>
    </div>
  </div>
);

const Section = ({
  title,
  items,
}: {
  title: string;
  items: Array<{ icon: any; name: string; desc: string; color: string }>;
}) => (
  <div>
    <h3 className="text-xs font-bold text-gray-500 tracking-wider mb-4 uppercase">
      {title}
    </h3>
    <div className="space-y-2">
      {items.map((item, idx) => (
        <MenuItem key={idx} {...item} />
      ))}
    </div>
  </div>
);

const MenuItem = ({
  icon: Icon,
  name,
  desc,
  color,
}: {
  icon: any;
  name: string;
  desc: string;
  color?: string;
}) => {
  return (
    <Link
      href="#"
      className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors group cursor-pointer"
    >
      <div className="w-9 h-9 rounded-lg bg-gray-100 group-hover:bg-gray-200 flex items-center justify-center flex-shrink-0 transition-colors">
        <Icon className={`h-4 w-4 ${color || "text-[#402530]"}`} />
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-sm font-semibold text-gray-900 mb-0.5 leading-tight group-hover:text-[#402530] transition-colors">
          {name}
        </div>
        <div className="text-xs text-gray-600 leading-snug">{desc}</div>
      </div>
    </Link>
  );
};

const ResourceCard = ({ type, title }: { type?: string; title: string }) => (
  <Link
    href="#"
    className="block p-3.5 rounded-lg hover:bg-gray-50 transition-colors border border-gray-200 hover:border-gray-300 group cursor-pointer"
  >
    {type && (
      <span className="text-xs font-bold text-gray-500 block mb-1.5 tracking-wide uppercase">
        {type}
      </span>
    )}
    <p className="text-sm font-medium text-gray-900 leading-snug group-hover:text-[#402530] transition-colors">
      {title}
    </p>
  </Link>
);

export default Navbar;
