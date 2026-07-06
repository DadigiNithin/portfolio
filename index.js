/* ==========================================================================
   Case Studies Database
   ========================================================================== */
const CASE_STUDIES = {
  edunexa: {
    category: "Web Application / Smart India Hackathon",
    title: "Edunexa",
    subtitle: "Offline-first education platform providing accessible learning for rural students.",
    image: "assets/edunexa.png",
    specs: {
      client: "Smart India Hackathon",
      role: "Full Stack Developer",
      duration: "SIH Hackathon (2024)",
      deliverables: "Web Application, Offline Synced Database"
    },
    sections: [
      {
        title: "The Problem",
        content: "Rural students often face issues accessing educational resources due to unstable internet connectivity. Standard online-learning platforms fail when network access is lost, creating a digital divide."
      },
      {
        title: "The Approach & Architecture",
        content: "We developed an offline-first solution. Using browser local storage and periodic database syncing protocols, Edunexa caches video courses and quiz datasets, allowing students to learn without interruptions."
      },
      {
        title: "Offline Sync Evaluation",
        content: "During stress testing under simulated high-packet-loss environments, we measured usability metrics and sync success rates. The chart below displays performance scores of our offline syncing engine:",
        chart: [
          { label: "Offline Usability Score", value: 95 },
          { label: "Sync Speed & Accuracy", value: 88 },
          { label: "Interface Intuitiveness", value: 80 }
        ]
      },
      {
        title: "The Results",
        content: "The platform operates efficiently on spotty 2G/3G networks, keeping all data stored locally and synchronizing user progress back to the master database once a stable connection is established.",
        callout: {
          title: "Hackathon Recognition",
          text: "Awarded as an Internal Winner for the Smart India Hackathon selection, recognized for its social impact and practical technical architecture."
        }
      }
    ]
  },
  maze_solver: {
    category: "Desktop / Algorithm Design",
    title: "Graphical Maze Solver",
    subtitle: "Implementing path-finding visualization algorithms in C.",
    image: "assets/maze_solver.png",
    specs: {
      client: "Academic Project",
      role: "Developer",
      duration: "3 Months (2024)",
      deliverables: "C Executable, Graphic Visualizer Panel"
    },
    sections: [
      {
        title: "The Problem",
        content: "Visualizing path-finding algorithms in text-based console output lacks conceptual clarity. We wanted to build a visual simulator that renders how DFS, BFS, or Dijkstra algorithms search for a path through complex obstacles in real-time."
      },
      {
        title: "The Approach & Rendering",
        content: "Using C graphics libraries, I constructed a cell-grid renderer. The program dynamically draws the maze walls and colors the traversed cells to show the solver's decision-making process step-by-step."
      },
      {
        title: "Algorithm Traversal Efficiency",
        content: "We benchmarked cell exploration efficiency and graphics rendering stability across multiple maze dimensions:",
        chart: [
          { label: "BFS Search Efficiency", value: 90 },
          { label: "DFS Path Directness", value: 65 },
          { label: "Graphics Render Performance", value: 96 }
        ]
      },
      {
        title: "The Results",
        content: "Developed a functional desktop C application that displays real-time search visualizers, helping students easily grasp the difference between various path-finding strategies.",
        callout: {
          title: "Algorithmic Success",
          text: "Optimized pathfinding speed by resolving memory management issues in C, maintaining a steady 60fps render rate during visual simulations."
        }
      }
    ]
  },
  music_player: {
    category: "Desktop / Java GUI",
    title: "Music Player",
    subtitle: "A Java Swing-based desktop media player with advanced playlist management.",
    image: "assets/music_player.png",
    specs: {
      client: "Personal Project",
      role: "Developer",
      duration: "2 Months (2025)",
      deliverables: "Java Application JAR, Source Code"
    },
    sections: [
      {
        title: "The Problem",
        content: "Most standard desktop music players are resource-heavy and collect unnecessary telemetry data. The goal was to build a lightweight, self-contained desktop player focusing on instant local audio file playback and clean playlist management."
      },
      {
        title: "The Approach & GUI Design",
        content: "I designed a Java Swing GUI following modern flat design aesthetics, integrating the Java Sound API. Features include volume controls, track shuffling, loop options, and a simple JSON file-based playlist manager."
      },
      {
        title: "Performance & Resource Analysis",
        content: "We evaluated RAM usage and UI latency during intensive track shifting operations to ensure standard low-end compatibility:",
        chart: [
          { label: "GUI Responsiveness", value: 88 },
          { label: "Playback Latency", value: 95 },
          { label: "RAM Resource Optimization", value: 90 }
        ]
      },
      {
        title: "The Results",
        content: "Created a highly responsive media application consuming less than 40MB of RAM, which allows users to play all standard audio formats without external codec installations.",
        callout: {
          title: "Core Achievements",
          text: "Successfully implemented custom GUI skins inside Swing and achieved seamless audio stream buffering to prevent playback stuttering."
        }
      }
    ]
  },
  bank_db: {
    category: "Relational Database / Schema Design",
    title: "Bank Management System",
    subtitle: "A robust relational database for banking CRUD operations.",
    image: "assets/bank_db.png",
    specs: {
      client: "Academic Project",
      role: "Database Designer",
      duration: "2 Months (2025)",
      deliverables: "MySQL Schema, Java CLI Admin Panel"
    },
    sections: [
      {
        title: "The Problem",
        content: "Banking databases need to maintain strict ACID properties and handle high-concurrency balance transfers without data corruption or lockouts."
      },
      {
        title: "The Approach & Schema",
        content: "I designed a normalized relational database schema (3NF) containing tables for Users, Accounts, Transactions, and Audits. Implemented stored procedures, triggers, and transaction locks to guarantee integrity during transfers."
      },
      {
        title: "Database Performance Metrics",
        content: "We verified performance and transactions integrity using benchmark test suits under high simulation load:",
        chart: [
          { label: "Query Speed (Indexed)", value: 95 },
          { label: "Concurrency Consistency", value: 98 },
          { label: "Data Norm Integrity", value: 90 }
        ]
      },
      {
        title: "The Results",
        content: "Built a fully verified transactional backend database that passes all stress tests under simulated duplicate transfer requests.",
        callout: {
          title: "Engineering Highlight",
          text: "Reduced query latency by 45% using optimized indexes and foreign-key constraints on high-frequency account transactions."
        }
      }
    ]
  }
};

