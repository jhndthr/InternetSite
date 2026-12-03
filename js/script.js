
lucide.createIcons();

// ==========================================
// ADAPTIVE STICKY HEADER
// ==========================================

const header = document.getElementById('main-header');
const brandTitle = document.getElementById('brand-title');
const brandSubtitle = document.getElementById('brand-subtitle');
const desktopNav = document.getElementById('desktop-nav');
const supportBtn = document.getElementById('header-support-btn');
const ctaBtn = document.getElementById('header-cta-btn');
const heroSection = document.getElementById('home');

function updateHeaderTheme() {
    if (!header || !heroSection) return;

    const heroBottom = heroSection.offsetTop + heroSection.offsetHeight - 80;

    if (window.scrollY > heroBottom) {
        if (brandTitle) brandTitle.className = "font-display font-extrabold text-xl tracking-tight text-white flex items-center gap-1.5 transition-colors";
        if (brandSubtitle) brandSubtitle.className = "text-[10px] uppercase tracking-[0.2em] text-slate-400 font-semibold -mt-1 transition-colors";
        if (desktopNav) desktopNav.className = "hidden md:flex items-center justify-center gap-8 text-sm font-semibold text-slate-300 transition-colors";
        if (supportBtn) supportBtn.className = "hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-white px-3.5 py-2 rounded-xl border border-white/15 hover:bg-white/10 transition";
        if (ctaBtn) ctaBtn.className = "inline-flex items-center gap-2 bg-white text-obsidian hover:bg-electricCyan hover:text-white font-bold text-xs sm:text-sm px-4 sm:px-5 py-2.5 rounded-xl transition-all shadow-md cursor-pointer";
    } else {
        if (brandTitle) brandTitle.className = "font-display font-extrabold text-xl tracking-tight text-white flex items-center gap-1.5 transition-colors";
        if (brandSubtitle) brandSubtitle.className = "text-[10px] uppercase tracking-[0.2em] text-slate-400 font-semibold -mt-1 transition-colors";
        if (desktopNav) desktopNav.className = "hidden md:flex items-center justify-center gap-8 text-sm font-semibold text-slate-300 transition-colors";
        if (supportBtn) supportBtn.className = "hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-white px-3.5 py-2 rounded-xl border border-white/15 hover:bg-white/10 transition";
        if (ctaBtn) ctaBtn.className = "inline-flex items-center gap-2 bg-white text-obsidian hover:bg-electricCyan hover:text-white font-bold text-xs sm:text-sm px-4 sm:px-5 py-2.5 rounded-xl transition-all shadow-md cursor-pointer";
    }

    header.style.setProperty('background', 'transparent', 'important');
    header.style.setProperty('background-color', 'transparent', 'important');
    header.style.setProperty('backdrop-filter', 'none', 'important');
    header.style.setProperty('-webkit-backdrop-filter', 'none', 'important');
    header.style.setProperty('border', 'none', 'important');
    header.style.setProperty('box-shadow', 'none', 'important');
}

window.addEventListener('scroll', updateHeaderTheme);
updateHeaderTheme();

// ==========================================
// MOBILE MENU
// ==========================================

const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });
}

// ==========================================
// KONEKTODO PLANS - REGIONAL PACKAGES
// ==========================================

let activePlanRegion = 'luzon';
let activePlanType = 'bundle';


const plansData = {
    luzon: {
        bundle: [
            {
                name: "Fibrmaxx 400",
                speed: "400 Mbps",
                price: "1,299",
                tag: "400 Mbps Plan",
                popular: true,
                features: [
                    "Unlimited Fiber Connection",
                    "FREE Cable TV Access (up to 100+ Channels)",
                    "FREE 1 Wi-Fi Mesh (Subject to need and availability)",
                    "₱100 Monthly Maintenance Fee"
                ]
            },
            {
                name: "Fibrmaxx 600",
                speed: "600 Mbps",
                price: "1,599",
                tag: "600 Mbps Plan",
                popular: false,
                features: [
                    "Unlimited Fiber Connection",
                    "FREE Cable TV Access (up to 100+ Channels)",
                    "FREE 1 Wi-Fi Mesh (Subject to need and availability)",
                    "₱100 Monthly Maintenance Fee"
                ]
            },
            {
                name: "Fibrmaxx 800",
                speed: "800 Mbps",
                price: "1,899",
                tag: "800 Mbps Plan",
                popular: false,
                features: [
                    "Unlimited Fiber Connection",
                    "FREE Cable TV Access (up to 100+ Channels)",
                    "FREE 1 Wi-Fi Mesh (Subject to need and availability)",
                    "₱100 Monthly Maintenance Fee"
                ]
            },
            {
                name: "Fibrmaxx 1 Gbps",
                speed: "1 Gbps",
                price: "2,199",
                tag: "Maximum Speed",
                popular: false,
                features: [
                    "Unlimited Fiber Connection",
                    "FREE Cable TV Access (up to 100+ Channels)",
                    "FREE 1 Wi-Fi Mesh (Subject to need and availability)",
                    "₱100 Monthly Maintenance Fee"
                ]
            }
        ],
        fiber: [
            {
                name: "Hybrid Fiber Coaxial 75",
                speed: "75 Mbps",
                price: "1,299",
                tag: "75 Mbps Plan",
                popular: false,
                features: [
                    "Unlimited Fiber Connection",
                    "FREE Cable TV Access (up to 100+ Channels)",
                    "FREE Wi-Fi Mesh (Subject to need and availability)",
                    "₱100 Monthly Maintenance Fee"
                ]
            },
            {
                name: "Hybrid Fiber Coaxial 100",
                speed: "100 Mbps",
                price: "1,599",
                tag: "100 Mbps Plan",
                popular: true,
                features: [
                    "Unlimited Fiber Connection",
                    "FREE Cable TV Access (up to 100+ Channels)",
                    "FREE Wi-Fi Mesh (Subject to need and availability)",
                    "₱100 Monthly Maintenance Fee"
                ]
            }
        ]
    },

    visayas: {
        bundle: [
            {
                name: "Visayas Fiber 100",
                speed: "100 Mbps",
                price: "999",
                tag: "TEMPORARY PACKAGE",
                popular: false,
                features: [
                    "Unlimited Fiber Connection",
                    "High-Speed Internet Access",
                    "Wi-Fi Modem Included",
                    "₱100 Monthly Maintenance Fee"
                ]
            },
            {
                name: "Visayas Fiber 200",
                speed: "200 Mbps",
                price: "1,299",
                tag: "TEMPORARY PACKAGE",
                popular: true,
                features: [
                    "Unlimited Fiber Connection",
                    "High-Speed Internet Access",
                    "Wi-Fi Modem Included",
                    "₱100 Monthly Maintenance Fee"
                ]
            },
            {
                name: "Visayas Fiber 300",
                speed: "300 Mbps",
                price: "1,599",
                tag: "TEMPORARY PACKAGE",
                popular: false,
                features: [
                    "Unlimited Fiber Connection",
                    "High-Speed Internet Access",
                    "Wi-Fi Modem Included",
                    "₱100 Monthly Maintenance Fee"
                ]
            }
        ],
        fiber: [
            {
                name: "Visayas Hybrid 50",
                speed: "50 Mbps",
                price: "899",
                tag: "TEMPORARY PACKAGE",
                popular: false,
                features: [
                    "Hybrid Fiber Coaxial Connection",
                    "Cable TV Access",
                    "Wi-Fi Modem Included",
                    "₱100 Monthly Maintenance Fee"
                ]
            },
            {
                name: "Visayas Hybrid 100",
                speed: "100 Mbps",
                price: "1,199",
                tag: "TEMPORARY PACKAGE",
                popular: true,
                features: [
                    "Hybrid Fiber Coaxial Connection",
                    "Cable TV Access",
                    "Wi-Fi Modem Included",
                    "₱100 Monthly Maintenance Fee"
                ]
            }
        ]
    },

    mindanao: {
        bundle: [
            {
                name: "Mindanao Fiber 100",
                speed: "100 Mbps",
                price: "999",
                tag: "TEMPORARY PACKAGE",
                popular: false,
                features: [
                    "Unlimited Fiber Connection",
                    "High-Speed Internet Access",
                    "Wi-Fi Modem Included",
                    "₱100 Monthly Maintenance Fee"
                ]
            },
            {
                name: "Mindanao Fiber 200",
                speed: "200 Mbps",
                price: "1,299",
                tag: "TEMPORARY PACKAGE",
                popular: true,
                features: [
                    "Unlimited Fiber Connection",
                    "High-Speed Internet Access",
                    "Wi-Fi Modem Included",
                    "₱100 Monthly Maintenance Fee"
                ]
            },
            {
                name: "Mindanao Fiber 300",
                speed: "300 Mbps",
                price: "1,599",
                tag: "TEMPORARY PACKAGE",
                popular: false,
                features: [
                    "Unlimited Fiber Connection",
                    "High-Speed Internet Access",
                    "Wi-Fi Modem Included",
                    "₱100 Monthly Maintenance Fee"
                ]
            }
        ],
        fiber: [
            {
                name: "Mindanao Hybrid 50",
                speed: "50 Mbps",
                price: "899",
                tag: "TEMPORARY PACKAGE",
                popular: false,
                features: [
                    "Hybrid Fiber Coaxial Connection",
                    "Cable TV Access",
                    "Wi-Fi Modem Included",
                    "₱100 Monthly Maintenance Fee"
                ]
            },
            {
                name: "Mindanao Hybrid 100",
                speed: "100 Mbps",
                price: "1,199",
                tag: "TEMPORARY PACKAGE",
                popular: true,
                features: [
                    "Hybrid Fiber Coaxial Connection",
                    "Cable TV Access",
                    "Wi-Fi Modem Included",
                    "₱100 Monthly Maintenance Fee"
                ]
            }
        ]
    }
};


