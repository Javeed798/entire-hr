import {
  Building2,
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
  Key,
  Link2,
  Settings,
  Globe2,
  ChevronRight,
  Check,
  Star,
  TrendingUp,
  Award,
  Sparkles,
  ArrowRight,
  Play,
  CheckCircle2,
  ArrowUpRight,
  Bell,
  UserPlus,
  Laptop,
  Receipt,
  X,
  Rocket,
  Cloud,
  Database,
  Lock,
  RefreshCw,
  Smartphone,
  Wifi,
  Code,
  GitBranch,
  PieChart,
  Activity,
  Layers,
  Grid,
  HeadphonesIcon,
  BookOpen,
  Video,
  Download,
  Upload,
  Share2,
  ThumbsUp,
  Lightbulb,
  TrendingDown,
  Folder,
  Filter,
  Inbox,
  Mail,
  PhoneCall,
  Send,
  Users2,
  UserCheck,
  BadgeCheck,
  ShieldCheck,
  AlertCircle,
  Info,
  HelpCircle,
  ExternalLink,
  MoveRight,
  Plus,
  Minus,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  Heart,
  Bookmark,
} from "lucide-react";
import { useState } from "react";

const LandingPage = () => {
  const [email, setEmail] = useState("");
  const [activeProduct, setActiveProduct] = useState(0);
  const [activeFeature, setActiveFeature] = useState(0);
  const [activeFaq, setActiveFaq] = useState(null);
  const [activeIndustry, setActiveIndustry] = useState(0);
  const [activeIntegrationCategory, setActiveIntegrationCategory] = useState("all");
  const [activePricingPlan, setActivePricingPlan] = useState("monthly");

  const products = [
    {
      id: 0,
      icon: Users,
      title: "HCM",
      shortTitle: "Human Capital Management",
      description: "Complete HRIS system to manage your workforce from hire to retire",
      color: "from-emerald-500 to-teal-600",
      bgColor: "bg-emerald-50",
      textColor: "text-emerald-600",
      features: [
        {
          title: "Employee Database",
          description: "Centralized employee records with custom fields and documents",
          icon: Users,
          stats: "10,000+ profiles managed",
        },
        {
          title: "Time & Attendance",
          description: "Track hours, PTO, and attendance with automated approvals",
          icon: Clock,
          stats: "99.9% accuracy rate",
        },
        {
          title: "Performance Management",
          description: "Set goals, conduct reviews, and track employee growth",
          icon: Target,
          stats: "3x faster reviews",
        },
        {
          title: "Org Management",
          description: "Visual org charts with reporting structures and team hierarchies",
          icon: Building2,
          stats: "Real-time updates",
        },
      ],
      mockupType: "dashboard",
    },
    {
      id: 1,
      icon: DollarSign,
      title: "Payroll",
      shortTitle: "Global Payroll",
      description: "Pay employees and contractors worldwide with built-in compliance",
      color: "from-blue-500 to-cyan-600",
      bgColor: "bg-blue-50",
      textColor: "text-blue-600",
      features: [
        {
          title: "Multi-Country Payroll",
          description: "Run payroll in 150+ countries with local compliance",
          icon: Globe2,
          stats: "150+ countries",
        },
        {
          title: "Automated Tax Filing",
          description: "Automatic tax calculations and filings for all jurisdictions",
          icon: Receipt,
          stats: "100% compliant",
        },
        {
          title: "Benefits Admin",
          description: "Manage health insurance, 401k, and all employee benefits",
          icon: Shield,
          stats: "50+ benefit types",
        },
        {
          title: "Contractor Payments",
          description: "Pay international contractors with one-click payments",
          icon: CreditCard,
          stats: "Same-day processing",
        },
      ],
      mockupType: "payroll",
    },
    {
      id: 2,
      icon: Monitor,
      title: "IT Management",
      shortTitle: "IT Management",
      description: "Secure, provision, and manage all devices and applications",
      color: "from-violet-500 to-purple-600",
      bgColor: "bg-violet-50",
      textColor: "text-violet-600",
      features: [
        {
          title: "Device Management",
          description: "Deploy and manage laptops, phones, and tablets remotely",
          icon: Laptop,
          stats: "5,000+ devices",
        },
        {
          title: "App Provisioning",
          description: "Automatically provision and deprovision apps for employees",
          icon: Package,
          stats: "500+ integrations",
        },
        {
          title: "Access Control",
          description: "Manage permissions and access across all systems",
          icon: Key,
          stats: "Zero-trust security",
        },
        {
          title: "Security & Compliance",
          description: "Monitor security posture and ensure compliance",
          icon: Shield,
          stats: "SOC 2 certified",
        },
      ],
      mockupType: "it",
    },
    {
      id: 3,
      icon: CreditCard,
      title: "Spend",
      shortTitle: "Spend Management",
      description: "Control company spending with intelligent expense tools",
      color: "from-orange-500 to-red-600",
      bgColor: "bg-orange-50",
      textColor: "text-orange-600",
      features: [
        {
          title: "Corporate Cards",
          description: "Issue virtual and physical cards with custom spending limits",
          icon: CreditCard,
          stats: "Instant issuance",
        },
        {
          title: "Expense Tracking",
          description: "Automatic receipt capture and expense categorization",
          icon: Receipt,
          stats: "90% faster approvals",
        },
        {
          title: "Travel Booking",
          description: "Book flights, hotels, and transportation in one place",
          icon: MapPin,
          stats: "30% cost savings",
        },
        {
          title: "Budget Management",
          description: "Set budgets by department and track spending in real-time",
          icon: BarChart3,
          stats: "Real-time insights",
        },
      ],
      mockupType: "spend",
    },
  ];

  const platformFeatures = [
    {
      icon: Zap,
      title: "Workflow Automation",
      description: "Build custom workflows without writing code",
      gradient: "from-yellow-400 to-orange-500",
    },
    {
      icon: BarChart3,
      title: "Advanced Analytics",
      description: "Deep insights across all your business data",
      gradient: "from-blue-400 to-cyan-500",
    },
    {
      icon: Key,
      title: "Granular Permissions",
      description: "Control access at every level",
      gradient: "from-purple-400 to-pink-500",
    },
    {
      icon: Link2,
      title: "500+ Integrations",
      description: "Connect with tools you already use",
      gradient: "from-green-400 to-teal-500",
    },
    {
      icon: Shield,
      title: "Enterprise Security",
      description: "SOC 2, GDPR, HIPAA compliant",
      gradient: "from-red-400 to-rose-500",
    },
    {
      icon: Settings,
      title: "Fully Customizable",
      description: "Adapt the platform to your needs",
      gradient: "from-indigo-400 to-purple-500",
    },
  ];

  const industries = [
    {
      name: "Technology",
      icon: Laptop,
      color: "from-blue-500 to-cyan-500",
      description: "Built for fast-growing tech companies",
      stats: { companies: "1,200+", growth: "+45%", satisfaction: "4.9/5" },
      features: [
        "Rapid scaling support",
        "Remote workforce management",
        "Equity management",
        "Multi-state compliance",
      ],
    },
    {
      name: "Healthcare",
      icon: Activity,
      color: "from-green-500 to-emerald-500",
      description: "Compliant solutions for healthcare providers",
      stats: { companies: "450+", growth: "+38%", satisfaction: "4.8/5" },
      features: [
        "HIPAA compliance",
        "Credentialing management",
        "Shift scheduling",
        "Certification tracking",
      ],
    },
    {
      name: "Retail",
      icon: ShieldCheck,
      color: "from-purple-500 to-pink-500",
      description: "Manage distributed retail teams",
      stats: { companies: "680+", growth: "+52%", satisfaction: "4.9/5" },
      features: [
        "Multi-location management",
        "Hourly worker support",
        "POS integrations",
        "Seasonal staffing",
      ],
    },
    {
      name: "Finance",
      icon: TrendingUp,
      color: "from-orange-500 to-red-500",
      description: "Secure solutions for financial services",
      stats: { companies: "320+", growth: "+41%", satisfaction: "4.8/5" },
      features: [
        "SOC 2 Type II certified",
        "Audit trails",
        "Compliance reporting",
        "Risk management",
      ],
    },
  ];

  const integrations = [
    { name: "Slack", category: "communication", logo: MessageCircle },
    { name: "Google Workspace", category: "productivity", logo: Mail },
    { name: "Microsoft 365", category: "productivity", logo: Calendar },
    { name: "Salesforce", category: "crm", logo: Users2 },
    { name: "Zoom", category: "communication", logo: Video },
    { name: "GitHub", category: "development", logo: GitBranch },
    { name: "Jira", category: "development", logo: Target },
    { name: "AWS", category: "infrastructure", logo: Cloud },
    { name: "Okta", category: "security", logo: ShieldCheck },
    { name: "QuickBooks", category: "accounting", logo: DollarSign },
    { name: "NetSuite", category: "accounting", logo: BarChart3 },
    { name: "Tableau", category: "analytics", logo: PieChart },
  ];

  const faqs = [
    {
      question: "How long does it take to implement Rippling?",
      answer:
        "Most companies are fully up and running within 1-2 weeks. Our onboarding team provides dedicated support to ensure a smooth transition. For larger enterprises, implementation typically takes 4-6 weeks depending on complexity and customization needs.",
    },
    {
      question: "Can I migrate my existing HR data?",
      answer:
        "Yes! We provide comprehensive data migration support. Our team will help you transfer all employee records, payroll history, benefits information, and historical data from your existing systems. We support migrations from all major HRIS platforms.",
    },
    {
      question: "Is Rippling compliant with international regulations?",
      answer:
        "Absolutely. Rippling is compliant with GDPR, SOC 2 Type II, HIPAA, and local regulations in 150+ countries. We maintain the highest security standards and undergo regular third-party audits to ensure compliance.",
    },
    {
      question: "What kind of support do you offer?",
      answer:
        "We offer 24/7 customer support via phone, email, and live chat. Enterprise customers also get a dedicated customer success manager. Our average response time is under 2 minutes, and our support team has a 98% satisfaction rating.",
    },
    {
      question: "Can I integrate Rippling with our existing tools?",
      answer:
        "Yes! Rippling integrates with 500+ business applications including Slack, Google Workspace, Salesforce, QuickBooks, and more. We also provide a robust API for custom integrations. Our engineering team can help with complex integration needs.",
    },
    {
      question: "How does pricing work?",
      answer:
        "Pricing is based on the number of employees and the modules you choose. We offer flexible monthly and annual plans. Contact our sales team for a custom quote tailored to your specific needs. All plans include free implementation and unlimited support.",
    },
    {
      question: "Is my data secure?",
      answer:
        "Security is our top priority. We use bank-level encryption (AES-256), maintain SOC 2 Type II certification, and store data in secure, redundant data centers. We also offer single sign-on (SSO), two-factor authentication, and role-based access controls.",
    },
    {
      question: "Can I try Rippling before committing?",
      answer:
        "Yes! We offer a free 14-day trial with full access to all features. No credit card required. During your trial, you'll have access to our onboarding team who can help you explore the platform and answer any questions.",
    },
  ];

  const useCases = [
    {
      title: "Onboard employees in 90 seconds",
      description:
        "Automatically provision email, apps, equipment, payroll, and benefits for new hires in a single workflow.",
      icon: UserPlus,
      color: "from-blue-500 to-cyan-500",
      metrics: [
        { label: "Time saved", value: "15 hours/hire" },
        { label: "Accuracy", value: "99.9%" },
        { label: "Employee satisfaction", value: "4.8/5" },
      ],
    },
    {
      title: "Manage global payroll",
      description:
        "Run payroll for employees and contractors in 150+ countries with automatic tax calculations and compliance.",
      icon: Globe2,
      color: "from-green-500 to-emerald-500",
      metrics: [
        { label: "Countries supported", value: "150+" },
        { label: "Compliance rate", value: "100%" },
        { label: "Processing time", value: "<2 mins" },
      ],
    },
    {
      title: "Secure your IT infrastructure",
      description:
        "Automatically manage device access, app permissions, and security policies from a single dashboard.",
      icon: Shield,
      color: "from-purple-500 to-pink-500",
      metrics: [
        { label: "Security incidents", value: "98% reduction" },
        { label: "Devices managed", value: "50,000+" },
        { label: "Apps secured", value: "500+" },
      ],
    },
    {
      title: "Control company spending",
      description:
        "Issue corporate cards, track expenses, and manage budgets with real-time visibility across all departments.",
      icon: CreditCard,
      color: "from-orange-500 to-red-500",
      metrics: [
        { label: "Cost savings", value: "30%" },
        { label: "Approval time", value: "90% faster" },
        { label: "Budget accuracy", value: "±2%" },
      ],
    },
  ];

  const comparisonFeatures = [
    {
      category: "HR Management",
      features: [
        { name: "Employee database", rippling: true, competitors: true },
        { name: "Time & attendance", rippling: true, competitors: true },
        { name: "Performance reviews", rippling: true, competitors: true },
        { name: "Org charts", rippling: true, competitors: false },
        { name: "Custom workflows", rippling: true, competitors: false },
      ],
    },
    {
      category: "Payroll",
      features: [
        { name: "Multi-country payroll", rippling: true, competitors: false },
        { name: "Contractor payments", rippling: true, competitors: true },
        { name: "Tax filing", rippling: true, competitors: true },
        { name: "Benefits admin", rippling: true, competitors: false },
        { name: "Same-day direct deposit", rippling: true, competitors: false },
      ],
    },
    {
      category: "IT Management",
      features: [
        { name: "Device management", rippling: true, competitors: false },
        { name: "App provisioning", rippling: true, competitors: false },
        { name: "Access control", rippling: true, competitors: false },
        { name: "Security monitoring", rippling: true, competitors: false },
        { name: "Zero-trust security", rippling: true, competitors: false },
      ],
    },
  ];

  const resources = [
    {
      type: "Guide",
      title: "The Complete Guide to HR Automation",
      description: "Learn how to automate your HR processes and save 20+ hours per week",
      duration: "15 min read",
      icon: BookOpen,
      color: "bg-blue-500",
    },
    {
      type: "Webinar",
      title: "Building a Remote-First Culture",
      description: "Best practices from companies managing distributed teams",
      duration: "45 min",
      icon: Video,
      color: "bg-purple-500",
    },
    {
      type: "Case Study",
      title: "How DoorDash Scaled to 10,000 Employees",
      description: "Behind the scenes of rapid growth with Rippling",
      duration: "10 min read",
      icon: FileText,
      color: "bg-green-500",
    },
    {
      type: "Template",
      title: "Employee Onboarding Checklist",
      description: "A comprehensive template for new hire onboarding",
      duration: "Download",
      icon: Download,
      color: "bg-orange-500",
    },
    {
      type: "Report",
      title: "2025 HR Technology Trends",
      description: "Research-backed insights on the future of work",
      duration: "20 min read",
      icon: TrendingUp,
      color: "bg-pink-500",
    },
    {
      type: "Calculator",
      title: "ROI Calculator",
      description: "Calculate your potential savings with Rippling",
      duration: "5 min",
      icon: BarChart3,
      color: "bg-cyan-500",
    },
  ];

  const pricingPlans = [
    {
      name: "Starter",
      description: "Perfect for small teams getting started",
      price: { monthly: 8, annual: 6 },
      features: [
        "Up to 50 employees",
        "Core HR features",
        "Time & attendance",
        "Basic payroll",
        "Email support",
        "Mobile app access",
      ],
      cta: "Start free trial",
      popular: false,
    },
    {
      name: "Professional",
      description: "For growing companies",
      price: { monthly: 15, annual: 12 },
      features: [
        "Up to 500 employees",
        "Everything in Starter",
        "Performance management",
        "Advanced analytics",
        "IT management",
        "Priority support",
        "Custom workflows",
        "API access",
      ],
      cta: "Start free trial",
      popular: true,
    },
    {
      name: "Enterprise",
      description: "For large organizations",
      price: { monthly: "Custom", annual: "Custom" },
      features: [
        "Unlimited employees",
        "Everything in Professional",
        "Dedicated success manager",
        "Custom integrations",
        "Advanced security",
        "SLA guarantees",
        "Onboarding assistance",
        "Training & workshops",
      ],
      cta: "Contact sales",
      popular: false,
    },
  ];

  const securityCertifications = [
    { name: "SOC 2 Type II", icon: ShieldCheck, description: "Annual security audits" },
    { name: "GDPR Compliant", icon: Shield, description: "EU data protection" },
    { name: "HIPAA Compliant", icon: Lock, description: "Healthcare security" },
    { name: "ISO 27001", icon: BadgeCheck, description: "Information security" },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="pt-24 pb-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-4xl mx-auto mb-16">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-full mb-8 animate-fade-in">
              <div className="flex -space-x-2">
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-400 to-purple-600 border-2 border-white"></div>
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-pink-400 to-pink-600 border-2 border-white"></div>
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600 border-2 border-white"></div>
              </div>
              <span className="text-sm font-medium text-gray-700">
                Trusted by 3,000+ companies • Rated 4.9/5
              </span>
            </div>

            {/* Heading */}
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-[1.1]">
              One platform for{" "}
              <span className="relative inline-block">
                <span className="relative z-10 bg-gradient-to-r from-[#402530] via-[#502D3C] to-[#602545] bg-clip-text text-transparent">
                  HR, IT & Finance
                </span>
                <svg className="absolute -bottom-2 left-0 w-full" height="12" viewBox="0 0 300 12" fill="none">
                  <path
                    d="M2 10C50 4 100 2 150 4C200 6 250 8 298 10"
                    stroke="url(#gradient)"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient id="gradient" x1="0" y1="0" x2="300" y2="0">
                      <stop offset="0%" stopColor="#402530" />
                      <stop offset="50%" stopColor="#502D3C" />
                      <stop offset="100%" stopColor="#602545" />
                    </linearGradient>
                  </defs>
                </svg>
              </span>
            </h1>

            <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
              Streamline your entire business operations with automated workflows. From hire to retire, manage everything
              in 90 seconds.
            </p>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
                <input
                  type="email"
                  placeholder="Enter your work email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full sm:w-80 px-5 py-4 rounded-lg border-2 border-gray-200 focus:border-[#402530] focus:outline-none text-gray-900 placeholder-gray-400 transition-all"
                />
                <button className="w-full sm:w-auto group px-8 py-4 bg-[#402530] hover:bg-[#502D3C] text-white font-semibold rounded-lg transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2">
                  Get started free
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-green-500" />
                <span>Free 14-day trial</span>
              </div>
              <div className="h-4 w-px bg-gray-300"></div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-green-500" />
                <span>No credit card required</span>
              </div>
              <div className="h-4 w-px bg-gray-300"></div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-green-500" />
                <span>Setup in minutes</span>
              </div>
            </div>
          </div>

          {/* Interactive Product Dashboard */}
          <div className="max-w-6xl mx-auto">
            <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden">
              {/* Product Tabs */}
              <div className="border-b border-gray-200 bg-gray-50">
                <div className="flex overflow-x-auto scrollbar-hide">
                  {products.map((product, idx) => {
                    const Icon = product.icon;
                    return (
                      <button
                        key={product.id}
                        onClick={() => {
                          setActiveProduct(idx);
                          setActiveFeature(0);
                        }}
                        className={`relative flex items-center gap-3 px-6 py-4 font-semibold transition-all whitespace-nowrap ${
                          activeProduct === idx
                            ? "text-[#402530] bg-white"
                            : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                        }`}
                      >
                        <div
                          className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all ${
                            activeProduct === idx ? `bg-gradient-to-br ${product.color}` : "bg-gray-200"
                          }`}
                        >
                          <Icon className={`h-5 w-5 ${activeProduct === idx ? "text-white" : "text-gray-600"}`} />
                        </div>
                        <span>{product.title}</span>
                        {activeProduct === idx && (
                          <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#402530] to-[#502D3C]"></div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Content Area */}
              <div className="grid lg:grid-cols-3 gap-0">
                {/* Feature Sidebar */}
                <div className="lg:col-span-1 border-r border-gray-200 bg-gray-50">
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{products[activeProduct].shortTitle}</h3>
                    <p className="text-sm text-gray-600 mb-6">{products[activeProduct].description}</p>

                    <div className="space-y-2">
                      {products[activeProduct].features.map((feature, idx) => {
                        const FeatureIcon = feature.icon;
                        return (
                          <button
                            key={idx}
                            onClick={() => setActiveFeature(idx)}
                            className={`w-full text-left p-4 rounded-xl transition-all ${
                              activeFeature === idx
                                ? `${products[activeProduct].bgColor} border-2 ${products[activeProduct].textColor.replace(
                                    "text",
                                    "border"
                                  )}`
                                : "bg-white border-2 border-transparent hover:border-gray-200"
                            }`}
                          >
                            <div className="flex items-start gap-3">
                              <div
                                className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 transition-all ${
                                  activeFeature === idx
                                    ? `bg-gradient-to-br ${products[activeProduct].color}`
                                    : "bg-gray-100"
                                }`}
                              >
                                <FeatureIcon
                                  className={`h-5 w-5 ${activeFeature === idx ? "text-white" : "text-gray-600"}`}
                                />
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="font-semibold text-gray-900 mb-1">{feature.title}</div>
                                <div className="text-xs text-gray-600">{feature.description}</div>
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Preview Area */}
                <div className="lg:col-span-2 bg-gradient-to-br from-gray-50 to-white p-8">
                  <div className="h-full flex flex-col">
                    {/* Feature Header */}
                    <div className="mb-6">
                      <div
                        className={`inline-flex items-center gap-2 px-3 py-1.5 ${products[activeProduct].bgColor} rounded-full mb-3`}
                      >
                        <Sparkles className={`h-4 w-4 ${products[activeProduct].textColor}`} />
                        <span className={`text-xs font-semibold ${products[activeProduct].textColor}`}>
                          {products[activeProduct].features[activeFeature].stats}
                        </span>
                      </div>
                      <h4 className="text-2xl font-bold text-gray-900 mb-2">
                        {products[activeProduct].features[activeFeature].title}
                      </h4>
                      <p className="text-gray-600">{products[activeProduct].features[activeFeature].description}</p>
                    </div>

                    {/* Mockup Visualization */}
                    <div className="flex-1 bg-white rounded-xl shadow-lg border border-gray-200 p-6 overflow-hidden">
                      {/* Dynamic Mockup Based on Product */}
                      {products[activeProduct].mockupType === "dashboard" && (
                        <div className="space-y-4 h-full">
                          <div className="grid grid-cols-3 gap-3">
                            {[1, 2, 3].map((i) => (
                              <div key={i} className={`${products[activeProduct].bgColor} rounded-lg p-4`}>
                                <div className="w-8 h-8 rounded-lg bg-white/50 mb-3"></div>
                                <div className="h-2 bg-white/70 rounded w-3/4 mb-2"></div>
                                <div className="h-4 bg-white rounded w-1/2"></div>
                              </div>
                            ))}
                          </div>
                          <div className="space-y-2">
                            {[1, 2, 3, 4].map((i) => (
                              <div
                                key={i}
                                className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                              >
                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-200 to-gray-300"></div>
                                <div className="flex-1">
                                  <div className="h-3 bg-gray-200 rounded w-1/3 mb-1.5"></div>
                                  <div className="h-2 bg-gray-200 rounded w-1/4"></div>
                                </div>
                                <div className="w-20 h-6 bg-gray-200 rounded"></div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {products[activeProduct].mockupType === "payroll" && (
                        <div className="space-y-4 h-full">
                          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg p-6 mb-4">
                            <div className="flex items-center justify-between mb-4">
                              <div>
                                <div className="h-3 bg-blue-200 rounded w-24 mb-2"></div>
                                <div className="h-8 bg-blue-300 rounded w-32"></div>
                              </div>
                              <div className="w-12 h-12 rounded-full bg-blue-200"></div>
                            </div>
                          </div>
                          <div className="space-y-3">
                            {[1, 2, 3].map((i) => (
                              <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                                <div className="flex items-center gap-3">
                                  <div className="w-8 h-8 rounded bg-gray-200"></div>
                                  <div>
                                    <div className="h-3 bg-gray-200 rounded w-24 mb-1.5"></div>
                                    <div className="h-2 bg-gray-200 rounded w-16"></div>
                                  </div>
                                </div>
                                <div className="h-6 bg-gray-200 rounded w-20"></div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {products[activeProduct].mockupType === "it" && (
                        <div className="space-y-4 h-full">
                          <div className="grid grid-cols-2 gap-3 mb-4">
                            {[1, 2].map((i) => (
                              <div key={i} className="bg-gradient-to-br from-violet-50 to-purple-50 rounded-lg p-4">
                                <div className="flex items-center gap-2 mb-3">
                                  <div className="w-8 h-8 rounded-lg bg-violet-200"></div>
                                  <div className="h-3 bg-violet-200 rounded w-16"></div>
                                </div>
                                <div className="h-2 bg-violet-200 rounded w-full mb-1"></div>
                                <div className="h-2 bg-violet-200 rounded w-2/3"></div>
                              </div>
                            ))}
                          </div>
                          <div className="space-y-2">
                            {[1, 2, 3].map((i) => (
                              <div key={i} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                                <div className="w-10 h-10 rounded-lg bg-gray-200"></div>
                                <div className="flex-1">
                                  <div className="h-3 bg-gray-200 rounded w-1/2 mb-1.5"></div>
                                  <div className="h-2 bg-gray-200 rounded w-1/3"></div>
                                </div>
                                <div className="flex gap-2">
                                  <div className="w-6 h-6 rounded bg-gray-200"></div>
                                  <div className="w-6 h-6 rounded bg-gray-200"></div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {products[activeProduct].mockupType === "spend" && (
                        <div className="space-y-4 h-full">
                          <div className="bg-gradient-to-br from-orange-500 to-red-600 rounded-xl p-6 text-white mb-4">
                            <div className="flex items-center justify-between mb-8">
                              <div className="h-3 bg-white/30 rounded w-20"></div>
                              <div className="w-10 h-10 rounded-lg bg-white/20"></div>
                            </div>
                            <div className="h-4 bg-white/30 rounded w-32 mb-2"></div>
                            <div className="h-8 bg-white/50 rounded w-40"></div>
                          </div>
                          <div className="space-y-2">
                            {[1, 2, 3, 4].map((i) => (
                              <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                <div className="flex items-center gap-3">
                                  <div className="w-8 h-8 rounded bg-orange-100"></div>
                                  <div>
                                    <div className="h-3 bg-gray-200 rounded w-20 mb-1"></div>
                                    <div className="h-2 bg-gray-200 rounded w-16"></div>
                                  </div>
                                </div>
                                <div className="h-6 bg-gray-200 rounded w-16"></div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Action Button */}
                    <div className="mt-6 flex items-center justify-between">
                      <button className="flex items-center gap-2 text-[#402530] font-semibold hover:gap-3 transition-all">
                        Explore {products[activeProduct].title}
                        <ArrowRight className="h-5 w-5" />
                      </button>
                      <div className="flex gap-2">
                        {products[activeProduct].features.map((_, idx) => (
                          <button
                            key={idx}
                            onClick={() => setActiveFeature(idx)}
                            className={`w-2 h-2 rounded-full transition-all ${
                              activeFeature === idx ? `bg-gradient-to-r ${products[activeProduct].color} w-8` : "bg-gray-300"
                            }`}
                          ></button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Logo Cloud */}
      <section className="py-16 bg-white border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <p className="text-center text-sm font-semibold text-gray-400 mb-10 uppercase tracking-wider">
            Powering operations for innovative companies
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
            {["Coinbase", "DoorDash", "Zendesk", "Notion", "Lattice", "Webflow"].map((company) => (
              <div
                key={company}
                className="text-center text-2xl font-bold text-gray-300 hover:text-gray-600 transition-colors cursor-pointer"
              >
                {company}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 via-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { value: "3,000+", label: "Companies", sublabel: "trust Rippling", icon: Building2 },
              { value: "150+", label: "Countries", sublabel: "supported", icon: Globe2 },
              { value: "90sec", label: "Onboarding", sublabel: "average time", icon: Clock },
              { value: "4.9/5", label: "Rating", sublabel: "on G2 & Capterra", icon: Star },
            ].map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div key={idx} className="text-center group">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br from-[#402530] to-[#502D3C] mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="h-7 w-7 text-white" />
                  </div>
                  <div className="text-5xl font-bold bg-gradient-to-r from-[#402530] to-[#502D3C] bg-clip-text text-transparent mb-2">
                    {stat.value}
                  </div>
                  <div className="text-lg font-semibold text-gray-900">{stat.label}</div>
                  <div className="text-sm text-gray-500">{stat.sublabel}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-50 rounded-full mb-6">
              <Rocket className="h-4 w-4 text-[#402530]" />
              <span className="text-sm font-semibold text-[#402530]">Use Cases</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">See what you can accomplish</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Real-world solutions for your biggest challenges
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {useCases.map((useCase, idx) => {
              const Icon = useCase.icon;
              return (
                <div
                  key={idx}
                  className="group relative bg-white rounded-2xl border-2 border-gray-200 hover:border-transparent hover:shadow-2xl transition-all overflow-hidden p-8"
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${useCase.color} opacity-0 group-hover:opacity-5 transition-opacity`}></div>
                  
                  <div className="relative">
                    <div className={`inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br ${useCase.color} mb-6`}>
                      <Icon className="h-7 w-7 text-white" />
                    </div>
                    
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">{useCase.title}</h3>
                    <p className="text-gray-600 mb-6 leading-relaxed">{useCase.description}</p>
                    
                    <div className="grid grid-cols-3 gap-4 mb-6">
                      {useCase.metrics.map((metric, i) => (
                        <div key={i} className="text-center p-3 bg-gray-50 rounded-lg">
                          <div className="text-2xl font-bold text-[#402530] mb-1">{metric.value}</div>
                          <div className="text-xs text-gray-600">{metric.label}</div>
                        </div>
                      ))}
                    </div>
                    
                    <button className="flex items-center gap-2 text-[#402530] font-semibold group-hover:gap-3 transition-all">
                      Learn more
                      <ArrowRight className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 rounded-full mb-6">
              <Building2 className="h-4 w-4 text-blue-600" />
              <span className="text-sm font-semibold text-blue-600">Industries</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Built for your industry</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Industry-specific solutions tailored to your needs
            </p>
          </div>

          {/* Industry Tabs */}
          <div className="flex justify-center mb-12">
            <div className="inline-flex bg-gray-100 rounded-xl p-1">
              {industries.map((industry, idx) => {
                const Icon = industry.icon;
                return (
                  <button
                    key={idx}
                    onClick={() => setActiveIndustry(idx)}
                    className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${
                      activeIndustry === idx
                        ? "bg-white text-[#402530] shadow-md"
                        : "text-gray-600 hover:text-gray-900"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    <span className="hidden sm:inline">{industry.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Industry Content */}
          <div className="max-w-5xl mx-auto">
            <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
              <div className={`bg-gradient-to-br ${industries[activeIndustry].color} p-8 text-white`}>
                <div className="flex items-start justify-between mb-6">
                  <div className="flex-1">
                    <h3 className="text-3xl font-bold mb-2">{industries[activeIndustry].name}</h3>
                    <p className="text-white/90 text-lg">{industries[activeIndustry].description}</p>
                  </div>
                  <div className="w-16 h-16 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                    {(() => {
                      const Icon = industries[activeIndustry].icon;
                      return <Icon className="h-8 w-8" />;
                    })()}
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  {Object.entries(industries[activeIndustry].stats).map(([key, value], i) => (
                    <div key={i} className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
                      <div className="text-2xl font-bold mb-1">{value}</div>
                      <div className="text-sm text-white/80 capitalize">{key.replace(/([A-Z])/g, " $1").trim()}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-8">
                <h4 className="text-lg font-bold text-gray-900 mb-4">Key Features</h4>
                <div className="grid sm:grid-cols-2 gap-3">
                  {industries[activeIndustry].features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                      <CheckCircle2 className="h-5 w-5 text-green-500 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex items-center gap-4">
                  <button className="px-6 py-3 bg-[#402530] hover:bg-[#502D3C] text-white font-semibold rounded-lg transition-all">
                    View case study
                  </button>
                  <button className="px-6 py-3 border-2 border-gray-200 hover:border-gray-300 text-gray-900 font-semibold rounded-lg transition-all">
                    Talk to an expert
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Platform Capabilities */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-50 rounded-full mb-6">
              <Settings className="h-4 w-4 text-[#402530]" />
              <span className="text-sm font-semibold text-[#402530]">Platform</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Built for scale and flexibility</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Enterprise-grade platform that grows with your business
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {platformFeatures.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <div
                  key={idx}
                  className="group relative p-6 rounded-xl bg-white border-2 border-gray-200 hover:border-transparent hover:shadow-xl transition-all cursor-pointer"
                >
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-5 rounded-xl transition-opacity`}
                  ></div>
                  <div
                    className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} mb-4 group-hover:scale-110 transition-transform`}
                  >
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
                  <div className="mt-4 flex items-center text-[#402530] font-medium text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                    Learn more
                    <ChevronRight className="h-4 w-4 ml-1" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Integrations Section */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-50 rounded-full mb-6">
              <Link2 className="h-4 w-4 text-green-600" />
              <span className="text-sm font-semibold text-green-600">Integrations</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Connect your favorite tools</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              500+ pre-built integrations with the tools you already use
            </p>
          </div>

          {/* Integration Categories */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {["all", "communication", "productivity", "crm", "development", "infrastructure", "security", "accounting", "analytics"].map(
              (category) => (
                <button
                  key={category}
                  onClick={() => setActiveIntegrationCategory(category)}
                  className={`px-5 py-2 rounded-full font-medium transition-all ${
                    activeIntegrationCategory === category
                      ? "bg-[#402530] text-white shadow-lg"
                      : "bg-white border-2 border-gray-200 text-gray-700 hover:border-gray-300"
                  }`}
                >
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </button>
              )
            )}
          </div>

          {/* Integration Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {integrations
              .filter((int) => activeIntegrationCategory === "all" || int.category === activeIntegrationCategory)
              .map((integration, idx) => {
                const Logo = integration.logo;
                return (
                  <div
                    key={idx}
                    className="group bg-white rounded-xl border-2 border-gray-200 hover:border-[#402530] hover:shadow-lg transition-all p-6 flex flex-col items-center justify-center cursor-pointer"
                  >
                    <div className="w-12 h-12 rounded-lg bg-gray-100 group-hover:bg-[#402530] flex items-center justify-center mb-3 transition-colors">
                      <Logo className="h-6 w-6 text-gray-600 group-hover:text-white transition-colors" />
                    </div>
                    <div className="text-sm font-semibold text-gray-900 text-center">{integration.name}</div>
                  </div>
                );
              })}
          </div>

          <div className="text-center mt-12">
            <button className="inline-flex items-center gap-2 px-6 py-3 bg-[#402530] hover:bg-[#502D3C] text-white font-semibold rounded-lg transition-all">
              View all integrations
              <ExternalLink className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-50 rounded-full mb-6">
              <BarChart3 className="h-4 w-4 text-orange-600" />
              <span className="text-sm font-semibold text-orange-600">Comparison</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">How we compare</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              See how Rippling stacks up against other platforms
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-8">
            {comparisonFeatures.map((category, idx) => (
              <div key={idx} className="bg-white rounded-2xl border-2 border-gray-200 overflow-hidden">
                <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
                  <h3 className="text-lg font-bold text-gray-900">{category.category}</h3>
                </div>
                <div className="divide-y divide-gray-200">
                  {category.features.map((feature, i) => (
                    <div key={i} className="grid grid-cols-3 gap-4 px-6 py-4 items-center hover:bg-gray-50 transition-colors">
                      <div className="col-span-1 text-gray-700 font-medium">{feature.name}</div>
                      <div className="flex items-center justify-center">
                        {feature.rippling ? (
                          <div className="flex items-center gap-2 text-green-600">
                            <CheckCircle2 className="h-5 w-5" />
                            <span className="font-semibold text-sm">Rippling</span>
                          </div>
                        ) : (
                          <X className="h-5 w-5 text-gray-300" />
                        )}
                      </div>
                      <div className="flex items-center justify-center">
                        {feature.competitors ? (
                          <Check className="h-5 w-5 text-gray-400" />
                        ) : (
                          <X className="h-5 w-5 text-gray-300" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button className="px-8 py-4 bg-[#402530] hover:bg-[#502D3C] text-white font-semibold rounded-lg transition-all shadow-lg">
              See full comparison
            </button>
          </div>
        </div>
      </section>

      {/* Security & Compliance */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-50 rounded-full mb-6">
              <Shield className="h-4 w-4 text-red-600" />
              <span className="text-sm font-semibold text-red-600">Security & Compliance</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Enterprise-grade security</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Your data is protected with the highest security standards
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {securityCertifications.map((cert, idx) => {
              const Icon = cert.icon;
              return (
                <div key={idx} className="bg-white rounded-xl border-2 border-gray-200 p-6 text-center hover:shadow-lg transition-all">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-br from-red-500 to-pink-500 mb-4">
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{cert.name}</h3>
                  <p className="text-sm text-gray-600">{cert.description}</p>
                </div>
              );
            })}
          </div>

          <div className="bg-white rounded-2xl border-2 border-gray-200 p-8 lg:p-12">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Security features</h3>
                <div className="space-y-4">
                  {[
                    "256-bit AES encryption for data at rest",
                    "TLS 1.3 for data in transit",
                    "Single Sign-On (SSO) with SAML 2.0",
                    "Two-factor authentication (2FA)",
                    "Role-based access control (RBAC)",
                    "Automated security monitoring",
                    "Regular third-party audits",
                    "99.99% uptime SLA",
                  ].map((feature, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-gradient-to-br from-[#402530] to-[#502D3C] rounded-xl p-8 text-white">
                <Lock className="h-12 w-12 mb-6 opacity-90" />
                <h4 className="text-2xl font-bold mb-4">Enterprise Security Package</h4>
                <p className="text-white/90 mb-6 leading-relaxed">
                  Get advanced security features including dedicated infrastructure, custom security policies, and priority
                  security support.
                </p>
                <ul className="space-y-3 mb-6">
                  {[
                    "Dedicated security team",
                    "Custom data retention policies",
                    "Advanced threat protection",
                    "Incident response SLA",
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <Check className="h-5 w-5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <button className="w-full px-6 py-3 bg-white text-[#402530] font-semibold rounded-lg hover:bg-gray-100 transition-all">
                  Learn more
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-50 rounded-full mb-6">
              <DollarSign className="h-4 w-4 text-purple-600" />
              <span className="text-sm font-semibold text-purple-600">Pricing</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Simple, transparent pricing</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Choose the plan that's right for your team
            </p>

            {/* Pricing Toggle */}
            <div className="inline-flex items-center bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setActivePricingPlan("monthly")}
                className={`px-6 py-2 rounded-md font-semibold transition-all ${
                  activePricingPlan === "monthly" ? "bg-white text-[#402530] shadow-sm" : "text-gray-600"
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setActivePricingPlan("annual")}
                className={`px-6 py-2 rounded-md font-semibold transition-all ${
                  activePricingPlan === "annual" ? "bg-white text-[#402530] shadow-sm" : "text-gray-600"
                }`}
              >
                Annual
                <span className="ml-2 text-xs bg-green-100 text-green-700 px-2 py-1 rounded">Save 25%</span>
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {pricingPlans.map((plan: any, idx: number) => (
              <div
                key={idx}
                className={`relative bg-white rounded-2xl border-2 transition-all ${
                  plan.popular
                    ? "border-[#402530] shadow-2xl scale-105"
                    : "border-gray-200 hover:border-gray-300 hover:shadow-lg"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="bg-gradient-to-r from-[#402530] to-[#502D3C] text-white px-4 py-1 rounded-full text-sm font-semibold">
                      Most Popular
                    </div>
                  </div>
                )}

                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <p className="text-gray-600 mb-6">{plan.description}</p>

                  <div className="mb-6">
                    {typeof plan.price[activePricingPlan] === "number" ? (
                      <>
                        <span className="text-5xl font-bold text-gray-900">${plan.price[activePricingPlan]}</span>
                        <span className="text-gray-600 ml-2">/employee/month</span>
                      </>
                    ) : (
                      <span className="text-5xl font-bold text-gray-900">{plan.price[activePricingPlan]}</span>
                    )}
                  </div>

                  <button
                    className={`w-full py-3 rounded-lg font-semibold transition-all mb-6 ${
                      plan.popular
                        ? "bg-[#402530] hover:bg-[#502D3C] text-white"
                        : "bg-gray-100 hover:bg-gray-200 text-gray-900"
                    }`}
                  >
                    {plan.cta}
                  </button>

                  <div className="space-y-3">
                    {plan.features.map((feature: any, i: number) => (
                      <div key={i} className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700 text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-gray-600 mb-4">Need a custom plan?</p>
            <button className="px-6 py-3 border-2 border-gray-300 hover:border-[#402530] text-gray-900 font-semibold rounded-lg transition-all">
              Contact sales
            </button>
          </div>
        </div>
      </section>

      {/* Resources Section */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-50 rounded-full mb-6">
              <BookOpen className="h-4 w-4 text-cyan-600" />
              <span className="text-sm font-semibold text-cyan-600">Resources</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Learn and grow with us</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Guides, templates, and insights to help you succeed
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {resources.map((resource, idx) => {
              const Icon = resource.icon;
              return (
                <div
                  key={idx}
                  className="group bg-white rounded-xl border-2 border-gray-200 hover:border-gray-300 hover:shadow-lg transition-all overflow-hidden cursor-pointer"
                >
                  <div className={`${resource.color} p-6 flex items-center justify-center`}>
                    <Icon className="h-12 w-12 text-white" />
                  </div>
                  <div className="p-6">
                    <div className="text-sm font-semibold text-gray-500 mb-2">{resource.type}</div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-[#402530] transition-colors">
                      {resource.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4">{resource.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">{resource.duration}</span>
                      <ArrowRight className="h-5 w-5 text-gray-400 group-hover:text-[#402530] group-hover:translate-x-1 transition-all" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <button className="inline-flex items-center gap-2 px-6 py-3 bg-[#402530] hover:bg-[#502D3C] text-white font-semibold rounded-lg transition-all">
              Visit resource center
              <ExternalLink className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-yellow-50 rounded-full mb-6">
              <Star className="h-4 w-4 text-yellow-600 fill-yellow-600" />
              <span className="text-sm font-semibold text-yellow-600">Customer Stories</span>
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Loved by teams worldwide</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                quote:
                  "Rippling transformed how we manage our global workforce. What used to take days now takes minutes.",
                author: "Sarah Johnson",
                role: "VP of Operations",
                company: "TechCorp",
                rating: 5,
              },
              {
                quote: "The automation capabilities are incredible. We've reduced our HR admin time by 80%.",
                author: "Michael Chen",
                role: "Head of People",
                company: "StartupXYZ",
                rating: 5,
              },
              {
                quote: "Finally, one platform that does it all. No more switching between 10 different tools.",
                author: "Emily Rodriguez",
                role: "CFO",
                company: "GrowthCo",
                rating: 5,
              },
            ].map((testimonial, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200 hover:shadow-xl transition-all">
                <div className="flex gap-1 mb-6">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <blockquote className="text-gray-700 mb-6 leading-relaxed">"{testimonial.quote}"</blockquote>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#402530] to-[#502D3C]"></div>
                  <div>
                    <div className="font-semibold text-gray-900">{testimonial.author}</div>
                    <div className="text-sm text-gray-600">
                      {testimonial.role}, {testimonial.company}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-50 rounded-full mb-6">
              <HelpCircle className="h-4 w-4 text-indigo-600" />
              <span className="text-sm font-semibold text-indigo-600">FAQ</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Frequently asked questions</h2>
            <p className="text-xl text-gray-600">Everything you need to know about Rippling</p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div key={idx} className="bg-white rounded-xl border-2 border-gray-200 overflow-hidden">
                <button
                  onClick={() => setActiveFaq(activeFaq === idx ? null : idx as any)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
                >
                  <span className="font-semibold text-gray-900 pr-8">{faq.question}</span>
                  {activeFaq === idx ? (
                    <ChevronUp className="h-5 w-5 text-gray-600 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-gray-600 flex-shrink-0" />
                  )}
                </button>
                {activeFaq === idx && (
                  <div className="px-6 pb-5">
                    <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-12 text-center bg-white rounded-xl border-2 border-gray-200 p-8">
            <HeadphonesIcon className="h-12 w-12 text-[#402530] mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">Still have questions?</h3>
            <p className="text-gray-600 mb-6">Our team is here to help you 24/7</p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <button className="px-6 py-3 bg-[#402530] hover:bg-[#502D3C] text-white font-semibold rounded-lg transition-all">
                Contact support
              </button>
              <button className="px-6 py-3 border-2 border-gray-300 hover:border-gray-400 text-gray-900 font-semibold rounded-lg transition-all">
                Schedule a call
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#402530] via-[#502D3C] to-[#602545]"></div>

        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6">
          <div className="bg-white/10 backdrop-blur-md rounded-3xl border border-white/20 p-12 lg:p-16">
            <div className="text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full mb-8">
                <Sparkles className="h-4 w-4 text-yellow-300" />
                <span className="text-sm font-medium text-white">Join 3,000+ companies</span>
              </div>

              <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">Ready to transform your business?</h2>
              <p className="text-xl text-gray-200 mb-10 max-w-2xl mx-auto">
                See why leading companies choose Rippling to streamline their operations
              </p>

              <div className="max-w-xl mx-auto">
                <div className="flex flex-col sm:flex-row gap-4 mb-6">
                  <input
                    type="email"
                    placeholder="Enter your work email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="flex-1 px-6 py-4 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white/50 bg-white shadow-xl"
                  />
                  <button className="px-8 py-4 bg-white hover:bg-gray-100 text-[#402530] font-semibold rounded-xl transition-all shadow-xl hover:scale-105 flex items-center justify-center gap-2">
                    Get started
                    <ArrowRight className="h-5 w-5" />
                  </button>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-gray-200">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Free 14-day trial</span>
                  </div>
                  <div className="h-4 w-px bg-white/30"></div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>No credit card required</span>
                  </div>
                </div>
              </div>

              <div className="mt-12 pt-12 border-t border-white/20">
                <div className="flex flex-wrap items-center justify-center gap-8 text-white/80">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-white mb-1">4.9/5</div>
                    <div className="text-sm">on G2</div>
                  </div>
                  <div className="h-12 w-px bg-white/20"></div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-white mb-1">98%</div>
                    <div className="text-sm">satisfaction</div>
                  </div>
                  <div className="h-12 w-px bg-white/20"></div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-white mb-1">24/7</div>
                    <div className="text-sm">support</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-12 gap-8 mb-12">
            <div className="md:col-span-4">
              <div className="flex items-center gap-2 mb-4">
                <svg width="32" height="32" viewBox="0 0 28 28" fill="none" className="text-white">
                  <rect x="4" y="4" width="8" height="8" rx="1.5" fill="currentColor" />
                  <rect x="16" y="4" width="8" height="8" rx="1.5" fill="currentColor" />
                  <rect x="4" y="16" width="8" height="8" rx="1.5" fill="currentColor" />
                  <rect x="16" y="16" width="8" height="8" rx="1.5" fill="currentColor" />
                </svg>
                <span className="text-xl font-bold text-white">RIPPLING</span>
              </div>
              <p className="text-sm mb-6 leading-relaxed">
                One platform to run your entire business—HR, IT, and Finance unified.
              </p>
              <div className="flex gap-3">
                {["Twitter", "LinkedIn", "GitHub"].map((social) => (
                  <a
                    key={social}
                    href="#"
                    className="w-10 h-10 rounded-lg bg-gray-800 hover:bg-gray-700 flex items-center justify-center transition-colors"
                    aria-label={social}
                  >
                    <div className="w-5 h-5 bg-gray-600 rounded"></div>
                  </a>
                ))}
              </div>
            </div>

            {[
              {
                title: "Products",
                links: ["HCM", "Payroll", "IT Management", "Spend", "Analytics"],
              },
              {
                title: "Solutions",
                links: ["Startups", "Enterprise", "Healthcare", "Retail", "Technology"],
              },
              {
                title: "Resources",
                links: ["Blog", "Case Studies", "Help Center", "API Docs", "Webinars"],
              },
              {
                title: "Company",
                links: ["About", "Careers", "Press", "Partners", "Contact"],
              },
            ].map((column, idx) => (
              <div key={idx} className="md:col-span-2">
                <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">{column.title}</h3>
                <ul className="space-y-3">
                  {column.links.map((link, i) => (
                    <li key={i}>
                      <a href="#" className="hover:text-white transition-colors text-sm">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="border-t border-gray-800 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-sm">© 2025 Rippling. All rights reserved.</p>
              <div className="flex gap-6 text-sm">
                <a href="#" className="hover:text-white transition-colors">
                  Privacy Policy
                </a>
                <a href="#" className="hover:text-white transition-colors">
                  Terms of Service
                </a>
                <a href="#" className="hover:text-white transition-colors">
                  Security
                </a>
                <a href="#" className="hover:text-white transition-colors">
                  Cookie Policy
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>

      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.6s ease-out;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
};

export default LandingPage;
