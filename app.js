/* ==========================================
   PREMIUM PORTFOLIO INTERACTION LOGIC
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {
  initParticleBackground();
  initNavigation();
  initCustomCursor();
  initScrollReveal();
  initAboutTabs();
  initDiagnosticsSimulation();
  initProjectsFilter();
  initTerminalMode();
  initContactForm();
});

/* ------------------------------------------
   1. Canvas Particle Background
   ------------------------------------------ */
function initParticleBackground() {
  const canvas = document.getElementById('canvas-particles');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  
  let particles = [];
  let mouse = { x: null, y: null, radius: 100 };
  
  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();
  
  window.addEventListener('mousemove', (e) => {
    mouse.x = e.x;
    mouse.y = e.y;
  });
  
  window.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
  });
  
  class Particle {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 2 + 1;
      this.speedX = Math.random() * 0.4 - 0.2;
      this.speedY = Math.random() * 0.4 - 0.2;
      this.color = 'rgba(6, 182, 212, 0.4)';
    }
    
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      
      // Bounce boundaries
      if (this.x > canvas.width || this.x < 0) this.speedX = -this.speedX;
      if (this.y > canvas.height || this.y < 0) this.speedY = -this.speedY;
      
      // Mouse interaction
      if (mouse.x != null && mouse.y != null) {
        let dx = this.x - mouse.x;
        let dy = this.y - mouse.y;
        let distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < mouse.radius) {
          const force = (mouse.radius - distance) / mouse.radius;
          const angle = Math.atan2(dy, dx);
          this.x += Math.cos(angle) * force * 1.5;
          this.y += Math.sin(angle) * force * 1.5;
        }
      }
    }
    
    draw() {
      ctx.fillStyle = this.color;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  
  function initParticles() {
    particles = [];
    const count = Math.min(Math.floor((canvas.width * canvas.height) / 15000), 100);
    for (let i = 0; i < count; i++) {
      particles.push(new Particle());
    }
  }
  
  initParticles();
  window.addEventListener('resize', initParticles);
  
  function connectParticles() {
    let opacityValue = 1;
    for (let a = 0; a < particles.length; a++) {
      for (let b = a; b < particles.length; b++) {
        let dx = particles[a].x - particles[b].x;
        let dy = particles[a].y - particles[b].y;
        let distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < 110) {
          opacityValue = 1 - (distance / 110);
          ctx.strokeStyle = `rgba(6, 182, 212, ${opacityValue * 0.15})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(particles[a].x, particles[a].y);
          ctx.lineTo(particles[b].x, particles[b].y);
          ctx.stroke();
        }
      }
    }
  }
  
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < particles.length; i++) {
      particles[i].update();
      particles[i].draw();
    }
    connectParticles();
    requestAnimationFrame(animate);
  }
  
  animate();
}

/* ------------------------------------------
   2. Floating Navigation
   ------------------------------------------ */
function initNavigation() {
  const header = document.querySelector('header');
  const navMenu = document.querySelector('.nav-menu');
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section');

  window.addEventListener('scroll', () => {
    // Scroll state header styles
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    
    // Active Link Scroll Spy
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= (sectionTop - 250)) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href').slice(1) === current) {
        link.classList.add('active');
      }
    });
  });

  // Mobile Menu Toggle
  if (navToggle) {
    navToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      const icon = navToggle.querySelector('i');
      if (icon) {
        if (navMenu.classList.contains('active')) {
          icon.className = 'fas fa-times';
        } else {
          icon.className = 'fas fa-bars';
        }
      }
    });
  }

  // Close Mobile Menu on link click
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
      const icon = navToggle.querySelector('i');
      if (icon) icon.className = 'fas fa-bars';
    });
  });
}

/* ------------------------------------------
   3. Custom Cursor Glow
   ------------------------------------------ */
function initCustomCursor() {
  const cursor = document.querySelector('.cursor-glow');
  if (!cursor) return;
  
  // Show cursor on pointer systems
  if (window.matchMedia('(pointer: fine)').matches) {
    cursor.style.display = 'block';
    
    document.addEventListener('mousemove', (e) => {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';
    });
  }
}

/* ------------------------------------------
   4. Scroll Reveal Animations
   ------------------------------------------ */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal-element');
  
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        // Stop observing once animated in
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });
  
  revealElements.forEach(el => revealObserver.observe(el));
}

/* ------------------------------------------
   5. About Section Navigation Tabs
   ------------------------------------------ */
function initAboutTabs() {
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');
  
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      
      tabBtns.forEach(b => b.classList.remove('active'));
      tabContents.forEach(c => c.classList.remove('active'));
      
      btn.classList.add('active');
      const activeContent = document.getElementById(target);
      if (activeContent) activeContent.classList.add('active');
    });
  });
}

/* ------------------------------------------
   6. Diagnostics Panel Simulations
   ------------------------------------------ */
function initDiagnosticsSimulation() {
  const bars = document.querySelectorAll('.diag-bar-fill');
  const consoleMini = document.getElementById('console-mini-lines');
  
  // Simulate network load updates
  setInterval(() => {
    bars.forEach(bar => {
      const percentageSpan = bar.closest('.diag-bar-group').querySelector('.diag-percentage');
      if (!percentageSpan) return;
      
      // Shift values slightly to look "alive"
      let currentVal = parseInt(percentageSpan.textContent);
      let drift = Math.floor(Math.random() * 9) - 4; // -4 to +4
      let newVal = Math.max(10, Math.min(99, currentVal + drift));
      
      percentageSpan.textContent = newVal + '%';
      bar.style.width = newVal + '%';
    });
  }, 3000);
  
  // Initial fill
  setTimeout(() => {
    bars.forEach(bar => {
      const targetVal = bar.dataset.target || '50';
      bar.style.width = targetVal + '%';
    });
  }, 400);

  // Add scroll logs
  const logs = [
    'nginx/linux listener initialized successfully',
    'fetching background metrics... OK',
    'system health status: 100% operational',
    'connection request from local loopback',
    'analyzing CPU thread status... nominal',
    'performing automated system validation...',
    'database connection pools optimized',
    'compiling cache structures... complete',
    'active worker nodes matching thread counts',
  ];
  
  if (consoleMini) {
    setInterval(() => {
      const randomLog = logs[Math.floor(Math.random() * logs.length)];
      const date = new Date().toISOString().slice(11, 19);
      
      const line = document.createElement('div');
      line.innerHTML = `<span class="highlight">[${date}]</span> ${randomLog}`;
      consoleMini.appendChild(line);
      
      // Auto scroll
      consoleMini.scrollTop = consoleMini.scrollHeight;
      
      // Keep logs list under 15 items
      if (consoleMini.children.length > 15) {
        consoleMini.removeChild(consoleMini.firstChild);
      }
    }, 4500);
  }
}

/* ------------------------------------------
   7. Project filtering
   ------------------------------------------ */
function initProjectsFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      projectCards.forEach(card => {
        const categories = card.dataset.category.split(' ');
        if (filter === 'all' || categories.includes(filter)) {
          card.style.display = 'flex';
          card.style.animation = 'fadeIn 0.4s cubic-bezier(0.4, 0, 0.2, 1) forwards';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* ------------------------------------------
   8. Full Interactive Terminal Mode
   ------------------------------------------ */
function initTerminalMode() {
  const terminalField = document.getElementById('terminal-cli-field');
  const outputContainer = document.getElementById('terminal-console-output');
  
  if (!terminalField || !outputContainer) return;
  
  // Set focus on input clicking the terminal body
  const container = document.querySelector('.terminal-container');
  container.addEventListener('click', () => {
    terminalField.focus();
  });

  const commands = {
    help: () => {
      return `
Available commands:
  <span class="highlight">about</span>      - Print designer/developer summary profile
  <span class="highlight">skills</span>     - Display technical competence logs
  <span class="highlight">projects</span>   - View primary development showcases
  <span class="highlight">contact</span>    - Show professional channels and routing info
  <span class="highlight">ping</span>       - Validate connection parameters
  <span class="highlight">uptime</span>     - Current portfolio session load status
  <span class="highlight">clear</span>      - Clear current CLI viewport console
  <span class="highlight">theme</span>      - Toggle background graphic modes
`;
    },
    about: () => {
      return `
---------------- PROFILE UTILITY v1.0.2 ----------------
Creative Technologist and Linux Infrastructure Enthusiast.
Dedicated to building scalable backends, microservices,
and stunning, responsive web platforms.

Current Focus: 
- Distributed hosting architectures
- Interactive UI/UX patterns (HTML5/Canvas)
- Systems automation shell utilities
`;
    },
    skills: () => {
      return `
-------------- TECHNICAL COMPETENCE PROFILE --------------
FRONTEND   [██████████████████████░░░░] 85% (JS, CSS, HTML5)
BACKEND    [████████████████████████░░] 90% (Node.js, Express)
SYSTEMS    [████████████████████░░░░░░] 75% (Linux Server, Nginx)
DEV OPS    [██████████████████░░░░░░░░] 70% (Docker, Actions CI/CD)
`;
    },
    projects: () => {
      return `
--------------- FEATURED WORK OVERVIEWS ---------------
1. <span class="highlight">Interactive Shell Workspace</span> [CLI/Node]
   Custom Node terminal client built for remote command execution.
   
2. <span class="highlight">Cloud-Optimized Host System</span> [Web/Linux]
   Integrated virtualized deployment pipeline running on Linux server.
   
3. <span class="highlight">Modular Data Layer</span> [Core/Database]
   Low-latency cache system optimized for high concurrency reads.
   
* To inspect source paths, view Project Grid components above.
`;
    },
    contact: () => {
      return `
--------------- COMMUNICATIONS GATEWAY ---------------
Email:    <span class="highlight">hello@example.com</span>
GitHub:   <span class="highlight">github.com/profile</span>
LinkedIn: <span class="highlight">linkedin.com/in/profile</span>
Status:   Open to strategic full-stack contracts
`;
    },
    ping: () => {
      return `
PING google.com (142.250.190.46): 56 data bytes
64 bytes from 142.250.190.46: icmp_seq=0 ttl=117 time=14.2 ms
64 bytes from 142.250.190.46: icmp_seq=1 ttl=117 time=12.8 ms
64 bytes from 142.250.190.46: icmp_seq=2 ttl=117 time=15.1 ms

--- google.com ping statistics ---
3 packets transmitted, 3 packets received, 0.0% packet loss
round-trip min/avg/max/stddev = 12.8/14.03/15.1/0.95 ms
`;
    },
    uptime: () => {
      const now = new Date();
      const diff = Math.floor(performance.now() / 1000);
      const hours = Math.floor(diff / 3600);
      const minutes = Math.floor((diff % 3600) / 60);
      const seconds = diff % 60;
      return `uptime: up ${hours} hours, ${minutes} mins, ${seconds} secs; current load: 0.08, 0.05, 0.01`;
    },
    theme: () => {
      const canvas = document.getElementById('canvas-particles');
      if (canvas.style.display === 'none') {
        canvas.style.display = 'block';
        return 'Graphic mode particles: [ENABLED]';
      } else {
        canvas.style.display = 'none';
        return 'Graphic mode particles: [DISABLED] (Performance conservation mode)';
      }
    },
    clear: () => {
      outputContainer.innerHTML = '';
      return '';
    }
  };

  // Listen to command entry
  terminalField.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const inputVal = terminalField.value.trim();
      if (!inputVal) return;
      
      const tokens = inputVal.toLowerCase().split(' ');
      const cmd = tokens[0];
      
      // Print prompt and command in log
      const promptLine = document.createElement('div');
      promptLine.className = 'terminal-line';
      promptLine.innerHTML = `<span class="terminal-prompt">$ guest@portfolio:~$</span> <span class="terminal-cmd">${inputVal}</span>`;
      outputContainer.appendChild(promptLine);
      
      // Command parsing
      let outputText = '';
      if (cmd === 'sudo' && tokens[1] === 'rm' && inputVal.includes('-rf')) {
        outputText = `
<span style="color:#ef4444">[CRITICAL EXCEPTION ERR]</span> Sudo permissions override requested.
Unauthorized access: You are trying to delete the portfolio root drive.
Operation aborted. Nice try, hacker! 😉
`;
      } else if (commands[cmd]) {
        outputText = commands[cmd]();
      } else {
        outputText = `shell: command not found: <span style="color:#ef4444">${cmd}</span>. Type <span class="highlight">'help'</span> for list of system operations.`;
      }
      
      // Print command output
      if (outputText) {
        const outDiv = document.createElement('div');
        outDiv.className = 'terminal-out';
        outDiv.innerHTML = outputText;
        outputContainer.appendChild(outDiv);
      }
      
      // Clear input field
      terminalField.value = '';
      
      // Auto Scroll
      outputContainer.scrollTop = outputContainer.scrollHeight;
    }
  });
}

/* ------------------------------------------
   9. Contact Form Simulation
   ------------------------------------------ */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const statusDiv = document.getElementById('form-status');
  
  if (!form || !statusDiv) return;
  
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Status loader
    statusDiv.className = 'form-status';
    statusDiv.style.color = 'var(--accent-cyan)';
    statusDiv.textContent = '$ transmission.sh --initiate --sender=guest...';
    statusDiv.style.display = 'block';
    
    const name = document.getElementById('contact-name').value;
    const email = document.getElementById('contact-email').value;
    const message = document.getElementById('contact-message').value;
    
    // Simulate submission latency
    setTimeout(() => {
      if (name && email && message) {
        statusDiv.className = 'form-status success';
        statusDiv.innerHTML = `[SUCCESS] Payload delivered successfully. Thank you, ${name}! I will reach out shortly.`;
        form.reset();
      } else {
        statusDiv.className = 'form-status error';
        statusDiv.textContent = '[ERROR] Field validation check failed. Please supply all values in payload.';
      }
    }, 1800);
  });
}
