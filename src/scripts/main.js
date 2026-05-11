const numberFormatter = new Intl.NumberFormat("en-US", {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1
});

document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initSearch();
  initCalculatorPage();
});

function initNavigation() {
  const toggle = document.querySelector("[data-nav-toggle]");
  const panel = document.querySelector("[data-header-panel]");

  if (!toggle || !panel) {
    return;
  }

  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!isOpen));
    panel.dataset.open = String(!isOpen);
  });

  panel.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      toggle.setAttribute("aria-expanded", "false");
      delete panel.dataset.open;
    });
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 960) {
      toggle.setAttribute("aria-expanded", "false");
      delete panel.dataset.open;
    }
  });
}

function initSearch() {
  const dataNode = document.getElementById("search-index-data");

  if (!dataNode) {
    return;
  }

  let searchIndex = [];

  try {
    searchIndex = JSON.parse(dataNode.textContent || "[]");
  } catch {
    searchIndex = [];
  }

  document.querySelectorAll("[data-site-search-form]").forEach((form) => {
    const input = form.querySelector("[data-search-input]");
    const status = form.querySelector("[data-search-status]");

    if (!input || !status) {
      return;
    }

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const query = normalize(input.value);

      if (!query) {
        status.textContent = "Enter a calculator or guide name.";
        return;
      }

      const match = findSearchMatch(searchIndex, query);

      if (match) {
        window.location.href = match.href;
        return;
      }

      status.textContent = "No matching page is live yet.";
    });

    input.addEventListener("input", () => {
      status.textContent = "";
    });
  });
}

function findSearchMatch(items, query) {
  const exact = items.find((item) => normalize(item.title) === query);

  if (exact) {
    return exact;
  }

  const titleMatch = items.find((item) => normalize(item.title).startsWith(query));

  if (titleMatch) {
    return titleMatch;
  }

  return items.find((item) =>
    normalize([item.title, item.description, item.category].filter(Boolean).join(" ")).includes(query)
  );
}

function normalize(value) {
  return String(value || "").trim().toLowerCase();
}

function initCalculatorPage() {
  const calculatorId = document.body.dataset.calculatorId;

  if (calculatorId === "bmi") {
    initBmiCalculator();
  }
}

