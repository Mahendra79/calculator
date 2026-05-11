export const calculators = [
  {
    id: "bmi",
    slug: "bmi-calculator",
    live: true,
    category: "Health",
    categorySlug: "health",
    title: "BMI Calculator",
    shortTitle: "BMI",
    heroTitle: "BMI Calculator",
    heroSubtitle: "Check body mass index instantly with metric or imperial inputs.",
    description:
      "Use this free BMI calculator to estimate body mass index from height and weight, review the standard formula, and understand the result in plain language.",
    metaTitle: "BMI Calculator | Free Body Mass Index Tool",
    metaDescription:
      "Calculate BMI instantly with a fast, mobile-friendly body mass index calculator. Supports metric and imperial units, explains the formula, and keeps inputs private in the browser.",
    eyebrow: "Health Calculator",
    intro: [
      "This BMI calculator gives a quick estimate of body mass index using the standard formula based on height and weight. It is designed for fast use, clear interpretation, and private in-browser calculation so visitors can get a result without sending personal details anywhere.",
      "Body mass index is commonly used as a screening tool because it is simple and easy to compare across populations. It can help indicate whether weight is low, typical, or elevated relative to height, but it should not be treated as a diagnosis on its own.",
      "Use the result as a starting point. If a number raises concerns, or if the context is more complex because of age, muscle mass, pregnancy, or medical conditions, a qualified health professional can provide a fuller assessment."
    ],
    form: {
      title: "Enter your measurements",
      helpText: "Switch between metric and imperial units at any time. Results update automatically when the inputs are valid.",
      fields: [
        {
          name: "unitSystem",
          label: "Unit system",
          type: "select",
          options: [
            { value: "metric", label: "Metric (cm, kg)" },
            { value: "imperial", label: "Imperial (ft, in, lb)" }
          ]
        },
        {
          name: "heightCm",
          label: "Height (cm)",
          type: "number",
          min: 50,
          max: 260,
          step: 0.1,
          placeholder: "e.g. 175",
          group: "metric",
          required: true
        },
        {
          name: "weightKg",
          label: "Weight (kg)",
          type: "number",
          min: 10,
          max: 400,
          step: 0.1,
          placeholder: "e.g. 70",
          group: "metric",
          required: true
        },
        {
          name: "heightFt",
          label: "Height (ft)",
          type: "number",
          min: 1,
          max: 8,
          step: 1,
          placeholder: "e.g. 5",
          group: "imperial",
          required: false
        },
        {
          name: "heightIn",
          label: "Height (in)",
          type: "number",
          min: 0,
          max: 11.9,
          step: 0.1,
          placeholder: "e.g. 9",
          group: "imperial",
          required: false
        },
        {
          name: "weightLb",
          label: "Weight (lb)",
          type: "number",
          min: 22,
          max: 880,
          step: 0.1,
          placeholder: "e.g. 154",
          group: "imperial",
          required: false
        }
      ]
    },
    result: {
      title: "Your result",
      intro: "Enter valid values to see BMI, the standard BMI category, and a healthy weight range for your height."
    },
    highlights: [
      "Works with metric and imperial units",
      "Calculates instantly in the browser",
      "Shows BMI category and healthy weight range"
    ],
    formula: {
      equation: "BMI = weight (kg) / [height (m)]²",
      title: "How the BMI formula works",
      paragraphs: [
        "Body mass index divides weight in kilograms by height in meters squared. This standard method is used widely because it is simple and easy to apply consistently.",
        "When imperial units are entered, the calculator first converts feet, inches, and pounds into metric values before applying the same formula.",
        "The output is then compared with the standard adult BMI categories used for general screening: underweight, healthy weight, overweight, and obesity."
      ],
      notes: [
        "Under 18.5: Underweight",
        "18.5 to 24.9: Healthy weight",
        "25.0 to 29.9: Overweight",
        "30.0 and above: Obesity"
      ]
    },
    faq: [
      {
        question: "What is BMI used for?",
        answer:
          "BMI is commonly used as a quick screening measure to compare weight relative to height. It can help flag whether further review may be useful, but it is not a diagnosis."
      },
      {
        question: "Is a healthy BMI the same for everyone?",
        answer:
          "Not exactly. Standard adult BMI ranges are useful for broad screening, but age, body composition, ethnicity, pregnancy, and medical context can all matter."
      },
      {
        question: "Can I use feet, inches, and pounds?",
        answer:
          "Yes. Switch the unit system to imperial and the calculator will convert those values automatically before calculating BMI."
      },
      {
        question: "Does BMI measure body fat directly?",
        answer:
          "No. BMI estimates weight relative to height. It does not directly measure body fat percentage, muscle mass, or overall fitness."
      },
      {
        question: "Why does the page show a healthy weight range?",
        answer:
          "The healthy weight range is derived from the standard BMI interval of 18.5 to 24.9 for the entered height. It provides quick context for the result."
      },
      {
        question: "Should I make medical decisions from BMI alone?",
        answer:
          "No. BMI is useful as a general signal, but medical decisions should take fuller health context into account."
      }
    ],
    related: [
      {
        title: "Calorie Calculator",
        text: "Estimate daily calorie needs from age, size, and activity level.",
        href: "/#health",
        badge: "Coming soon"
      },
      {
        title: "Body Fat Calculator",
        text: "Add another body-composition estimate for visitors who want more detail.",
        href: "/#health",
        badge: "Coming soon"
      },
      {
        title: "BMR Calculator",
        text: "Support related health queries with resting energy estimates.",
        href: "/#health",
        badge: "Coming soon"
      }
    ],
    blogLinks: [
      "/blog/how-bmi-should-fit-into-a-health-check/",
      "/blog/why-fast-mobile-calculators-win-more-repeat-visitors/"
    ]
  }
];

export const calculatorIndex = calculators
  .filter((calculator) => calculator.live)
  .map((calculator) => ({
    title: calculator.title,
    description: calculator.description,
    href: `/calculators/${calculator.slug}/`,
    category: calculator.category
  }));
