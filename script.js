const header = document.querySelector(".site-header");
const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");
const revealNodes = document.querySelectorAll(".reveal");
const counterNodes = document.querySelectorAll("[data-counter]");
const filterButtons = document.querySelectorAll(".filter-chip");
const collectionCards = document.querySelectorAll(".collection-card");
const materialButtons = document.querySelectorAll("[data-select-material]");
const optionButtons = document.querySelectorAll(".option-button");
const briefCard = document.querySelector("#briefCard");
const briefTitle = document.querySelector("#briefTitle");
const briefDescription = document.querySelector("#briefDescription");
const briefFinish = document.querySelector("#briefFinish");
const briefPerformance = document.querySelector("#briefPerformance");
const briefMood = document.querySelector("#briefMood");
const briefTag = document.querySelector("#briefTag");
const briefToContact = document.querySelector("#briefToContact");
const selectedSystemInput = document.querySelector("#selectedSystem");
const contactForm = document.querySelector("#contactForm");
const formResponse = document.querySelector("#formResponse");
const previewTitle = document.querySelector("#previewTitle");
const previewText = document.querySelector("#previewText");
const previewContact = document.querySelector("#previewContact");
const previewFocus = document.querySelector("#previewFocus");
const previewStatus = document.querySelector("#previewStatus");
const focusInput = document.querySelector("#projectFocus");
const nameInput = document.querySelector("#contactName");
const emailInput = document.querySelector("#contactEmail");
const companyInput = document.querySelector("#contactCompany");
const messageInput = document.querySelector("#contactMessage");
const tiltZone = document.querySelector("[data-tilt-zone]");
const parallaxPanels = document.querySelectorAll("[data-depth]");

const briefState = {
  space: "facade",
  climate: "freeze",
  intent: "monolithic",
  manualMaterial: "",
};

const spaceProfiles = {
  facade: {
    title: "Fjord Granite Rainscreen",
    description: "Dense granite cladding with restrained tonal variation for a sharp exterior envelope and calm shadow lines.",
    focus: "Facade concept",
  },
  courtyard: {
    title: "Harbor Slate Terrace",
    description: "Layered slate paving with relaxed movement, designed to make courtyards feel premium but welcoming.",
    focus: "Courtyard upgrade",
  },
  steps: {
    title: "Linen Limestone Signature",
    description: "Warm limestone pieces for entry steps, plinths, and crafted transitions where visitors first make contact.",
    focus: "Entrance steps",
  },
  plaza: {
    title: "Basalt Edge Paving",
    description: "Dark modular paving and edge units for robust public routes, squares, and civic gathering points.",
    focus: "Public plaza",
  },
};

const climateProfiles = {
  freeze: {
    finish: "Brushed with honed accents",
    performance: "Snow, drainage, and edge protection",
    add: "Recommended for exposed sites where freeze-thaw detailing and clean runoff matter.",
  },
  coastal: {
    finish: "Flamed with low-gloss seal",
    performance: "Salt-aware specification and low-sheen durability",
    add: "Built around durable surfaces that keep their composure in air with more moisture and salt.",
  },
  urban: {
    finish: "Sawn with textured inserts",
    performance: "Abrasion resistance and maintenance clarity",
    add: "Suited to entrances and public-facing zones where wear patterns and cleaning cycles need attention.",
  },
};

const intentProfiles = {
  monolithic: {
    mood: "Deep joints and quiet texture keep the massing calm.",
    tag: "monolithic",
    palette: ["#c7beb2", "#80756d", "#304640"],
  },
  warm: {
    mood: "Softer tonal movement makes the architecture feel more inviting on approach.",
    tag: "warm",
    palette: ["#d8ccb7", "#b29570", "#6f5947"],
  },
  crisp: {
    mood: "Sharper tonal contrast and cleaner rhythm give the facade or paving a more contemporary edge.",
    tag: "crisp",
    palette: ["#d7d9d5", "#8d9590", "#394844"],
  },
};