// REGION LABELS
const planRegionLabels = {
    luzon: "Luzon Packages",
    visayas: "Visayas Packages",
    mindanao: "Mindanao Packages"
};

// UPDATE REGION TABS
function updateRegionTabs(region) {
    document.querySelectorAll('.plan-region-tab').forEach(tab => {
        const isActive = tab.dataset.region === region;

        tab.classList.toggle('is-active', isActive);
        tab.setAttribute('aria-selected', String(isActive));
    });

    const regionLabel = document.getElementById('plan-region-label');

    if (regionLabel) {
        regionLabel.textContent = planRegionLabels[region] || "Available Packages";
    }
}

// UPDATE PLAN TYPE BUTTONS
function updatePlanTypeButtons(mode) {
    const btnBundle = document.getElementById('btn-bundle');
    const btnFiber = document.getElementById('btn-fiber');

    if (!btnBundle || !btnFiber) return;

    const activeClass = "px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all bg-royalBlue text-white shadow-md cursor-pointer";
    const inactiveClass = "px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all text-slate-600 hover:text-slate-900 cursor-pointer";

    btnBundle.className = mode === 'bundle' ? activeClass : inactiveClass;
    btnFiber.className = mode === 'fiber' ? activeClass : inactiveClass;
}

// RENDER PLANS
function renderPlans(mode = activePlanType) {
    const grid = document.getElementById('plans-grid');

    if (!grid) return;

    activePlanType = mode;

    const regionPlans = plansData[activePlanRegion];

    if (!regionPlans) return;

    const list = regionPlans[mode] || [];

    updatePlanTypeButtons(mode);

    // COMING SOON PLACEHOLDER
    if (list.length === 0) {
        grid.innerHTML = `
            <div class="col-span-full flex flex-col items-center justify-center text-center bg-white border border-slate-200 rounded-3xl px-6 py-14 sm:py-20 shadow-sm">

                <div class="w-16 h-16 rounded-2xl bg-blue-50 flex items-center justify-center mb-5">
                    <i data-lucide="construction" class="w-8 h-8 text-royalBlue"></i>
                </div>

                <span class="inline-flex items-center gap-2 bg-orange-50 text-orange-600 px-4 py-1.5 rounded-full text-[10px] font-extrabold uppercase tracking-widest mb-4">
                    <span class="w-2 h-2 rounded-full bg-orange-500 animate-pulse"></span>
                    Coming Soon
                </span>

                <h3 class="font-display font-extrabold text-2xl sm:text-3xl text-slate-900">
                    ${planRegionLabels[activePlanRegion]}
                </h3>

                <p class="text-sm text-slate-500 max-w-md mt-3 leading-relaxed">
                    We're preparing our ${activePlanRegion.charAt(0).toUpperCase() + activePlanRegion.slice(1)} packages.
                    Stay tuned for updates on available plans and services in your area.
                </p>

                <a href="#coverage"
                   class="mt-7 inline-flex items-center gap-2 bg-royalBlue hover:bg-electricCyan text-white font-bold text-sm px-6 py-3 rounded-xl transition-all">
                    Check Area Coverage
                    <i data-lucide="arrow-right" class="w-4 h-4"></i>
                </a>

            </div>
        `;

        if (window.lucide) lucide.createIcons();

        return;
    }

    // NORMAL PLAN CARDS
    grid.innerHTML = list.map(plan => `
        <div class="${plan.popular
            ? 'popular-light-card scale-[1.02]'
            : 'bg-white border border-slate-200 hover:border-royalBlue/40 hover:shadow-xl'
        } rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300">

            <div>
                <div class="flex items-center justify-between gap-2 mb-4">
                    <span class="text-[11px] font-bold uppercase tracking-wider ${
                        plan.popular
                            ? 'bg-gradient-to-r from-telstraCoral to-orange-500 text-white shadow-sm'
                            : 'bg-blue-50 text-royalBlue'
                    } px-3 py-1 rounded-full">
                        ${plan.tag}
                    </span>

                    <span class="text-xs font-semibold text-slate-500">
                        Unli Data
                    </span>
                </div>

                <h3 class="font-display font-bold text-lg text-slate-700">
                    ${plan.name}
                </h3>

                <div class="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 mt-1 tracking-tight">
                    ${plan.speed}
                </div>

                <div class="mt-5 p-4 rounded-2xl bg-slate-50 border border-slate-200">
                    <div class="flex items-baseline gap-1.5">
                        <span class="text-xs font-semibold text-slate-500">
                            Monthly Rate:
                        </span>

                        <span class="font-display font-extrabold text-2xl text-telstraCoral">
                            ₱${plan.price}
                        </span>
                    </div>

                    <div class="text-xs text-slate-600 mt-0.5">
                        Per Month
                    </div>
                </div>

                <ul class="mt-6 space-y-3 text-xs sm:text-sm text-slate-600">
                    ${plan.features.map(feat => `
                        <li class="flex items-start gap-2.5">
                            <i data-lucide="check" class="w-4 h-4 text-royalBlue shrink-0 mt-0.5"></i>
                            <span>${feat}</span>
                        </li>
                    `).join('')}
                </ul>
            </div>

            <button
                type="button"
                onclick="openApplyModal('${plan.name} (${plan.speed}) — ₱${plan.price}/mo + ₱100 Monthly Maintenance Fee')"
                class="mt-8 w-full py-3.5 px-4 rounded-xl font-bold text-sm transition-all cursor-pointer ${
                    plan.popular
                        ? 'bg-gradient-to-r from-royalBlue to-electricCyan text-white shadow-lg shadow-royalBlue/25 hover:brightness-110'
                        : 'bg-slate-900 text-white hover:bg-royalBlue'
                }">
                Select Plan &rarr;
            </button>
        </div>
    `).join('');

    if (window.lucide) {
        lucide.createIcons();
    }
}

