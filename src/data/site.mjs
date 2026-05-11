export const baseUrl = "https://www.calculatorhub.example";

export const site = {
  name: "CalculatorHub",
  shortName: "CH",
  tagline: "Fast, Accurate, Free Online Calculators",
  description:
    "CalculatorHub publishes fast, trustworthy, frontend-only calculators with clear explanations, useful content, and clean design.",
  launchYear: "2026",
  contactEmail: "hello@calculatorhub.example",
  logoMark: "CH",
  primaryNavigation: [
    { label: "Home", href: "/" },
    { label: "BMI Calculator", href: "/calculators/bmi-calculator/" },
    { label: "Blog", href: "/blog/" },
    { label: "About", href: "/about/" }
  ],
  categoryLinks: [
    { label: "Finance", href: "/#finance" },
    { label: "Health", href: "/#health" },
    { label: "Education", href: "/#education" },
    { label: "Math", href: "/#math" },
    { label: "Utility Tools", href: "/#utility-tools" }
  ],
  categoryCards: [
    {
      slug: "finance",
      name: "Finance",
      description:
        "Loan, savings, mortgage, ROI, and payment calculators designed for fast decision-making.",
      countLabel: "48 planned calculators",
      featuredLinks: [
        { label: "EMI Calculator", href: "/#finance" },
        { label: "Compound Interest", href: "/#finance" }
      ]
    },
    {
      slug: "health",
      name: "Health",
      description:
        "Body, nutrition, fitness, and wellness calculators with practical guidance and plain-language explanations.",
      countLabel: "1 live tool, 35 planned",
      featuredLinks: [
        { label: "BMI Calculator", href: "/calculators/bmi-calculator/" },
        { label: "Calorie Calculator", href: "/#health" }
      ]
    },
    {
      slug: "education",
      name: "Education",
      description:
        "Grade, GPA, study planning, and exam support tools built for students, parents, and teachers.",
      countLabel: "30 planned calculators",
      featuredLinks: [
        { label: "GPA Calculator", href: "/#education" },
        { label: "Percentage Calculator", href: "/#education" }
      ]
    },
    {
      slug: "math",
      name: "Math",
      description:
        "Reliable everyday math helpers for percentages, fractions, geometry, algebra, and conversions.",
      countLabel: "52 planned calculators",
      featuredLinks: [
        { label: "Percentage Calculator", href: "/#math" },
        { label: "Area Calculator", href: "/#math" }
      ]
    },
    {
      slug: "utility-tools",
      name: "Utility Tools",
      description:
        "Time, date, conversion, productivity, and practical web tools that solve small problems quickly.",
      countLabel: "38 planned calculators",
      featuredLinks: [
        { label: "Age Calculator", href: "/#utility-tools" },
        { label: "Unit Converter", href: "/#utility-tools" }
      ]
    }
  ],
  trustPoints: [
    {
      title: "Accurate formulas",
      text: "Each calculator is built around standard formulas and accompanied by a plain-English explanation."
    },
    {
      title: "Free to use",
      text: "No paywall, no forced signup, and no unnecessary friction between the user and the result."
    },
    {
      title: "Mobile friendly",
      text: "Every layout is optimized for small screens, touch input, and fast scanning on the go."
    },
    {
      title: "Privacy focused",
      text: "Calculations happen in the browser, so personal input stays on the device."
    },
    {
      title: "Fast results",
      text: "Minimal scripts and lightweight pages keep the experience quick and responsive."
    },
    {
      title: "No signup required",
      text: "Visitors can land, calculate, read, and leave without creating an account."
    }
  ],
  homeFaqs: [
    {
      question: "Are the calculators free to use?",
      answer:
        "Yes. CalculatorHub is built for open access, so visitors can use every published calculator without creating an account or paying a fee."
    },
    {
      question: "How accurate are the results?",
      answer:
        "The results are based on standard formulas and the values entered by the user. We also explain the method behind each tool so visitors can understand what is being calculated."
    },
    {
      question: "Do you store what I type into a calculator?",
      answer:
        "No server-side processing is used in this starter site. Inputs are handled in the browser, which keeps calculations private by default."
    },
    {
      question: "Can I use the site on mobile?",
      answer:
        "Yes. The layout is optimized for phones, tablets, and desktops with generous spacing, touch-friendly controls, and readable typography."
    },
    {
      question: "Why include articles around calculators?",
      answer:
        "Helpful content improves clarity, supports SEO, and helps visitors understand when and how to use a tool rather than just showing a number."
    },
    {
      question: "Can more calculators be added later without redesigning the site?",
      answer:
        "Yes. The site is generated from reusable templates and data objects so new calculators can be added with minimal structural changes."
    }
  ],
  footerLinks: [
    { label: "About", href: "/about/" },
    { label: "Contact", href: "/contact/" },
    { label: "Privacy Policy", href: "/privacy-policy/" },
    { label: "Terms", href: "/terms-of-use/" },
    { label: "Disclaimer", href: "/disclaimer/" },
    { label: "Sitemap", href: "/sitemap.xml" }
  ]
};