function initBmiCalculator() {
  const form = document.querySelector("[data-calculator-form]");
  const unitSelect = form?.querySelector("[data-unit-select]");

  if (!form || !unitSelect) {
    return;
  }

  const fields = [...form.querySelectorAll("[data-field-group]")];
  const resultValue = document.querySelector("[data-result-value]");
  const resultStatus = document.querySelector("[data-result-status]");
  const resultSummary = document.querySelector("[data-result-summary]");
  const resultRange = document.querySelector("[data-result-range]");
  const resultUnits = document.querySelector("[data-result-units]");

  const inputs = {
    heightCm: form.elements.namedItem("heightCm"),
    weightKg: form.elements.namedItem("weightKg"),
    heightFt: form.elements.namedItem("heightFt"),
    heightIn: form.elements.namedItem("heightIn"),
    weightLb: form.elements.namedItem("weightLb")
  };

  function setActiveGroup(nextGroup) {
    fields.forEach((field) => {
      const input = field.querySelector("input");
      const isActive = field.dataset.fieldGroup === nextGroup;

      field.hidden = !isActive;
      if (input) {
        input.disabled = !isActive;
        input.required = isActive;
      }
    });

    resultUnits.textContent = nextGroup === "metric" ? "Metric" : "Imperial";
  }

  function isComplete() {
    const activeGroup = unitSelect.value;

    if (activeGroup === "metric") {
      return Boolean(inputs.heightCm.value && inputs.weightKg.value);
    }

    return Boolean(inputs.heightFt.value && inputs.heightIn.value !== "" && inputs.weightLb.value);
  }

  function getMetricValues() {
    const heightCm = parseNumber(inputs.heightCm.value);
    const weightKg = parseNumber(inputs.weightKg.value);

    if (!heightCm || !weightKg) {
      return null;
    }

    return {
      heightM: heightCm / 100,
      weightKg,
      rangeUnit: "kg",
      unitLabel: "Metric"
    };
  }

  function getImperialValues() {
    const heightFt = parseNumber(inputs.heightFt.value);
    const heightIn = parseNumber(inputs.heightIn.value);
    const weightLb = parseNumber(inputs.weightLb.value);

    if (heightFt === null || heightIn === null || weightLb === null) {
      return null;
    }

    const totalInches = heightFt * 12 + heightIn;

    if (totalInches <= 0) {
      return null;
    }

    return {
      heightM: totalInches * 0.0254,
      weightKg: weightLb * 0.45359237,
      rangeUnit: "lb",
      unitLabel: "Imperial"
    };
  }

  function calculate() {
    const values = unitSelect.value === "metric" ? getMetricValues() : getImperialValues();

    if (!values || values.heightM <= 0 || values.weightKg <= 0) {
      return null;
    }

    const bmi = values.weightKg / (values.heightM * values.heightM);
    const healthyMinKg = 18.5 * values.heightM * values.heightM;
    const healthyMaxKg = 24.9 * values.heightM * values.heightM;
    const status = getBmiStatus(bmi);
    const rangeText =
      values.rangeUnit === "kg"
        ? `${formatNumber(healthyMinKg)} kg to ${formatNumber(healthyMaxKg)} kg`
        : `${formatNumber(healthyMinKg * 2.2046226218)} lb to ${formatNumber(healthyMaxKg * 2.2046226218)} lb`;

    return {
      bmi,
      status,
      rangeText,
      unitLabel: values.unitLabel
    };
  }

  function renderEmpty() {
    resultValue.textContent = "--";
    resultStatus.textContent = "Waiting for input";
    resultStatus.dataset.tone = "neutral";
    resultSummary.textContent =
      "Enter valid height and weight values to see BMI, category, and a healthy weight range.";
    resultRange.textContent = "--";
    resultUnits.textContent = unitSelect.value === "metric" ? "Metric" : "Imperial";
  }

  function renderCalculation() {
    if (!isComplete() || !form.checkValidity()) {
      renderEmpty();
      return;
    }

    const output = calculate();

    if (!output) {
      renderEmpty();
      return;
    }

    resultValue.textContent = formatNumber(output.bmi);
    resultStatus.textContent = output.status.label;
    resultStatus.dataset.tone = output.status.tone;
    resultSummary.textContent = `${output.status.summary} For your height, a BMI between 18.5 and 24.9 corresponds to about ${output.rangeText}.`;
    resultRange.textContent = output.rangeText;
    resultUnits.textContent = output.unitLabel;
  }

  unitSelect.addEventListener("change", () => {
    setActiveGroup(unitSelect.value);
    renderCalculation();
  });

  form.addEventListener("input", () => {
    renderCalculation();
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!form.reportValidity()) {
      return;
    }

    renderCalculation();
  });

  form.addEventListener("reset", () => {
    window.requestAnimationFrame(() => {
      unitSelect.value = "metric";
      setActiveGroup("metric");
      renderEmpty();
    });
  });

  setActiveGroup("metric");
  renderEmpty();
}

function getBmiStatus(bmi) {
  if (bmi < 18.5) {
    return {
      label: "Underweight",
      tone: "soft",
      summary: "This falls below the standard adult healthy BMI range."
    };
  }

  if (bmi < 25) {
    return {
      label: "Healthy weight",
      tone: "success",
      summary: "This sits within the standard adult healthy BMI range."
    };
  }

  if (bmi < 30) {
    return {
      label: "Overweight",
      tone: "warning",
      summary: "This is above the standard adult healthy BMI range."
    };
  }

  return {
    label: "Obesity",
    tone: "warning",
    summary: "This is well above the standard adult healthy BMI range."
  };
}

function parseNumber(value) {
  if (value === "" || value === null || value === undefined) {
    return null;
  }

  const parsed = Number.parseFloat(value);
  return Number.isFinite(parsed) ? parsed : null;
}

function formatNumber(value) {
  return numberFormatter.format(value);
}