/* ==========================================================================
   Clock / Local Time Widget
   ========================================================================== */
function initClock() {
  const clockElement = document.getElementById("live-time");
  if (!clockElement) return;

  function updateTime() {
    // Show Hyderabad, IN local time dynamically (IST)
    const kolkataTimeString = new Date().toLocaleTimeString("en-US", {
      timeZone: "Asia/Kolkata",
      hour12: false,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    });
    clockElement.textContent = kolkataTimeString;
  }
  
  updateTime();
  setInterval(updateTime, 1000);
}

/* ==========================================================================
   Interactive Tabs Widget
   ========================================================================== */
function initTabs() {
  const triggers = document.querySelectorAll(".tab-trigger");
  
  triggers.forEach(trigger => {
    trigger.addEventListener("click", () => {
      const tabId = trigger.getAttribute("data-tab");
      const parent = trigger.closest(".widget-bio-tabs");
      
      // Update active button
      parent.querySelectorAll(".tab-trigger").forEach(btn => btn.classList.remove("active"));
      trigger.classList.add("active");
      
      // Update active content pane
      parent.querySelectorAll(".tab-pane").forEach(pane => pane.classList.remove("active"));
      const targetPane = parent.querySelector(`#pane-${tabId}`);
      if (targetPane) {
        targetPane.classList.add("active");
      }
    });
  });
}

/* ==========================================================================
   Project Filters with Animations
   ========================================================================== */
function initProjectFilters() {
  const filterBtns = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".project-card");
  const grid = document.getElementById("projects-grid");
  if (!grid) return;

  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      // Toggle active classes on buttons
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const filterVal = btn.getAttribute("data-filter");

      // Animate grid exit
      grid.style.opacity = "0.3";
      grid.style.transform = "translateY(10px)";
      grid.style.transition = "opacity 0.25s ease, transform 0.25s ease";

      setTimeout(() => {
        cards.forEach(card => {
          const category = card.getAttribute("data-category");
          if (filterVal === "all" || category === filterVal) {
            card.style.display = "flex";
          } else {
            card.style.display = "none";
          }
        });

        // Restore grid view
        grid.style.opacity = "1";
        grid.style.transform = "translateY(0)";
      }, 250);
    });
  });
}

/* ==========================================================================
   Experience Accordions
   ========================================================================== */