// SWITCH REGION
function switchPlanRegion(region) {
    if (!plansData[region]) return;

    activePlanRegion = region;

    updateRegionTabs(region);
    renderPlans(activePlanType);
}

// SWITCH PLAN TYPE
function switchPlanType(mode) {
    if (mode !== 'bundle' && mode !== 'fiber') return;

    activePlanType = mode;

    updatePlanTypeButtons(mode);
    renderPlans(mode);
}

// ==========================================
// COVERAGE CHECKER
// ==========================================

const availabilityForm = document.getElementById('availability-form');

if (availabilityForm) {
    availabilityForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const city = document.getElementById('city-select')?.value;
        const brgy = document.getElementById('barangay-input')?.value.trim();

        const resultBox = document.getElementById('availability-result');
        const resultTitle = document.getElementById('result-title');
        const resultDesc = document.getElementById('result-desc');

        if (!city || !brgy) return;

        if (resultTitle) {
            resultTitle.textContent = `Great news! Pure Fiber is active in ${brgy}, ${city}`;
        }

        if (resultDesc) {
            resultDesc.textContent = `High-speed fiber ports are available at ${brgy}. You qualify for FREE installation + 50% OFF 1st month!`;
        }

        if (resultBox) {
            resultBox.classList.remove('hidden');
        }

        const modalCity = document.getElementById('modal-city');
        const modalAddress = document.getElementById('modal-address');

        if (modalCity) modalCity.value = city;
        if (modalAddress) modalAddress.value = `${brgy}, ${city}`;
    });
}

// ==========================================
// LAGUNA BRANCHES
// ==========================================

const branches = {
    binan: {
        name: "Royal Connect — Pavilion Mall Branch (Biñan)",
        hours: "Open Today · 9:00 AM – 7:00 PM",
        address: "2F Pavilion Mall, KM 35 National Highway, Brgy. San Antonio, Biñan City, Laguna",
        phone: "(049) 511-3390 / 0917-882-9108"
    },
    starosa: {
        name: "Royal Connect — Tagapo Main Hub (Sta. Rosa)",
        hours: "Open Today · 8:00 AM – 6:00 PM",
        address: "National Highway, Brgy. Tagapo, City of Santa Rosa, Laguna",
        phone: "(049) 534-8890 / 0917-882-9100"
    },
    calamba: {
        name: "Royal Connect — Parian Service Hub (Calamba)",
        hours: "Open Today · 8:30 AM – 6:00 PM",
        address: "National Highway, Brgy. Parian, Calamba City, Laguna",
        phone: "(049) 545-7721 / 0917-882-9105"
    },
    cabuyao: {
        name: "Royal Connect — Cabuyao Poblacion Office",
        hours: "Open Today · 8:00 AM – 5:30 PM",
        address: "J.P. Rizal St., Brgy. Poblacion Uno, City of Cabuyao, Laguna",
        phone: "(049) 502-4412 / 0917-882-9102"
    }
};

function selectBranch(key) {
    const data = branches[key];
    if (!data) return;

    const branchName = document.getElementById('branch-name');
    const branchHours = document.getElementById('branch-hours');
    const branchAddress = document.getElementById('branch-address');
    const branchPhone = document.getElementById('branch-phone');

    if (branchName) branchName.textContent = data.name;
    if (branchHours) branchHours.textContent = data.hours;

    if (branchAddress) {
        const addressSpan = branchAddress.querySelector('span');
        if (addressSpan) {
            addressSpan.textContent = data.address;
        }
    }

    if (branchPhone) branchPhone.textContent = data.phone;

    document.querySelectorAll('.branch-tab').forEach(btn => {
        if (btn.dataset.branch === key) {
            btn.className = "branch-tab px-4 py-2.5 rounded-xl text-xs font-bold bg-royalBlue text-white shadow-sm transition cursor-pointer";
        } else {
            btn.className = "branch-tab px-4 py-2.5 rounded-xl text-xs font-bold bg-slate-100 text-slate-700 hover:bg-slate-200 transition cursor-pointer";
        }
    });
}

// ==========================================
// FAQ ACCORDION
// ==========================================

function toggleFaq(idx) {
    const items = document.querySelectorAll('#faq-list > div');

    items.forEach((item, i) => {
        const content = item.querySelector('.faq-content');
        const icon = item.querySelector('.faq-icon');

        if (!content || !icon) return;

        if (i === idx) {
            content.classList.toggle('hidden');
            icon.classList.toggle('rotate-180');
        } else {
            content.classList.add('hidden');
            icon.classList.remove('rotate-180');
        }
    });
}

// ==========================================
// LIVE PING TELEMETRY
// ==========================================

setInterval(() => {
    const pingEl = document.getElementById('live-ping-val');
    if (pingEl) {
        const ms = Math.floor(Math.random() * 3) + 2;
        pingEl.textContent = `${ms} ms`;
    }
}, 2500);

// ==========================================
// SIGN UP MODAL
// ==========================================

function openSignupModal() {
    const signupModal = document.getElementById('signup-modal');
    const signupForm = document.getElementById('signup-form');
    const feedback = document.getElementById('signup-feedback');

    if (signupForm) signupForm.reset();
    if (feedback) {
        feedback.textContent = '';
        feedback.classList.add('hidden');
    }
    if (signupModal) {
        signupModal.classList.remove('hidden');
        signupModal.classList.add('flex');
    }
    if (window.lucide) lucide.createIcons();
}

function closeSignupModal() {
    const signupModal = document.getElementById('signup-modal');
    if (signupModal) {
        signupModal.classList.add('hidden');
        signupModal.classList.remove('flex');
    }
}

// ==========================================
// APPLICATION MODAL
// ==========================================

