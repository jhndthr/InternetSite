(() => {
  const form = document.getElementById("central-application-form");
  if (!form) return;

  const region = document.getElementById("region");
  const account = document.getElementById("account_type");
  const service = document.getElementById("service_type");
  const packageSelect = document.getElementById("requested_package");
  const packageDetail = document.getElementById("package-detail");
  const corporateFields = document.getElementById("corporate-fields");
  const feedback = document.getElementById("application-feedback");
  const submitButton = document.getElementById("submit-application");
  const steps = [...document.querySelectorAll(".application-step")];
  let currentStep = 1;

  const regionalResidential = {
    Luzon: {
      Fibermaxx: [
        ["Fibermaxx 400 Mbps", "₱1,299/month", "Unlimited fiber, free digital cable access up to 100+ channels, Wi-Fi mesh subject to need and availability, plus ₱100 monthly maintenance fee."],
        ["Fibermaxx 600 Mbps", "₱1,599/month", "Unlimited fiber, free digital cable access up to 100+ channels, Wi-Fi mesh subject to need and availability, plus ₱100 monthly maintenance fee."],
        ["Fibermaxx 800 Mbps", "₱1,899/month", "Unlimited fiber, free digital cable access up to 100+ channels, Wi-Fi mesh subject to need and availability, plus ₱100 monthly maintenance fee."],
        ["Fibermaxx 1 Gbps", "₱2,199/month", "Unlimited fiber, free digital cable access up to 100+ channels, Wi-Fi mesh subject to need and availability, plus ₱100 monthly maintenance fee."]
      ],
      Hybrid: [
        ["Hybrid Fiber Coaxial 75 Mbps", "₱1,299/month", "Unlimited connection, free cable TV access up to 100+ channels, Wi-Fi mesh subject to need and availability, plus ₱100 monthly maintenance fee."],
        ["Hybrid Fiber Coaxial 100 Mbps", "₱1,599/month", "Unlimited connection, free cable TV access up to 100+ channels, Wi-Fi mesh subject to need and availability, plus ₱100 monthly maintenance fee."]
      ]
    },
    Visayas: {
      Fibermaxx: [
        ["Visayas Fiber 100 Mbps", "₱999/month", "Unlimited fiber connection, high-speed internet access, Wi-Fi modem included, plus ₱100 monthly maintenance fee."],
        ["Visayas Fiber 200 Mbps", "₱1,299/month", "Unlimited fiber connection, high-speed internet access, Wi-Fi modem included, plus ₱100 monthly maintenance fee."],
        ["Visayas Fiber 300 Mbps", "₱1,599/month", "Unlimited fiber connection, high-speed internet access, Wi-Fi modem included, plus ₱100 monthly maintenance fee."]
      ],
      Hybrid: [
        ["Visayas Hybrid 50 Mbps", "₱899/month", "Hybrid fiber coaxial connection, cable TV access, Wi-Fi modem included, plus ₱100 monthly maintenance fee."],
        ["Visayas Hybrid 100 Mbps", "₱1,199/month", "Hybrid fiber coaxial connection, cable TV access, Wi-Fi modem included, plus ₱100 monthly maintenance fee."]
      ]
    },
    Mindanao: {
      Fibermaxx: [
        ["Mindanao Fiber 100 Mbps", "₱999/month", "Unlimited fiber connection, high-speed internet access, Wi-Fi modem included, plus ₱100 monthly maintenance fee."],
        ["Mindanao Fiber 200 Mbps", "₱1,299/month", "Unlimited fiber connection, high-speed internet access, Wi-Fi modem included, plus ₱100 monthly maintenance fee."],
        ["Mindanao Fiber 300 Mbps", "₱1,599/month", "Unlimited fiber connection, high-speed internet access, Wi-Fi modem included, plus ₱100 monthly maintenance fee."]
      ],
      Hybrid: [
        ["Mindanao Hybrid 50 Mbps", "₱899/month", "Hybrid fiber coaxial connection, cable TV access, Wi-Fi modem included, plus ₱100 monthly maintenance fee."],
        ["Mindanao Hybrid 100 Mbps", "₱1,199/month", "Hybrid fiber coaxial connection, cable TV access, Wi-Fi modem included, plus ₱100 monthly maintenance fee."]
      ]
    }
  };

  const cablePackages = [
    ["Digital Cable Standard", "₱550/month", "80+ digital and local channels; one digital set-top box included."],
    ["Digital Cable HD Plus", "₱750/month", "100+ channels including premium HD; one HD digital receiver and remote included."]
  ];

  // Corporate products below follow the currently published Corporate page.
  // These options are shown for the selected region; confirm operational availability before launch.
  const corporateBusiness = [
    ["TRABAHOME 200", "₱1,499/month", "Up to 200 Mbps; Wi-Fi 6 high-speed modem; assigned static IP with separate IP blocking."],
    ["TRABAHOME 400", "₱1,799/month", "Up to 400 Mbps; Wi-Fi 6 high-speed modem; assigned static IP with separate IP blocking."],
    ["TRABAHOME 600", "₱2,099/month", "Up to 600 Mbps; includes PIP; Wi-Fi 6 high-speed modem; assigned static IP with separate IP blocking."],
    ["RCBiZ-1599", "₱1,599/month", "Up to 300 Mbps; Wi-Fi 6 high-speed modem."],
    ["RCBiZ-1899", "₱1,899/month", "Up to 500 Mbps; Wi-Fi 6 high-speed modem."],
    ["RCBiZ-2199", "₱2,199/month", "Up to 600 Mbps; Wi-Fi 6 high-speed modem."],
    ["RCBiZ-3899", "₱3,899/month", "Up to 600 Mbps; Wi-Fi 6 high-speed modem; assigned static IP with separate IP blocking."]
  ];
  const enterprisePackages = [
    ["Leased Line", "Request a quotation", "Dedicated data connection with fixed bandwidth."],
    ["Bandwidth on Demand", "Request a quotation", "Additional capacity to accommodate traffic demands for a certain period."],
    ["E-Line", "Request a quotation", "Point-to-point / last-mile connectivity solution."],
    ["Dark Fiber", "Request a quotation", "Unlit fiber optic infrastructure solution."]
  ];
  const prepaidPackages = [
    ["Corporate Prepaid — UNLI", "₱25 / 1 day", "Unlimited prepaid package; 1-day validity."],
    ["Corporate Prepaid — 25GB", "₱79 / 3 days", "25 GB data; 3-day validity."],
    ["Corporate Prepaid — 50GB", "₱199 / 7 days", "50 GB data; 7-day validity."],
    ["Corporate Prepaid — 100GB", "₱349 / 15 days", "100 GB data; 15-day validity."]
  ];

  const serviceOptions = {
    Residential: ["Fibermaxx", "Hybrid", "Cable Only"],
    Corporate: ["Fibermaxx", "Hybrid", "Cable Only", "Business Internet (TRABAHOME / RCBiZ)", "Enterprise Solutions", "Corporate Prepaid"]
  };

  function fillSelect(select, placeholder, options) {
    select.innerHTML = "";
    const first = document.createElement("option");
    first.value = "";
    first.textContent = placeholder;
    select.appendChild(first);
    options.forEach(value => {
      const option = document.createElement("option");
      option.value = value;
      option.textContent = value;
      select.appendChild(option);
    });
  }

  function packageList() {
    const r = region.value;
    const a = account.value;
    const s = service.value;
    if (!r || !a || !s) return [];
    if (s === "Cable Only") return cablePackages;
    if (s === "Fibermaxx" || s === "Hybrid") {
      return (regionalResidential[r] && regionalResidential[r][s]) || [];
    }
    if (a === "Corporate" && s === "Business Internet (TRABAHOME / RCBiZ)") return corporateBusiness;
    if (a === "Corporate" && s === "Enterprise Solutions") return enterprisePackages;
    if (a === "Corporate" && s === "Corporate Prepaid") return prepaidPackages;
    return [];
  }

  function updatePackageOptions() {
    packageSelect.innerHTML = '<option value="">Select an available package</option>';
    const list = packageList();
    list.forEach((item, index) => {
      const option = document.createElement("option");
      option.value = item[0];
      option.textContent = `${item[0]} — ${item[1]}`;
      option.dataset.price = item[1];
      option.dataset.note = item[2];
      packageSelect.appendChild(option);
    });
    packageSelect.disabled = list.length === 0;
    if (!list.length) {
      packageSelect.innerHTML = '<option value="">Select region, account and subscription type first</option>';
    }
    packageDetail.classList.add("hide");
  }

  function updateServiceOptions() {
    const options = serviceOptions[account.value] || [];
    fillSelect(service, region.value && account.value ? "Select subscription type" : "Select region and account type first", options);
    service.disabled = !(region.value && account.value);
    packageSelect.disabled = true;
    packageSelect.innerHTML = '<option value="">Select subscription type first</option>';
    packageDetail.classList.add("hide");
  }

  function updateCorporateFields() {
    const isCorporate = account.value === "Corporate";
    corporateFields.classList.toggle("hide", !isCorporate);
    corporateFields.querySelectorAll(".corporate-required").forEach(input => {
      input.required = isCorporate;
    });
    const residentType = document.getElementById("resident_type");
    if (isCorporate) {
      residentType.value = "Not Applicable - Corporate";
      residentType.disabled = false;
      residentType.required = false;
    } else {
      residentType.disabled = false;
      residentType.required = true;
      if (residentType.value === "Not Applicable - Corporate") residentType.value = "";
    }
  }

  region.addEventListener("change", () => {
    updateServiceOptions();
    if (account.value) {
      updateServiceOptions();
      if (selectionParam) applyPrefilledPackage();
    }
  });
  account.addEventListener("change", () => {
    updateCorporateFields();
    updateServiceOptions();
    if (region.value && selectionParam) applyPrefilledPackage();
  });
  service.addEventListener("change", updatePackageOptions);
  packageSelect.addEventListener("change", () => {
    const option = packageSelect.selectedOptions[0];
    if (!option || !option.value) {
      packageDetail.classList.add("hide");
      return;
    }
    document.getElementById("package-detail-name").textContent = option.value;
    document.getElementById("package-detail-price").textContent = option.dataset.price || "";
    document.getElementById("package-detail-note").textContent = option.dataset.note || "";
    packageDetail.classList.remove("hide");
  });

  function setStep(step) {
    currentStep = step;
    steps.forEach(section => section.classList.toggle("hide", Number(section.dataset.step) !== step));
    [1,2,3].forEach(n => {
      const dot = document.getElementById(`step-dot-${n}`);
      dot.classList.toggle("active", n === step);
      dot.classList.toggle("done", n < step);
      const label = document.getElementById(`step-label-${n}`);
      if (label) label.classList.toggle("text-slate-800", n === step);
      if (label) label.classList.toggle("text-slate-500", n !== step);
    });
    feedback.classList.add("hide");
    window.scrollTo({ top: document.querySelector(".application-step:not(.hide)").getBoundingClientRect().top + window.scrollY - 24, behavior: "smooth" });
  }

  function validateCurrentStep() {
    const active = steps.find(section => Number(section.dataset.step) === currentStep);
    const fields = [...active.querySelectorAll("input, select, textarea")].filter(el => !el.disabled && el.type !== "file" ? true : el.type === "file" && el.required);
    for (const field of fields) {
      if (!field.checkValidity()) {
        field.reportValidity();
        field.focus();
        return false;
      }
    }
    if (currentStep === 1 && !packageSelect.value) {
      packageSelect.setCustomValidity("Please select an available package.");
      packageSelect.reportValidity();
      packageSelect.focus();
      return false;
    }
    packageSelect.setCustomValidity("");
    return true;
  }

  document.querySelectorAll(".next-step").forEach(button => button.addEventListener("click", () => {
    if (validateCurrentStep()) setStep(Math.min(3, currentStep + 1));
  }));
  document.querySelectorAll(".prev-step").forEach(button => button.addEventListener("click", () => setStep(Math.max(1, currentStep - 1))));

  function showFeedback(message, success = false) {
    feedback.className = `rounded-2xl p-5 text-sm ${success ? "border border-emerald-200 bg-emerald-50 text-emerald-800" : "border border-amber-200 bg-amber-50 text-amber-900"}`;
    feedback.textContent = message;
    feedback.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  form.addEventListener("submit", async event => {
    event.preventDefault();
    if (currentStep !== 3) return;
    if (!validateCurrentStep()) return;
    if (!form.reportValidity()) return;

    const maxSize = 5 * 1024 * 1024;
    for (const id of ["proof_of_billing", "valid_id"]) {
      const file = document.getElementById(id).files[0];
      if (file && file.size > maxSize) {
        showFeedback(`${file.name} is larger than 5 MB. Please choose a smaller file.`);
        return;
      }
    }

    submitButton.disabled = true;
    submitButton.innerHTML = '<span class="inline-block animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></span> Sending application...';
    try {
      const response = await fetch("api/submit-application.php", {
        method: "POST",
        body: new FormData(form),
        headers: { "Accept": "application/json" }
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.success) {
        throw new Error(result.message || "The application could not be submitted. Please try again later.");
      }
      const successMessage = `Application submitted successfully. Your reference number is ${result.reference}. Please keep this reference for your records.`;
      form.reset();
      document.getElementById("application_date").value = new Date().toISOString().slice(0,10);
      region.value = "";
      account.value = "";
      service.disabled = true;
      packageSelect.disabled = true;
      service.innerHTML = '<option value="">Select region and account type first</option>';
      packageSelect.innerHTML = '<option value="">Select subscription type first</option>';
      packageDetail.classList.add("hide");
      updateCorporateFields();
      setStep(1);
      showFeedback(successMessage, true);
    } catch (error) {
      showFeedback(error.message + " The website backend must be configured before applications can be received.");
    } finally {
      submitButton.disabled = false;
      submitButton.innerHTML = '<i data-lucide="send" class="w-4 h-4"></i> Submit Application';
      if (window.lucide) window.lucide.createIcons();
    }
  });

  // Pre-fill region and package when an existing package card sends the customer here.
  const params = new URLSearchParams(window.location.search);
  const regionParam = params.get("region");
  const selectionParam = params.get("selection") || "";
  const lowerSelection = selectionParam.toLowerCase();
  if (regionParam) region.value = ["luzon","visayas","mindanao"].includes(regionParam.toLowerCase())
    ? regionParam.charAt(0).toUpperCase() + regionParam.slice(1).toLowerCase() : "";
  if (params.get("account") === "Corporate" || lowerSelection.includes("corporate")) {
    account.value = "Corporate";
  }
  document.getElementById("application_date").value = new Date().toISOString().slice(0,10);
  updateCorporateFields();

  function applyPrefilledPackage() {
    if (!region.value || !account.value || !selectionParam) return;
    updateServiceOptions();
    if (lowerSelection.includes("cable")) service.value = "Cable Only";
    else if (lowerSelection.includes("hybrid")) service.value = "Hybrid";
    else if (lowerSelection.includes("trabahome") || lowerSelection.includes("rcbiz")) service.value = "Business Internet (TRABAHOME / RCBiZ)";
    else if (lowerSelection.includes("leased") || lowerSelection.includes("bandwidth") || lowerSelection.includes("e-line") || lowerSelection.includes("dark fiber")) service.value = "Enterprise Solutions";
    else if (lowerSelection.includes("prepaid")) service.value = "Corporate Prepaid";
    else if (lowerSelection.includes("corporate")) service.value = "Business Internet (TRABAHOME / RCBiZ)";
    else service.value = "Fibermaxx";
    updatePackageOptions();
    const match = [...packageSelect.options].find(option => lowerSelection.includes(option.value.toLowerCase()));
    if (match) {
      packageSelect.value = match.value;
      packageSelect.dispatchEvent(new Event("change"));
    }
  }
  if (region.value && account.value) applyPrefilledPackage();
  else if (region.value) updateServiceOptions();

  if (window.lucide) window.lucide.createIcons();
})();