function initExperienceAccordion() {
  const accordions = document.querySelectorAll(".accordion-item");
  
  // Open the first item by default
  if (accordions.length > 0) {
    const firstItem = accordions[0];
    firstItem.classList.add("active");
    const content = firstItem.querySelector(".accordion-content");
    content.style.maxHeight = content.scrollHeight + "px";
  }

  accordions.forEach(item => {
    const header = item.querySelector(".accordion-header");
    const content = item.querySelector(".accordion-content");

    header.addEventListener("click", () => {
      const isActive = item.classList.contains("active");

      // Close all accordions
      accordions.forEach(acc => {
        acc.classList.remove("active");
        acc.querySelector(".accordion-content").style.maxHeight = null;
      });

      // Toggle clicked accordion
      if (!isActive) {
        item.classList.add("active");
        content.style.maxHeight = content.scrollHeight + "px";
      }
    });
  });
}

/* ==========================================================================
   Intersection Observer for Active Navbar State
   ========================================================================== */
function initNavbarObserver() {
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll(".nav-link");
  const navCapsule = document.getElementById("nav-capsule");
  
  let lastScrollTop = 0;

  // Scroll direction detection to hide/show navigation
  window.addEventListener("scroll", () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    if (scrollTop > lastScrollTop && scrollTop > 150) {
      navCapsule.classList.add("nav-hidden");
    } else {
      navCapsule.classList.remove("nav-hidden");
    }
    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
  }, { passive: true });

  const observerOptions = {
    root: null,
    rootMargin: "-20% 0px -60% 0px", // Focus center page viewport
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute("id");
        navLinks.forEach(link => {
          link.classList.remove("active");
          if (link.getAttribute("href") === `#${id}`) {
            link.classList.add("active");
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => observer.observe(section));
}

/* ==========================================================================
   Custom Cursor Motion Handler
   ========================================================================== */
function initCustomCursor() {
  const cursor = document.getElementById("custom-cursor");
  const dot = document.getElementById("custom-cursor-dot");
  if (!cursor || !dot) return;

  let mouseX = 0;
  let mouseY = 0;
  let cursorX = 0;
  let cursorY = 0;

  window.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // Position dot immediately
    dot.style.left = `${mouseX}px`;
    dot.style.top = `${mouseY}px`;
  }, { passive: true });

  // Smooth interpolation for the outer ring
  function animateRing() {
    const dx = mouseX - cursorX;
    const dy = mouseY - cursorY;
    
    cursorX += dx * 0.15;
    cursorY += dy * 0.15;
    
    cursor.style.left = `${cursorX}px`;
    cursor.style.top = `${cursorY}px`;
    
    requestAnimationFrame(animateRing);
  }
  animateRing();

  // Highlight cursor on hoverable triggers
  const interactiveTargets = document.querySelectorAll(
    "a, button, .project-card, .accordion-header, input, textarea, select, .tab-trigger, .filter-btn"
  );
  
  interactiveTargets.forEach(target => {
    target.addEventListener("mouseenter", () => {
      cursor.classList.add("hovered");
    });
    target.addEventListener("mouseleave", () => {
      cursor.classList.remove("hovered");
    });
  });
}

/* ==========================================================================
   Case Study Modal Logic
   ========================================================================== */