function openApplyModal(planTitle) {
    const title = planTitle || 'Plan Application';
    const params = new URLSearchParams();
    params.set('selection', title);
    const lower = title.toLowerCase();
    if (lower.includes('mindanao')) params.set('region', 'mindanao');
    else if (lower.includes('visayas')) params.set('region', 'visayas');
    else if (lower.includes('luzon')) params.set('region', 'luzon');
    if (lower.includes('corporate')) params.set('account', 'Corporate');
    window.location.href = `application.html?${params.toString()}`;
}

function closeApplicationModal() {
    const applyModal = document.getElementById('apply-modal');
    if (applyModal) {
        applyModal.classList.add('hidden');
        applyModal.classList.remove('flex');
    }
}

function togglePassword(inputId, button) {
    const input = document.getElementById(inputId);
    if (!input) return;
    const icon = button ? button.querySelector('i') : null;

    if (input.type === 'password') {
        input.type = 'text';
        if (icon) icon.setAttribute('data-lucide', 'eye-off');
    } else {
        input.type = 'password';
        if (icon) icon.setAttribute('data-lucide', 'eye');
    }
    if (window.lucide) lucide.createIcons();
}

function showSignupFeedback(message, type = 'info') {
    const feedback = document.getElementById('signup-feedback');
    if (!feedback) return;
    feedback.textContent = message;
    if (type === 'error') {
        feedback.className = "text-sm rounded-xl p-3 bg-red-50 text-red-600 border border-red-200";
    } else {
        feedback.className = "text-sm rounded-xl p-3 bg-blue-50 text-royalBlue border border-blue-200";
    }
}

function continueWithGoogle() {
    showSignupFeedback('Google sign-up will be available once Google authentication is connected.');
}

function showLoginNotice() {
    showSignupFeedback('Login will be available once the authentication system is connected.');
}

document.addEventListener('submit', function(e) {
    if (e.target && e.target.id === 'signup-form') {
        e.preventDefault();
        const password = document.getElementById('signup-password');
        const confirmPassword = document.getElementById('signup-confirm-password');
        if (!password || !confirmPassword) return;

        if (password.value.length < 8) {
            showSignupFeedback('Password must be at least 8 characters long.', 'error');
            password.focus();
            return;
        }
        if (password.value !== confirmPassword.value) {
            showSignupFeedback('Passwords do not match. Please try again.', 'error');
            confirmPassword.focus();
            return;
        }
        showSignupFeedback('Your sign-up form is ready. Actual account creation will be available once the authentication system is connected.');
    }

    if (e.target && e.target.id === 'application-form') {
        e.preventDefault();
        const applicationSuccess = document.getElementById('application-success');
        if (!applicationSuccess) return;
        applicationSuccess.textContent = 'Thank you! Your application details have been completed. Online submission will be activated once the application system is connected.';
        applicationSuccess.className = 'rounded-xl p-3 text-xs font-semibold bg-[#DAF0F6] text-[#303D92] border border-[#416DB5]/20';
        applicationSuccess.classList.remove('hidden');
    }
});

document.addEventListener('click', function(e) {
    const signupModal = document.getElementById('signup-modal');
    const applyModal = document.getElementById('apply-modal');
    if (signupModal && e.target === signupModal) closeSignupModal();
    if (applyModal && e.target === applyModal) closeApplicationModal();
});

document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeSignupModal();
        closeApplicationModal();
    }
});

// ==========================================
// INITIALIZE PAGE
// ==========================================

function initializePage() {
    updateRegionTabs(activePlanRegion);
    renderPlans(activePlanType);

    if (window.lucide) lucide.createIcons();

    updateHeaderTheme();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializePage);
} else {
    initializePage();
}

// ==========================================
// LIFESTYLE SECTION
// ==========================================

const lifestyleContent = {
    title: "Elevate Your Lifestyle at Home",
    description: "Open up a world of possibilities for you and your family. Learn, work, play and relax at the comfort of your home with Royal Cable.",
    cards: [
        { id: "learn", title: "", image: "assets/lifestyle-learn.jpg", alt: "Child learning at home using a laptop", active: true, order: 1 },
        { id: "work", title: "", image: "assets/lifestyle-work.jpg", alt: "Professional working from home", active: true, order: 2 },
        { id: "play", title: "", image: "assets/lifestyle-play.jpg", alt: "Young person enjoying online gaming", active: true, order: 3 },
        { id: "relax", title: "", image: "assets/lifestyle-relax.jpg", alt: "Woman relaxing at home while using her phone", active: true, order: 4 }
    ]
};

function renderLifestyleSection(data = lifestyleContent) {
    const titleElement = document.getElementById("lifestyle-title");
    const descriptionElement = document.getElementById("lifestyle-description");
    const gridElement = document.getElementById("lifestyle-grid");

    if (!titleElement || !descriptionElement || !gridElement) return;

    titleElement.textContent = data.title;
    descriptionElement.textContent = data.description;

    const activeCards = [...data.cards]
        .filter(card => card.active)
        .sort((a, b) => a.order - b.order);

    gridElement.innerHTML = activeCards.map(card => `
        <article class="lifestyle-card" data-card-id="${card.id}">
            <img src="${card.image}" alt="${card.alt}" loading="lazy" decoding="async">
            <span class="lifestyle-card-label">${card.title}</span>
        </article>
    `).join("");
}

renderLifestyleSection();

// ==========================================
// FULL-WIDTH PROMO BACKGROUND CAROUSEL
// ==========================================