createSlider({
  containerSelector: ".project-slide",
  dotsSelector: "#projectDots",
  previousSelector: "#projectPrev",
  nextSelector: "#projectNext",
  interval: 5500,
});

createSlider({
  containerSelector: ".signal-card",
  dotsSelector: "#signalDots",
  interval: 4200,
});

function createSlider({ containerSelector, dotsSelector, previousSelector, nextSelector, interval }) {
  const slides = Array.from(document.querySelectorAll(containerSelector));
  const dotsWrapper = document.querySelector(dotsSelector);
  const previous = previousSelector ? document.querySelector(previousSelector) : null;
  const next = nextSelector ? document.querySelector(nextSelector) : null;

  if (!slides.length || !dotsWrapper) {
    return;
  }

  let index = 0;
  let timer = null;

  slides.forEach((_, slideIndex) => {
    const dot = document.createElement("button");
    dot.className = "slider-dot";
    dot.type = "button";
    dot.setAttribute("aria-label", `Go to slide ${slideIndex + 1}`);
    dot.addEventListener("click", () => {
      showSlide(slideIndex);
      restart();
    });
    dotsWrapper.append(dot);
  });

  const dots = Array.from(dotsWrapper.querySelectorAll(".slider-dot"));

  function showSlide(nextIndex) {
    index = (nextIndex + slides.length) % slides.length;
    slides.forEach((slide, slideIndex) => {
      slide.classList.toggle("is-active", slideIndex === index);
    });
    dots.forEach((dot, dotIndex) => {
      dot.classList.toggle("is-active", dotIndex === index);
    });
  }

  function restart() {
    window.clearInterval(timer);
    timer = window.setInterval(() => {
      showSlide(index + 1);
    }, interval);
  }

  previous?.addEventListener("click", () => {
    showSlide(index - 1);
    restart();
  });

  next?.addEventListener("click", () => {
    showSlide(index + 1);
    restart();
  });

  showSlide(0);
  restart();
}

function updateBrief() {
  const space = spaceProfiles[briefState.space];
  const climate = climateProfiles[briefState.climate];
  const intent = intentProfiles[briefState.intent];
  const title = briefState.manualMaterial || space.title;
  const description = `${space.description} ${climate.add}`;

  briefTitle.textContent = title;
  briefDescription.textContent = description;
  briefFinish.textContent = climate.finish;
  briefPerformance.textContent = climate.performance;
  briefMood.textContent = intent.mood;
  briefTag.textContent = `${briefState.space} / ${briefState.climate} / ${intent.tag}`;

  briefCard.style.setProperty("--brief-a", intent.palette[0]);
  briefCard.style.setProperty("--brief-b", intent.palette[1]);
  briefCard.style.setProperty("--brief-c", intent.palette[2]);

  selectedSystemInput.value = title;
  focusInput.value = space.focus;
  previewFocus.textContent = space.focus;
  previewTitle.textContent = `Selected system: ${title}`;
  previewText.textContent = description;

  collectionCards.forEach((card) => {
    const shouldHighlight = card.dataset.material === title;
    card.classList.toggle("is-recommended", shouldHighlight);
  });
}

function animateCounter(node) {
  const target = Number(node.dataset.counter);
  const duration = 1200;
  const start = performance.now();

  function step(timestamp) {
    const progress = Math.min((timestamp - start) / duration, 1);
    node.textContent = Math.floor(target * progress).toString();
    if (progress < 1) {
      window.requestAnimationFrame(step);
    } else {
      node.textContent = target.toString();
    }
  }

  window.requestAnimationFrame(step);
}

function syncPreview() {
  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const company = companyInput.value.trim();
  const message = messageInput.value.trim();

  if (name || email || company) {
    previewContact.textContent = [name || "Unnamed contact", company, email].filter(Boolean).join(" / ");
  } else {
    previewContact.textContent = "Awaiting name and email";
  }

  previewStatus.textContent = message ? "Project notes captured" : "No project notes added yet";
}

