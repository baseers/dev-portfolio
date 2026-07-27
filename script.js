/* ==========================================================================
   Antigravity Developer Portfolio - JavaScript Logic Engine
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------------------------
    // 1. Interactive Particle Canvas Background
    // ----------------------------------------------------------------------
    const canvas = document.getElementById('bg-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let width = canvas.width = window.innerWidth;
        let height = canvas.height = window.innerHeight;

        const particles = [];
        const particleCount = Math.floor(width / 25);

        class Particle {
            constructor() {
                this.reset();
            }

            reset() {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                this.vx = (Math.random() - 0.5) * 0.4;
                this.vy = (Math.random() - 0.5) * 0.4;
                this.radius = Math.random() * 1.8 + 0.5;
                this.alpha = Math.random() * 0.5 + 0.2;
            }

            update() {
                this.x += this.vx;
                this.y += this.vy;

                if (this.x < 0 || this.x > width) this.vx *= -1;
                if (this.y < 0 || this.y > height) this.vy *= -1;
            }

            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(99, 102, 241, ${this.alpha})`;
                ctx.fill();
            }
        }

        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }

        function animateCanvas() {
            ctx.clearRect(0, 0, width, height);
            
            // Connect nearby particles with subtle lines
            for (let i = 0; i < particles.length; i++) {
                particles[i].update();
                particles[i].draw();

                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist < 110) {
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.strokeStyle = `rgba(99, 102, 241, ${0.15 * (1 - dist / 110)})`;
                        ctx.lineWidth = 0.6;
                        ctx.stroke();
                    }
                }
            }
            requestAnimationFrame(animateCanvas);
        }

        animateCanvas();

        window.addEventListener('resize', () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        });
    }

    // ----------------------------------------------------------------------
    // 2. Animated Counter for Hero Stats
    // ----------------------------------------------------------------------
    const statNumbers = document.querySelectorAll('.stat-number');
    let animated = false;

    function animateStats() {
        if (animated) return;
        statNumbers.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-target'));
            let current = 0;
            const increment = target / 40;
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    stat.textContent = target;
                    clearInterval(timer);
                } else {
                    stat.textContent = Math.ceil(current);
                }
            }, 30);
        });
        animated = true;
    }

    animateStats();

    // ----------------------------------------------------------------------
    // 3. Developer Terminal Engine
    // ----------------------------------------------------------------------
    const terminalInput = document.getElementById('terminal-input');
    const terminalOutput = document.getElementById('terminal-output');
    const quickButtons = document.querySelectorAll('.quick-cmd-btn');

    const commands = {
        'help': `Available commands:
  <span class="cmd-highlight">skills</span>    - List core technology stack & frameworks
  <span class="cmd-highlight">projects</span>  - List recent production repositories
  <span class="cmd-highlight">whoami</span>    - Display developer profile & bio
  <span class="cmd-highlight">system</span>    - Print current system & OS specs
  <span class="cmd-highlight">contact</span>   - Get email, GitHub, & location
  <span class="cmd-highlight">theme</span>     - Cycle visual accent color
  <span class="cmd-highlight">clear</span>     - Clear terminal buffer`,
        
        'skills': `Core Tech Stack:
  • <span class="text-accent">Frontend:</span> TypeScript, React, Next.js, HTML5/CSS3, WebSockets
  • <span class="text-accent">Backend:</span> Node.js, Python, Go, PostgreSQL, Redis, REST/GraphQL
  • <span class="text-accent">AI & Cloud:</span> GCP, Kubernetes, Docker, Gemini SDK, Terraform`,
        
        'projects': `Featured Projects:
  1. <span class="text-accent">Antigravity Agentic Studio</span> - Multi-agent autonomous coding studio
  2. <span class="text-accent">Nexus Metrics</span> - Real-time high-throughput telemetry dashboard
  3. <span class="text-accent">CloudShield</span> - Infrastructure zero-trust security scanner`,
        
        'whoami': `<span class="text-accent">Baseer</span> | Senior Software & AI Systems Engineer
Focusing on scalable backend services, reactive web interfaces, and autonomous agent systems.`,
        
        'system': `Antigravity OS v2.4.0 (x86_64-apple-darwin)
Kernel: Darwin 25.5.0
Shell: bash 5.2.15
Uptime: 99.9%
Memory: 32 GB RAM`,
        
        'contact': `Email: <span class="text-accent">baseers@google.com</span>
GitHub: <span class="text-accent">https://github.com/baseers</span>
Location: San Francisco, CA / Remote`,
        
        'sudo': `<span style="color: #ef4444;">[Permission Denied] Nice try! Administrator privileges required.</span>`
    };

    function executeCommand(cmdText) {
        const cleanCmd = cmdText.trim().toLowerCase();
        
        // Append input line to terminal history
        const cmdLine = document.createElement('div');
        cmdLine.className = 'terminal-line';
        cmdLine.innerHTML = `<span class="terminal-prompt">baseer@antigravity:~$</span> ${escapeHTML(cmdText)}`;
        terminalOutput.appendChild(cmdLine);

        if (cleanCmd === 'clear') {
            terminalOutput.innerHTML = '';
        } else if (cleanCmd === 'theme') {
            cycleTheme();
            const outputLine = document.createElement('div');
            outputLine.className = 'terminal-line';
            outputLine.innerHTML = `<span class="text-accent">Theme accent updated!</span>`;
            terminalOutput.appendChild(outputLine);
        } else if (commands[cleanCmd]) {
            const outputLine = document.createElement('div');
            outputLine.className = 'terminal-line';
            outputLine.innerHTML = commands[cleanCmd];
            terminalOutput.appendChild(outputLine);
        } else if (cleanCmd !== '') {
            const outputLine = document.createElement('div');
            outputLine.className = 'terminal-line';
            outputLine.innerHTML = `<span style="color: #ef4444;">Command not found: '${cleanCmd}'. Type 'help' for options.</span>`;
            terminalOutput.appendChild(outputLine);
        }

        terminalOutput.scrollTop = terminalOutput.scrollHeight;
    }

    if (terminalInput) {
        terminalInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                const val = terminalInput.value;
                terminalInput.value = '';
                executeCommand(val);
            }
        });
    }

    quickButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const cmd = btn.getAttribute('data-cmd');
            executeCommand(cmd);
        });
    });

    function escapeHTML(str) {
        return str.replace(/[&<>'"]/g, 
            tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
        );
    }

    // ----------------------------------------------------------------------
    // 4. Theme Accent Switcher
    // ----------------------------------------------------------------------
    const themeBtn = document.getElementById('theme-toggle');
    const accents = ['default', 'cyan', 'purple', 'emerald'];
    let currentAccentIdx = 0;

    function cycleTheme() {
        currentAccentIdx = (currentAccentIdx + 1) % accents.length;
        const newAccent = accents[currentAccentIdx];
        if (newAccent === 'default') {
            document.documentElement.removeAttribute('data-accent');
        } else {
            document.documentElement.setAttribute('data-accent', newAccent);
        }
        showToast(`Theme Accent: ${newAccent.toUpperCase()}`);
    }

    if (themeBtn) {
        themeBtn.addEventListener('click', cycleTheme);
    }

    // ----------------------------------------------------------------------
    // 5. Project Filtering & Modal Data
    // ----------------------------------------------------------------------
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');
            projectCards.forEach(card => {
                const cat = card.getAttribute('data-category');
                if (filter === 'all' || filter === cat) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    const projectData = {
        p1: {
            title: "Antigravity Agentic Studio",
            category: "AI / LLM Orchestration",
            desc: "Autonomous multi-agent system designed for automated full-stack software development, live verification, and complex code refactoring.",
            details: ["Engineered using Python & Google Gemini API", "Built-in sandbox CLI execution & dynamic tool binding", "Over 140+ GitHub stars with active open-source contributors"]
        },
        p2: {
            title: "Nexus Metrics & Live Analytics",
            category: "Full-Stack & Telemetry",
            desc: "Real-time stream processing platform visualizing high-velocity server logs and user events with microsecond responsiveness.",
            details: ["React + TypeScript frontend with custom canvas chart engine", "Node.js WebSocket gateway handling 10k+ msgs/sec", "Integrated with Redis pub/sub backplane"]
        },
        p3: {
            title: "CloudShield Mesh Inspector",
            category: "Cloud Security & DevOps",
            desc: "Automated infrastructure scanner analyzing IAM policies, Kubernetes mesh configurations, and storage bucket security posture.",
            details: ["Written in Go for concurrent multi-cloud scanning", "Outputs compliance reports for SOC2 & CIS benchmarks", "Automated GitHub Action workflow integration"]
        }
    };

    const modalOverlay = document.getElementById('project-modal');
    const modalBody = document.getElementById('modal-body');
    const modalClose = document.getElementById('modal-close');
    const viewModalBtns = document.querySelectorAll('.view-modal-btn');

    viewModalBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const pid = btn.getAttribute('data-id');
            const data = projectData[pid];
            if (data) {
                modalBody.innerHTML = `
                    <span class="tag-pill" style="margin-bottom: 0.5rem; display: inline-block;">${data.category}</span>
                    <h2 style="font-size: 1.8rem; margin-bottom: 1rem;">${data.title}</h2>
                    <p style="color: var(--text-secondary); margin-bottom: 1.5rem;">${data.desc}</p>
                    <h4 style="margin-bottom: 0.5rem; color: var(--accent-primary);">Key Architectural Highlights:</h4>
                    <ul style="padding-left: 1.2rem; color: var(--text-secondary); line-height: 1.8;">
                        ${data.details.map(item => `<li>${item}</li>`).join('')}
                    </ul>
                `;
                modalOverlay.classList.add('active');
            }
        });
    });

    if (modalClose) {
        modalClose.addEventListener('click', () => modalOverlay.classList.remove('active'));
    }
    if (modalOverlay) {
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) modalOverlay.classList.remove('active');
        });
    }

    // ----------------------------------------------------------------------
    // 6. Copy-to-Clipboard & Contact Form
    // ----------------------------------------------------------------------
    const copyTriggers = document.querySelectorAll('.copy-trigger');
    copyTriggers.forEach(item => {
        item.addEventListener('click', () => {
            const text = item.getAttribute('data-copy');
            if (text) {
                navigator.clipboard.writeText(text);
                showToast(`Copied to clipboard: ${text}`);
            }
        });
    });

    const contactForm = document.getElementById('contact-form');
    const formFeedback = document.getElementById('form-feedback');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            formFeedback.innerHTML = `<span style="color: var(--accent-emerald);"><i class="fa-solid fa-circle-check"></i> Thank you! Your message has been sent successfully.</span>`;
            contactForm.reset();
            setTimeout(() => { formFeedback.innerHTML = ''; }, 4000);
        });
    }

    function showToast(msg) {
        const toast = document.getElementById('toast');
        if (toast) {
            toast.textContent = msg;
            toast.classList.add('active');
            setTimeout(() => {
                toast.classList.remove('active');
            }, 3000);
        }
    }
});