function initializePromoCarousel() {
    const track = document.getElementById("promo-slides-track");
    const slides = document.querySelectorAll("#promo-slides-track .promo-slide");

    const title = document.getElementById("promo-title");
    const badge = document.getElementById("promo-badge-text");
    const description = document.getElementById("promo-desc");
    const perks = document.getElementById("promo-perks");
    const validity = document.getElementById("promo-validity");
    const ctaLabel = document.getElementById("promo-cta-label");
    const mechanicsLink = document.getElementById("promo-mechanics-link");

    const prevBtn = document.getElementById("promo-prev-btn");
    const nextBtn = document.getElementById("promo-next-btn");
    const dotsContainer = document.getElementById("promo-dots");
    const counter = document.getElementById("promo-counter");
    const promoCarousel = document.getElementById("promos-highlight");

    if (!track || !slides.length || !title || !dotsContainer) return;

    const promoData = [
        {
            badge: "Featured Promo",
            title: "Refer a Friend",
            description: "Share the Royal Cable experience with your friends and enjoy the benefits of being connected together.",
            perks: [
                "Refer friends to Royal Cable",
                "Enjoy exclusive referral benefits",
                "More connections, more possibilities"
            ],
            validity: "Refer a Friend Promo",
            cta: "Learn More",
            link: "promos.html"
        },
        {
            badge: "Exclusive Offer",
            title: "Switcher Promo",
            description: "Make the switch to Royal Cable and discover a better way to stay connected with reliable internet and entertainment.",
            perks: [
                "Switch to Royal Cable",
                "Discover our fiber and cable services",
                "Enjoy a connection made for your home"
            ],
            validity: "Switcher Promo",
            cta: "Explore Plans",
            link: "promos.html"
        },
        {
            badge: "Welcome Back",
            title: "We Want You Back",
            description: "Come back and reconnect with Royal Cable. Experience the connection and service you've always known.",
            perks: [
                "Reconnect with Royal Cable",
                "Explore available offers",
                "Get connected again"
            ],
            validity: "We Want You Back Promo",
            cta: "Learn More",
            link: "promos.html"
        }
    ];

    let currentSlide = 0;
    let promoAutoSlide = null;
    const promoSlideDuration = 5000;

    dotsContainer.innerHTML = promoData.map((_, index) => `
        <button type="button"
            class="promo-dot h-2.5 rounded-full transition-all duration-300 ${
                index === 0 ? "bg-happyYellow w-7" : "bg-white/50 hover:bg-white w-2.5"
            }"
            data-index="${index}"
            aria-label="Go to promo ${index + 1}"
            aria-selected="${index === 0}">
        </button>
    `).join("");

    const dots = dotsContainer.querySelectorAll(".promo-dot");

    function showPromo(index) {
        currentSlide = (index + promoData.length) % promoData.length;

        const promo = promoData[currentSlide];

        track.style.transform = `translateX(-${currentSlide * 100}%)`;

        title.textContent = promo.title;
        badge.textContent = promo.badge;
        description.textContent = promo.description;
        validity.textContent = promo.validity;
        ctaLabel.textContent = promo.cta;
        mechanicsLink.href = promo.link;

        perks.innerHTML = promo.perks.map(item => `
            <li class="flex items-start gap-3">
                <i data-lucide="check-circle"
                    class="w-5 h-5 text-happyYellow shrink-0"></i>
                <span>${item}</span>
            </li>
        `).join("");

        dots.forEach((dot, i) => {
            dot.className = `promo-dot h-2.5 rounded-full transition-all duration-300 ${
                i === currentSlide
                    ? "bg-happyYellow w-7"
                    : "bg-white/50 hover:bg-white w-2.5"
            }`;

            dot.setAttribute("aria-selected", i === currentSlide);
        });

        if (counter) {
            counter.textContent = `${currentSlide + 1} / ${promoData.length}`;
        }

        if (window.lucide) lucide.createIcons();
    }

    function startPromoAutoSlide() {
        clearInterval(promoAutoSlide);

        promoAutoSlide = setInterval(() => {
            showPromo(currentSlide + 1);
        }, promoSlideDuration);
    }

    function stopPromoAutoSlide() {
        clearInterval(promoAutoSlide);
        promoAutoSlide = null;
    }

    prevBtn?.addEventListener("click", () => {
        showPromo(currentSlide - 1);
        startPromoAutoSlide();
    });

    nextBtn?.addEventListener("click", () => {
        showPromo(currentSlide + 1);
        startPromoAutoSlide();
    });

    dots.forEach(dot => {
        dot.addEventListener("click", () => {
            showPromo(Number(dot.dataset.index));
            startPromoAutoSlide();
        });
    });

    if (promoCarousel) {
        promoCarousel.addEventListener("mouseenter", stopPromoAutoSlide);
        promoCarousel.addEventListener("mouseleave", startPromoAutoSlide);
    }

    showPromo(0);
    startPromoAutoSlide();
}

// ==========================================
// INITIALIZE PROMO CAROUSEL
// ==========================================

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializePromoCarousel);
} else {
    initializePromoCarousel();
}

// ==========================================
// FAMILY SCENARIOS
// ==========================================