function applyFilter(filter) {
  filterButtons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.filter === filter);
  });

  collectionCards.forEach((card) => {
    const matches = filter === "all" || card.dataset.category === filter;
    card.classList.toggle("is-hidden", !matches);
    card.hidden = !matches;
  });
}

function smoothScrollTo(targetSelector) {
  const target = document.querySelector(targetSelector);
  if (!target) {
    return;
  }

  target.scrollIntoView({ behavior: "smooth", block: "start" });
}

navToggle?.addEventListener("click", () => {
  const expanded = navToggle.getAttribute("aria-expanded") === "true";
  navToggle.setAttribute("aria-expanded", String(!expanded));
  header.classList.toggle("is-open", !expanded);
});

siteNav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navToggle?.setAttribute("aria-expanded", "false");
    header.classList.remove("is-open");
  });
});

window.addEventListener("scroll", () => {
  header.classList.toggle("is-scrolled", window.scrollY > 24);
});

document.querySelectorAll("[data-scroll-target]").forEach((button) => {
  button.addEventListener("click", () => {
    smoothScrollTo(button.dataset.scrollTarget);
  });
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    applyFilter(button.dataset.filter);
  });
});

materialButtons.forEach((button) => {
  button.addEventListener("click", () => {
    briefState.manualMaterial = button.dataset.selectMaterial;
    updateBrief();
    smoothScrollTo("#configurator");
  });
});

optionButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const { group, value } = button.dataset;
    briefState[group] = value;
    briefState.manualMaterial = "";

    optionButtons.forEach((candidate) => {
      const sameGroup = candidate.dataset.group === group;
      if (sameGroup) {
        candidate.classList.toggle("is-active", candidate.dataset.value === value);
      }
    });

    updateBrief();
  });
});

briefToContact?.addEventListener("click", () => {
  smoothScrollTo("#contact");
  formResponse.textContent = `Selected system copied to enquiry: ${selectedSystemInput.value}`;
});

[nameInput, emailInput, companyInput, messageInput, focusInput].forEach((field) => {
  field?.addEventListener("input", syncPreview);
  field?.addEventListener("change", syncPreview);
});

contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  syncPreview();

  const name = nameInput.value.trim() || "there";
  formResponse.textContent = `Thanks, ${name}. The demo enquiry is ready with ${selectedSystemInput.value}. Connect this form to your backend or email service next.`;
});

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.18 });

  revealNodes.forEach((node) => revealObserver.observe(node));

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.8 });

  counterNodes.forEach((node) => counterObserver.observe(node));
} else {
  revealNodes.forEach((node) => node.classList.add("is-visible"));
  counterNodes.forEach((node) => animateCounter(node));
}

tiltZone?.addEventListener("pointermove", (event) => {
  const bounds = tiltZone.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width;
  const y = (event.clientY - bounds.top) / bounds.height;
  const rotateY = (x - 0.5) * 14;
  const rotateX = (0.5 - y) * 12;

  tiltZone.style.setProperty("--spot-x", `${x * 100}%`);
  tiltZone.style.setProperty("--spot-y", `${y * 100}%`);

  parallaxPanels.forEach((panel) => {
    const depth = Number(panel.dataset.depth);
    const moveX = (x - 0.5) * depth;
    const moveY = (y - 0.5) * depth;
    panel.style.transform = `translate3d(${moveX}px, ${moveY}px, 0) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });
});

tiltZone?.addEventListener("pointerleave", () => {
  parallaxPanels.forEach((panel) => {
    panel.style.transform = "translate3d(0, 0, 0) rotateX(0deg) rotateY(0deg)";
  });
  tiltZone.style.setProperty("--spot-x", "60%");
  tiltZone.style.setProperty("--spot-y", "40%");
});

applyFilter("all");
updateBrief();
syncPreview();