function initCaseStudyModal() {
  const modal = document.getElementById("case-study-modal");
  const modalBody = document.getElementById("modal-body-content");
  const closeBtn = document.getElementById("modal-close");
  const projectCards = document.querySelectorAll(".project-card");

  if (!modal || !modalBody || !closeBtn) return;

  function openModal(projectId) {
    const data = CASE_STUDIES[projectId];
    if (!data) return;

    // Construct modal interior markup
    let html = `
      <div class="modal-hero">
        <span class="modal-category">${data.category}</span>
        <h2 class="modal-title">${data.title}</h2>
        <p class="modal-subtitle">${data.subtitle}</p>
      </div>
      <img src="${data.image}" alt="${data.title} main screenshot" class="modal-banner-img">
      
      <div class="modal-specs-grid">
        <div class="spec-item">
          <span class="spec-label">Client</span>
          <span class="spec-val">${data.specs.client}</span>
        </div>
        <div class="spec-item">
          <span class="spec-label">My Role</span>
          <span class="spec-val">${data.specs.role}</span>
        </div>
        <div class="spec-item">
          <span class="spec-label">Duration</span>
          <span class="spec-val">${data.specs.duration}</span>
        </div>
        <div class="spec-item">
          <span class="spec-label">Deliverables</span>
          <span class="spec-val">${data.specs.deliverables}</span>
        </div>
      </div>
    `;

    // Process interior content blocks
    data.sections.forEach(sec => {
      html += `
        <div class="modal-section">
          <h3 class="modal-section-title">${sec.title}</h3>
          <p>${sec.content}</p>
      `;

      // Render custom inline chart if defined
      if (sec.chart) {
        html += `
          <div class="chart-container">
            <div class="chart-title">Usability friction distribution (%)</div>
            <div class="chart-bars">
        `;
        sec.chart.forEach(bar => {
          html += `
            <div class="chart-row">
              <div class="chart-row-header">
                <span>${bar.label}</span>
                <span>${bar.value}%</span>
              </div>
              <div class="chart-bar-bg">
                <div class="chart-bar-fill" data-width="${bar.value}%"></div>
              </div>
            </div>
          `;
        });
        html += `
            </div>
          </div>
        `;
      }

      // Render alert details callout box if defined
      if (sec.callout) {
        html += `
          <div class="success-callout">
            <h4 class="success-callout-title">${sec.callout.title}</h4>
            <p class="success-callout-text">${sec.callout.text}</p>
          </div>
        `;
      }

      html += `</div>`; // Close section
    });

    modalBody.innerHTML = html;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden"; // Lock page scrolls

    // Animate CSS statistics chart fill bars after render delay
    setTimeout(() => {
      const fills = modalBody.querySelectorAll(".chart-bar-fill");
      fills.forEach(fill => {
        const targetWidth = fill.getAttribute("data-width");
        fill.style.width = targetWidth;
      });
    }, 150);
  }

  function closeModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = ""; // Unlock scrolls
  }

  projectCards.forEach(card => {
    card.addEventListener("click", () => {
      const projectId = card.getAttribute("data-project");
      openModal(projectId);
    });
  });

  closeBtn.addEventListener("click", closeModal);
  
  // Close on outer backdrop overlay click
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  // Close on keyboard ESC key
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) {
      closeModal();
    }
  });
}

/* ==========================================================================
   Contact Form Validation & Client-side Submit Mock
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");
  const submitBtn = document.getElementById("form-submit-btn");

  if (!form || !status || !submitBtn) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("form-name").value.trim();
    const email = document.getElementById("form-email").value.trim();
    const service = document.getElementById("form-service").value;
    const message = document.getElementById("form-message").value.trim();

    // Reset status element states
    status.className = "form-message-status";
    status.style.display = "none";

    // Standard client side verification checks
    if (!name || !email || !service || !message) {
      status.textContent = "Please fill in all inputs before sending.";
      status.classList.add("error");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      status.textContent = "Please verify your email address format.";
      status.classList.add("error");
      return;
    }

    // Submit state loading transitions
    submitBtn.disabled = true;
    const btnText = submitBtn.querySelector("span");
    const originalText = btnText.textContent;
    btnText.textContent = "Sending...";

    // Mock network transmission
    setTimeout(() => {
      submitBtn.disabled = false;
      btnText.textContent = originalText;

      status.textContent = "Thank you! Nithin will review and reach out shortly.";
      status.classList.add("success");
      form.reset();

      // Reset active label classes after inputs clear
      form.querySelectorAll(".form-input").forEach(input => {
        // Trigger blur logic to reset input label heights
        input.dispatchEvent(new Event("blur"));
      });
    }, 1500);
  });
}

/* ==========================================================================
   Card 3D Tilt Hover Effects
   ========================================================================== */
function init3DTiltHover() {
  const cards = document.querySelectorAll(".project-card");
  
  // Tilt logic applies on non-touch screens (standard screen widths)
  if (window.innerWidth > 992) {
    cards.forEach(card => {
      const wrapper = card.querySelector(".project-image-wrapper");
      
      card.addEventListener("mousemove", (e) => {
        const rect = wrapper.getBoundingClientRect();
        const x = e.clientX - rect.left; // x coordinate relative to element
        const y = e.clientY - rect.top;  // y coordinate relative to element
        
        // Calculate tilt percentages (-10 to 10 degrees)
        const tiltX = ((y / rect.height) - 0.5) * -10;
        const tiltY = ((x / rect.width) - 0.5) * 10;
        
        wrapper.style.transform = `rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale(1.02)`;
        wrapper.style.transition = "transform 0.1s ease";
      });
      
      card.addEventListener("mouseleave", () => {
        wrapper.style.transform = "rotateX(0) rotateY(0) scale(1)";
        wrapper.style.transition = "transform 0.5s ease";
      });
    });
  }
}

/* ==========================================================================
   Application Initialization
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  initClock();
  initTabs();
  initProjectFilters();
  initExperienceAccordion();
  initNavbarObserver();
  initCustomCursor();
  initCaseStudyModal();
  initContactForm();
  init3DTiltHover();
});