(function () {
    const FAMILY_SCENARIOS = {
        movie: {
            image: "assets/family.jpg",
            icon: "tv",
            iconColor: "text-telstraCoral",
            sceneTag: "Living Room • 4K Ultra HD + Cable",
            caption: "“Walang buffering kahit naka-4K movie sa sala at nagvi-video call si Ate sa kwarto!”",
            liveBadge: "4K Streaming + 100+ HD Channels",
            devicesLabel: "8 Sabay-Sabay na Devices sa Bahay",
            speedStatus: "100% Smooth • Zero Buffering",
            meterWidth: "94%",
            kicker: "100+ HD & Digital Cable Channels",
            title: "Sinehan Vibes sa Sala Every Weekend",
            desc: "Mula HBO movies, live NBA games, hanggang cartoons ng mga bata—diretso sa fiber line kaya malinaw kahit umuulan at walang kailangan na satellite dish.",
            pills: ["HBO & Blockbusters", "NBA & Sports HD", "Kids & Anime", "Weather-Proof Fiber TV"],
            primaryText: "Tingnan ang Fibermaxx Plans",
            primaryHref: "#services",
            secondaryText: "Explore Channel Line-up",
            secondaryHref: "channel-lineup.html"
        },
        gaming: {
            image: "assets/gamer.jpg",
            icon: "gamepad-2",
            iconColor: "text-royalBlue",
            sceneTag: "Game Room • Ultra-Low Latency Peering",
            caption: "“3 ms lang ang ping sa Mobile Legends at Valorant kahit may nag-YouTube sa TV!”",
            liveBadge: "2–4 ms Local Ping • 0% Packet Loss",
            devicesLabel: "10 Active Devices • Priority Gaming Traffic",
            speedStatus: "Ultra-Low Ping • 3 ms",
            meterWidth: "98%",
            kicker: "Zero-Lag Gaming & Playtime",
            title: "Panlaban sa Ranked Games, Walang Lag Spike",
            desc: "Direct local peering sa Manila at Singapore servers para sa steady ping sa Valorant, Mobile Legends, Dota 2, at Roblox—kahit sabay-sabay naka-online ang buong pamilya.",
            pills: ["2–4 ms Manila Ping", "32–36 ms SG Server", "0.00% Packet Loss", "Unli Data Caps"],
            primaryText: "Piliin ang Gaming-Ready Plan",
            primaryHref: "#services",
            secondaryText: "Check Area Coverage",
            secondaryHref: "#coverage"
        },
        wfh: {
            image: "assets/student.jpg",
            icon: "laptop",
            iconColor: "text-electricCyan",
            sceneTag: "Home Office & Study • Symmetrical Fiber",
            caption: "“Malinaw ang Zoom presentation ni Mama habang nag-su-submit ng homework ang mga bata.”",
            liveBadge: "Symmetrical Upload & Download",
            devicesLabel: "6 Work & Study Laptops Connected",
            speedStatus: "HD Video Call Stable",
            meterWidth: "95%",
            kicker: "Work & Study From Home Ready",
            title: "Crystal-Clear Meetings at Mabilis na File Uploads",
            desc: "Pantay na bilis ng upload at download para sa uninterrupted Zoom/Teams calls, cloud backups, at online research ng mga estudyante.",
            pills: ["Symmetrical Fiber Speed", "HD Zoom & Teams", "Fast Cloud Uploads", "No Speed Throttling"],
            primaryText: "Mag-Apply para sa WFH Plan",
            primaryHref: "#services",
            secondaryText: "View Corporate Plans",
            secondaryHref: "corporate.html"
        },
        wholehome: {
            image: "assets/house.jpg",
            icon: "wifi",
            iconColor: "text-emerald-600",
            sceneTag: "1st Floor to 2nd Floor • Dual-Band Wi-Fi 6",
            caption: "“Abot hanggang kwarto at garahe ang full bar signal ng Wi-Fi sa buong bahay!”",
            liveBadge: "30+ Smart Devices Supported",
            devicesLabel: "14 Smart TVs, Phones & CCTV Online",
            speedStatus: "Full Bar Whole-Home Signal",
            meterWidth: "96%",
            kicker: "Dual-Band Wi-Fi 6 Mesh Ready",
            title: "Walang Dead Spots Mula Sala Hanggang Second Floor",
            desc: "Kasama na ang dual-band Wi-Fi hardware (2.4 GHz + 5 GHz) na kayang mag-handle ng smartphones, smart TVs, tablets, at home CCTV nang sabay-sabay.",
            pills: ["2.4 GHz + 5 GHz Dual-Band", "30+ Simultaneous Devices", "Mesh Expandable", "Free Modem Included"],
            primaryText: "Check Availability sa Barangay",
            primaryHref: "#coverage",
            secondaryText: "Tips & Wi-Fi Tricks",
            secondaryHref: "tips-and-tricks.html"
        }
    };

    const tabButtons = document.querySelectorAll(".family-tab-btn");
    const showcaseContent = document.getElementById("family-showcase-content");

    if (!tabButtons.length || !showcaseContent) return;

    const sceneImg = document.getElementById("family-scene-img");
    const sceneFallback = document.getElementById("family-scene-fallback");
    const sceneIconWrap = document.getElementById("family-scene-icon-wrap");
    const sceneTag = document.getElementById("family-scene-tag");
    const sceneCaption = document.getElementById("family-scene-caption");
    const liveBadge = document.getElementById("family-live-badge");
    const devicesLabel = document.getElementById("family-devices-label");
    const speedStatus = document.getElementById("family-speed-status");
    const meterBar = document.getElementById("family-meter-bar");

    const kickerEl = document.getElementById("family-kicker");
    const titleEl = document.getElementById("family-title");
    const descEl = document.getElementById("family-desc");
    const pillsEl = document.getElementById("family-pills");
    const primaryCta = document.getElementById("family-primary-cta");
    const primaryCtaText = document.getElementById("family-primary-cta-text");
    const secondaryCta = document.getElementById("family-secondary-cta");
    const secondaryCtaText = document.getElementById("family-secondary-cta-text");

    function updateScenario(key) {
        const data = FAMILY_SCENARIOS[key];
        if (!data) return;

        tabButtons.forEach((btn) => {
            const isActive = btn.dataset.familyTab === key;

            btn.setAttribute("aria-selected", String(isActive));
            btn.classList.toggle("bg-royalBlue", isActive);
            btn.classList.toggle("text-white", isActive);
            btn.classList.toggle("shadow-lg", isActive);
            btn.classList.toggle("shadow-royalBlue/20", isActive);

            btn.classList.toggle("bg-slate-100", !isActive);
            btn.classList.toggle("text-slate-700", !isActive);
            btn.classList.toggle("hover:bg-slate-200/80", !isActive);
        });

        showcaseContent.style.opacity = "0";
        showcaseContent.style.transform = "translateY(8px)";

        window.setTimeout(() => {
            sceneImg.classList.add("hidden");
            sceneFallback.classList.remove("hidden");
            sceneImg.src = data.image;

            sceneIconWrap.innerHTML = `<i data-lucide="${data.icon}" class="w-8 h-8 ${data.iconColor}"></i>`;
            sceneTag.textContent = data.sceneTag;
            sceneCaption.textContent = data.caption;
            liveBadge.textContent = data.liveBadge;
            devicesLabel.textContent = data.devicesLabel;
            speedStatus.textContent = data.speedStatus;
            meterBar.style.width = data.meterWidth;

            kickerEl.textContent = data.kicker;
            titleEl.textContent = data.title;
            descEl.textContent = data.desc;

            pillsEl.innerHTML = data.pills
                .map((pill, idx) =>
                    idx === data.pills.length - 1
                        ? `<span class="text-xs font-semibold bg-blue-50 text-royalBlue px-3 py-1.5 rounded-xl">${pill}</span>`
                        : `<span class="text-xs font-semibold bg-slate-100 text-slate-700 px-3 py-1.5 rounded-xl">${pill}</span>`
                )
                .join("");

            primaryCta.href = data.primaryHref;
            primaryCtaText.textContent = data.primaryText;
            secondaryCta.href = data.secondaryHref;
            secondaryCtaText.textContent = data.secondaryText;

            if (window.lucide && typeof window.lucide.createIcons === "function") {
                window.lucide.createIcons();
            }

            showcaseContent.style.opacity = "1";
            showcaseContent.style.transform = "translateY(0)";
        }, 160);
    }

    tabButtons.forEach((btn) => {
        btn.addEventListener("click", () => updateScenario(btn.dataset.familyTab));
    });
})();

// ==========================================
// ROYAL CONNECT - BRANCH DIRECTORY
// ==========================================

(() => {
    const branches = [
        // LUZON - LAGUNA
        {name:"Pavilion Mall Branch",area:"Laguna",city:"Biñan",address:"Infront of Activity Center Building B, Pavilion Mall, Brgy. San Antonio, Biñan, Laguna",hours:"Monday–Sunday · 10:00 AM–9:00 PM",map:"https://www.google.com/maps/place/Royal+Cable/@14.3274524,121.0875265,21z"},
        {name:"Tagapo Sta. Rosa Branch",area:"Laguna",city:"Santa Rosa",address:"Unit C, La Cienega Bldg., #309, Brgy. Tagapo, Sta. Rosa City, Laguna",hours:"Monday–Sunday · 8:00 AM–5:00 PM",map:"https://www.google.com/maps/place/H-Z+Ilem+Building/@14.3163582,121.1090415,19z"},
        {name:"Parian Calamba Branch",area:"Laguna",city:"Calamba",address:"Ragasa Bldg. (in front of Calamba Doctors Hospital), Brgy. Parian, Calamba, Laguna",hours:"Monday–Sunday · 8:00 AM–5:00 PM",map:"https://www.google.com/maps/place/Royal+Cable/@14.218033,121.142508,17z"},
        {name:"Centro Mall Branch",area:"Laguna",city:"Cabuyao",address:"Ground Floor, near back entrance, Brgy. Pulo, Cabuyao, Laguna",hours:"Monday–Sunday · 9:00 AM–6:00 PM",map:"https://www.google.com/maps/place/Royal+Cable/@14.2419189,121.1299871,20z"},
        {name:"Sala Cabuyao Branch",area:"Laguna",city:"Cabuyao",address:"#41 JP Rizal Street (in front of Shineland Subd.), Brgy. Sala, Cabuyao, Laguna",hours:"Monday–Sunday · 8:00 AM–5:00 PM",map:"https://www.google.com/maps/place/Royalcable/@14.272093,121.125414,19z"},
        {name:"Los Baños Branch",area:"Laguna",city:"Los Baños",address:"#10395 Lopez Ave., Los Baños, Laguna",hours:"Monday–Saturday · 8:00 AM–5:00 PM",map:"https://www.google.com/maps/@14.1723219,121.243266"},
        {name:"Calauan Branch",area:"Laguna",city:"Calauan",address:"7M Soriano, Calauan, Laguna",hours:"Monday–Saturday · 8:00 AM–5:00 PM",map:"https://www.google.com/maps/@14.1454424,121.3153537"},
        {name:"Victoria Branch",area:"Laguna",city:"Victoria",address:"#124 JP Rizal St., Brgy. Nanhaya, Victoria, Laguna",hours:"Monday–Saturday · 8:00 AM–5:00 PM",map:"https://www.google.com/maps/@14.2300459,121.3303191"},
        {name:"Nagcarlan Branch",area:"Laguna",city:"Nagcarlan",address:"0165 P. Zamora St., Poblacion 1, Nagcarlan, Laguna",hours:"Monday–Saturday · 8:00 AM–5:00 PM",map:"https://www.google.com/maps/@14.1373453,121.4170139"},
        {name:"Cavinti Branch",area:"Laguna",city:"Cavinti",address:"Rizal St., Poblacion, Cavinti, Laguna",hours:"Monday–Saturday · 8:00 AM–5:00 PM",map:"https://www.google.com/maps/@14.2466336,121.5054901"},
        {name:"San Pablo Branch",area:"Laguna",city:"San Pablo City",address:"Double “A” Arcade, corner Schetelig Ave. & Efarca Village, Brgy. IV-A, San Pablo City, Laguna",hours:"Monday–Saturday · 8:00 AM–5:00 PM",map:"https://www.google.com/maps/@14.0718989,121.3316507"},
        {name:"Luisiana Branch",area:"Laguna",city:"Luisiana",address:"#7 Bala Street, Luisiana, Laguna",hours:"Monday–Saturday · 8:00 AM–5:00 PM",map:"https://www.google.com/maps/@14.1850862,121.5073445"},
        {name:"Sta. Cruz Branch",area:"Laguna",city:"Santa Cruz",address:"DGP Subd., Brgy. Bubukal, Sta. Cruz, Laguna",hours:"Monday–Saturday · 8:00 AM–5:00 PM",map:"https://www.google.com/maps/place/ROYAL+CABLE/@14.2638354,121.3976713"},
        {name:"Pangil Branch",area:"Laguna",city:"Pangil",address:"National Road, Brgy. Sulib, Pangil, Laguna",hours:"Monday–Saturday · 8:00 AM–5:00 PM",map:"https://www.google.com/maps/place/ROYAL+CABLE+PANGIL/@14.4059347,121.4606873"},

        // LUZON - CAVITE & RIZAL
        {name:"Carmona Branch",area:"Cavite",city:"Carmona",address:"B1 L48 Deems Space Rentals, Unit D, Sugar Road, Cityland Subd., Mabuhay, Carmona, Cavite",hours:"Monday–Saturday · 8:00 AM–5:00 PM",map:"https://www.google.com/maps/place/DEEMS/@14.3094989,121.0408362"},
        {name:"Taytay Branch",area:"Rizal",city:"Taytay",address:"Unit 4, E Plus Bldg., Rizal Ave. cor. St. John The Baptist St., Brgy. San Juan, Taytay, Rizal",hours:"Monday–Sunday · 8:00 AM–5:00 PM",map:"https://www.google.com/maps/@14.5600527,121.1347116"},

        // MINDANAO
        {name:"Panabo Branch",area:"Mindanao",city:"Panabo City",address:"519 Quezon Street, Brgy. New Pandan, Panabo City, Davao del Norte, 8105",hours:"Monday–Sunday · 8:00 AM–5:00 PM"},
        {name:"Cabantian Branch",area:"Mindanao",city:"Davao City",address:"Door 26, AJK Building, Country Homes, Brgy. Cabantian, Buhangin, Davao City, 8000",hours:"Monday–Sunday · 8:00 AM–5:00 PM"},
        {name:"Tagum Branch",area:"Mindanao",city:"Tagum City",address:"Purok Kayumanggi, Sobrecary St., Magugpo Poblacion, Tagum City, 8100",hours:"Monday–Saturday · 8:00 AM–5:00 PM"},
        {name:"Digos Branch",area:"Mindanao",city:"Digos City",address:"0405 Jacinto Street, Zone 3, Digos City, Davao del Sur, 8002",hours:"Monday–Sunday · 8:00 AM–5:00 PM"},
        {name:"Kidapawan Branch",area:"Mindanao",city:"Kidapawan City",address:"Diamond Street, Quezon Boulevard, Poblacion, Kidapawan City, Cotabato (North Cotabato), 9400",hours:"Monday–Saturday · 8:00 AM–5:00 PM"},
        {name:"M’lang Branch",area:"Mindanao",city:"M’lang",address:"Rizal Street, Poblacion, M’lang, Cotabato (North Cotabato), 9402",hours:"Monday–Saturday · 8:00 AM–5:00 PM"}
    ];

    let activeRegion = "luzon";
    let activeArea = "all";

    const grid = document.getElementById("branch-grid");
    const search = document.getElementById("branch-search");
    const noResults = document.getElementById("no-branches");
    const subregions = document.getElementById("luzon-subregions");
    const visayasPanel = document.getElementById("visayas-panel");
    const searchWrap = document.getElementById("branch-search-wrap");

    const escapeHTML = value => String(value).replace(/[&<>"']/g, ch => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    }[ch]));

    function renderBranches() {
        if (!grid || !search) return;

        const term = search.value.trim().toLowerCase();

        const filtered = branches.filter(branch => {
            const regionMatch = activeRegion === "luzon"
                ? ["Laguna", "Cavite", "Rizal"].includes(branch.area)
                : branch.area === "Mindanao";

            const areaMatch = activeRegion !== "luzon" ||
                activeArea === "all" ||
                branch.area === activeArea;

            const textMatch = [
                branch.name,
                branch.area,
                branch.city,
                branch.address
            ].join(" ").toLowerCase().includes(term);

            return regionMatch && areaMatch && textMatch;
        });

        grid.innerHTML = filtered.map(branch => {
            const mapUrl = branch.map ||
                "https://www.google.com/maps/search/?api=1&query=" +
                encodeURIComponent(branch.name + ", " + branch.address);

            return `
                <article class="branch-card">
                    <div class="flex items-start justify-between gap-3">
                        <span class="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-wider text-royalBlue">
                            <i data-lucide="map-pin" class="w-3.5 h-3.5"></i>
                            ${escapeHTML(branch.area)}
                        </span>
                        <span class="text-[10px] font-bold text-slate-400">
                            ${escapeHTML(branch.city)}
                        </span>
                    </div>

                    <h4 class="font-display font-extrabold text-lg text-slate-950 mt-5">
                        ${escapeHTML(branch.name)}
                    </h4>

                    <div class="mt-4 flex items-start gap-3 text-sm text-slate-600">
                        <i data-lucide="map-pin" class="w-4 h-4 mt-0.5 shrink-0 text-telstraCoral"></i>
                        <p class="branch-address leading-relaxed">
                            ${escapeHTML(branch.address)}
                        </p>
                    </div>

                    <div class="mt-4 flex items-start gap-3 text-xs text-slate-500">
                        <i data-lucide="clock-3" class="w-4 h-4 mt-0.5 shrink-0 text-royalBlue"></i>
                        <p class="leading-relaxed">${escapeHTML(branch.hours)}</p>
                    </div>

                    <div class="mt-auto pt-6">
                        <a class="branch-map-link w-full"
                           href="${mapUrl}"
                           target="_blank"
                           rel="noopener noreferrer">
                            <i data-lucide="navigation" class="w-4 h-4"></i>
                            View on Google Maps
                        </a>
                    </div>
                </article>
            `;
        }).join("");

        if (noResults) {
            noResults.classList.toggle("hidden", filtered.length !== 0);
        }

        grid.classList.toggle("hidden", filtered.length === 0);

        if (window.lucide) lucide.createIcons();
    }

    function setRegion(region) {
        activeRegion = region;
        activeArea = "all";

        document.querySelectorAll(".region-tab").forEach(tab => {
            const selected = tab.dataset.region === region;
            tab.classList.toggle("is-active", selected);
            tab.setAttribute("aria-selected", selected ? "true" : "false");
        });

        const isVisayas = region === "visayas";

        if (grid) grid.classList.toggle("hidden", isVisayas);
        if (noResults) noResults.classList.add("hidden");
        if (visayasPanel) visayasPanel.classList.toggle("hidden", !isVisayas);
        if (searchWrap) searchWrap.classList.toggle("hidden", isVisayas);
        if (subregions) subregions.classList.toggle("hidden", region !== "luzon");

        if (search) search.value = "";

        const titles = {
            luzon: [
                "Royal Connect • Luzon",
                "Branches across Luzon",
                "Find a nearby service hub in Laguna, Cavite, or Rizal."
            ],
            visayas: [
                "Royal Connect • Visayas",
                "Coming to the Visayas",
                "Our service hub information for this region will be posted soon."
            ],
            mindanao: [
                "Royal Connect • Mindanao",
                "Branches across Mindanao",
                "Explore our service hubs across Davao del Norte, Davao del Sur, and Cotabato."
            ]
        };

        const eyebrow = document.getElementById("region-eyebrow");
        const title = document.getElementById("region-title");
        const description = document.getElementById("region-description");

        if (eyebrow) eyebrow.textContent = titles[region][0];
        if (title) title.textContent = titles[region][1];
        if (description) description.textContent = titles[region][2];

        renderBranches();
    }

    document.querySelectorAll(".region-tab").forEach(tab => {
        tab.addEventListener("click", () => setRegion(tab.dataset.region));
    });

    document.querySelectorAll(".area-filter").forEach(button => {
        button.addEventListener("click", () => {
            activeArea = button.dataset.area;

            document.querySelectorAll(".area-filter").forEach(item => {
                item.classList.toggle("is-selected", item === button);
            });

            renderBranches();
        });
    });

    if (search) {
        search.addEventListener("input", renderBranches);
    }

    if (grid && search && visayasPanel) {
        setRegion("luzon");
    }
})();


// ==========================================
// APPLICATION MODAL - GLOBAL INTERACTIONS
// ==========================================

document.addEventListener('click', function(event) {
    const applyModal = document.getElementById('apply-modal');
    if (applyModal && event.target === applyModal) {
        closeApplicationModal();
    }
});

document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeApplicationModal();
    }
});



        document.addEventListener("DOMContentLoaded", function () {

            // LUCIDE ICONS
            if (window.lucide) {
                lucide.createIcons();
            }

            // ======================================
            // PROMO SLIDER
            // ======================================

            const slides = Array.from(document.querySelectorAll(".promo-slide"));
            const dots = Array.from(document.querySelectorAll(".promo-dot"));
            const prevButton = document.getElementById("promo-prev");
            const nextButton = document.getElementById("promo-next");

            let currentPromo = 0;
            let promoTimer = null;

            function showPromo(index) {
                if (!slides.length) return;

                currentPromo = (index + slides.length) % slides.length;

                slides.forEach((slide, i) => {
                    slide.classList.toggle("active", i === currentPromo);
                });

                dots.forEach((dot, i) => {
                    dot.classList.toggle("active", i === currentPromo);
                    dot.setAttribute("aria-current", i === currentPromo ? "true" : "false");
                });
            }

            function nextPromo() {
                showPromo(currentPromo + 1);
            }

            function previousPromo() {
                showPromo(currentPromo - 1);
            }

            function startPromoAutoplay() {
                stopPromoAutoplay();
                promoTimer = setInterval(nextPromo, 5500);
            }

            function stopPromoAutoplay() {
                if (promoTimer) {
                    clearInterval(promoTimer);
                    promoTimer = null;
                }
            }

            if (nextButton) {
                nextButton.addEventListener("click", function () {
                    nextPromo();
                    startPromoAutoplay();
                });
            }

            if (prevButton) {
                prevButton.addEventListener("click", function () {
                    previousPromo();
                    startPromoAutoplay();
                });
            }

            dots.forEach((dot, index) => {
                dot.addEventListener("click", function () {
                    showPromo(index);
                    startPromoAutoplay();
                });
            });

            const promoSlider = document.getElementById("existing-promos");

            if (promoSlider) {
                promoSlider.addEventListener("mouseenter", stopPromoAutoplay);
                promoSlider.addEventListener("mouseleave", startPromoAutoplay);
                promoSlider.addEventListener("focusin", stopPromoAutoplay);
                promoSlider.addEventListener("focusout", startPromoAutoplay);
            }

            showPromo(0);
            startPromoAutoplay();


            // ======================================
            // WINNER VIDEO MODAL
            // ======================================

            window.openWinnerVideo = function (videoSource, title) {
                const modal = document.getElementById("winner-video-modal");
                const player = document.getElementById("winner-video-player");
                const heading = document.getElementById("winner-video-title");

                if (!modal || !player) return;

                player.pause();
                player.src = videoSource;
                player.load();

                if (heading) {
                    heading.textContent = title || "Winner Testimonial";
                }

                modal.classList.remove("hidden");
                modal.classList.add("flex");

                document.body.style.overflow = "hidden";

                player.play().catch(function () {
                    // Playback can be started manually by the visitor.
                });
            };

            window.closeWinnerVideo = function () {
                const modal = document.getElementById("winner-video-modal");
                const player = document.getElementById("winner-video-player");

                if (!modal || !player) return;

                player.pause();
                player.removeAttribute("src");
                player.load();

                modal.classList.add("hidden");
                modal.classList.remove("flex");

                document.body.style.overflow = "";
            };

            const videoModal = document.getElementById("winner-video-modal");

            if (videoModal) {
                videoModal.addEventListener("click", function (event) {
                    if (event.target === videoModal) {
                        closeWinnerVideo();
                    }
                });
            }

            document.addEventListener("keydown", function (event) {
                if (event.key === "Escape") {
                    if (typeof closeWinnerVideo === "function") {
                        closeWinnerVideo();
                    }
                }
            });

        });
