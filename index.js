const root = document.documentElement;
const body = document.body;
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.site-nav');
const navLinks = [...document.querySelectorAll('.site-nav a[href^="#"]')];
const themeToggle = document.querySelector('.theme-toggle');
const recruiterToggle = document.querySelector('.recruiter-toggle');
const recruiterBrief = document.getElementById('recruiterBrief');
const recruiterModeStatus = document.getElementById('recruiterModeStatus');
const filterButtons = [...document.querySelectorAll('.filter-btn')];
const projects = [...document.querySelectorAll('.project-card')];
const filterStatus = document.getElementById('filterStatus');
const revealItems = [...document.querySelectorAll('.reveal')];
const copyEmailButtons = [...document.querySelectorAll('.copy-email[data-email]')];
const certificateImages = [...document.querySelectorAll('[data-cert-image]')];
const certificateDialog = document.getElementById('certificateDialog');
const certificateDialogImage = document.querySelector('[data-certificate-preview]');
const certificateDialogTitle = document.querySelector('[data-certificate-title]');
const themeMeta = document.querySelector('meta[name="theme-color"]');
const labButtons = [...document.querySelectorAll('.lab-btn')];
const labOutput = document.getElementById('labOutput');
const labSeverity = document.getElementById('labSeverity');
const labFlowSteps = [...document.querySelectorAll('#labFlow li')];
const labFlowStage = document.getElementById('labFlowStage');
const labFinding = document.getElementById('labFinding');
const labCause = document.getElementById('labCause');
const labImpact = document.getElementById('labImpact');
const labMitigation = document.getElementById('labMitigation');
const labProjectLink = document.getElementById('labProjectLink');
const contactForm = document.querySelector('.contact-form');
const contactIntentButtons = [...document.querySelectorAll('[data-contact-intent]')];
const recruiterProfileDialog = document.getElementById('recruiterProfileDialog');
const recruiterProfileTriggers = [...document.querySelectorAll('.profile-md-trigger')];
const recruiterProfilePreview = document.querySelector('[data-readme-preview]');
const recruiterProfileRaw = document.querySelector('[data-readme-raw]');
const recruiterProfileToc = document.querySelector('[data-readme-toc]');
const recruiterProfileMeta = document.querySelector('[data-readme-meta]');
const recruiterProfileTabs = [...document.querySelectorAll('[data-readme-view]')];
const backToTopLinks = [...document.querySelectorAll('.footer-top')];

let activeProjectFilter = 'all';
let copyResetTimer;
let recruiterProfilePromise;
let recruiterProfileLastTrigger;
let recruiterProfileRequestId = 0;
let certificateLastTrigger;

function translate(source) {
  return window.NicoverseI18n?.translate(source) ?? source;
}

function t(key, variables) {
  return window.NicoverseI18n?.t(key, variables) ?? key;
}

const labScenarios = {
  sql: {
    severity: 'SEVERITY::HIGH',
    level: 'high',
    flowStage: 'Consulta SQL',
    finding: 'Entrada não confiável alcança a camada de consulta.',
    cause: 'A consulta é montada sem separar dados de instruções SQL.',
    impact: 'A lógica da consulta pode ser alterada e expor ou modificar dados.',
    mitigations: [
      'Usar consultas parametrizadas.',
      'Validar entradas conforme o contexto.',
      'Aplicar privilégio mínimo ao banco.'
    ],
    output: `[00:00:01] local policy profile loaded... OK
[00:00:02] simulated request evaluated... OK
[00:00:03] security checkpoint: QUERY_LAYER

RISK_DETECTED :: A03_INJECTION
SCAN_STATUS   :: ACTION_REQUIRED`
  },
  xss: {
    severity: 'SEVERITY::MEDIUM',
    level: 'medium',
    flowStage: 'Renderização HTML',
    finding: 'Conteúdo não confiável chega à página sem tratamento contextual.',
    cause: 'A saída é renderizada sem codificação adequada ao contexto.',
    impact: 'Código não confiável pode ser executado no navegador de outros usuários.',
    mitigations: [
      'Codificar a saída conforme o contexto.',
      'Sanitizar HTML com biblioteca confiável quando necessário.',
      'Adotar uma Content Security Policy (CSP).'
    ],
    output: `[00:00:01] local browser policy loaded... OK
[00:00:02] simulated output reviewed... OK
[00:00:03] security checkpoint: HTML_RENDER

RISK_DETECTED :: CROSS_SITE_SCRIPTING
SCAN_STATUS   :: OUTPUT_HARDENING_REQUIRED`
  },
  'weak-password': {
    severity: 'SEVERITY::MEDIUM',
    level: 'medium',
    flowStage: 'Autenticação',
    finding: 'A política de autenticação não limita tentativas de acesso.',
    cause: 'Regras de senha e controles contra tentativas repetidas são insuficientes.',
    impact: 'Contas podem ficar expostas a tentativas repetidas ou reutilização de credenciais.',
    mitigations: [
      'Armazenar senhas com algoritmo moderno de hash.',
      'Limitar tentativas e aplicar atrasos progressivos.',
      'Oferecer autenticação multifator.'
    ],
    output: `[00:00:01] local authentication policy loaded... OK
[00:00:02] repeated attempts simulated... UNTHROTTLED
[00:00:03] security checkpoint: AUTHENTICATION

RISK_DETECTED :: A07_AUTH_FAILURE
SCAN_STATUS   :: POLICY_UPDATE_REQUIRED`
  },
  idor: {
    severity: 'SEVERITY::HIGH',
    level: 'high',
    flowStage: 'Autorização por objeto',
    finding: 'A autorização não confirma a permissão para o objeto solicitado.',
    cause: 'A propriedade do recurso não é verificada a cada operação.',
    impact: 'Um usuário pode alcançar registros que pertencem a outra conta.',
    mitigations: [
      'Validar autorização no nível do objeto em cada requisição.',
      'Adotar política de negação por padrão.',
      'Cobrir controles de acesso com testes e logs de auditoria.'
    ],
    output: `[00:00:01] local access policy loaded... OK
[00:00:02] simulated ownership check... MISSING
[00:00:03] security checkpoint: OBJECT_AUTHORIZATION

RISK_DETECTED :: A01_BROKEN_ACCESS_CONTROL
SCAN_STATUS   :: ACCESS_RULE_REQUIRED`
  }
};

function readPreference(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function savePreference(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // O site continua funcional se o navegador bloquear armazenamento local.
  }
}

function closeMenu({ returnFocus = false } = {}) {
  if (!menuToggle || !nav) return;
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', t('menuOpen'));
  if (returnFocus) menuToggle.focus();
}

function setTheme(theme) {
  const isLight = theme === 'light';
  root.classList.toggle('light', isLight);
  savePreference('nicoverse-theme', isLight ? 'light' : 'dark');

  if (themeToggle) {
    themeToggle.textContent = isLight ? 'dark_mode' : 'light_mode';
    themeToggle.setAttribute('aria-pressed', String(isLight));
    themeToggle.setAttribute('aria-label', isLight ? t('themeDark') : t('themeLight'));
    themeToggle.setAttribute('title', isLight ? t('themeDark') : t('themeLight'));
  }

  themeMeta?.setAttribute('content', isLight ? '#f4f7fa' : '#060a0d');
}

function updateProjectVisibility() {
  const recruiterMode = body.classList.contains('recruiter-mode');
  let visibleCount = 0;

  projects.forEach(project => {
    const categories = (project.dataset.category || '').split(' ');
    const matchesFilter = activeProjectFilter === 'all' || categories.includes(activeProjectFilter);
    const isRecruiterPrimary = project.hasAttribute('data-recruiter-primary');
    const allowedInRecruiterMode = !recruiterMode || isRecruiterPrimary || !project.hasAttribute('data-recruiter-secondary');
    const visible = matchesFilter && allowedInRecruiterMode;

    project.classList.toggle('hidden', !visible);
    project.setAttribute('aria-hidden', String(!visible));
    if (visible) visibleCount += 1;
  });

  if (filterStatus) {
    filterStatus.textContent = t(visibleCount === 1 ? 'filterOne' : 'filterMany', { count: visibleCount });
  }
}

function setRecruiterMode(enabled, { announce = true } = {}) {
  body.classList.toggle('recruiter-mode', enabled);
  savePreference('nicoverse-recruiter-mode', enabled ? 'on' : 'off');

  if (recruiterBrief) recruiterBrief.dataset.mode = enabled ? 'quick-scan' : 'full';
  if (recruiterToggle) {
    recruiterToggle.classList.toggle('active', enabled);
    recruiterToggle.setAttribute('aria-pressed', String(enabled));
    recruiterToggle.textContent = enabled ? 'recruiter_mode::ON' : 'recruiter_mode';
  }

  if (announce && recruiterModeStatus) {
    recruiterModeStatus.textContent = enabled ? t('recruiterOn') : t('recruiterOff');
  }

  updateProjectVisibility();
}

function initTheme() {
  setTheme(root.classList.contains('light') ? 'light' : 'dark');
  themeToggle?.addEventListener('click', () => {
    setTheme(root.classList.contains('light') ? 'dark' : 'light');
    closeMenu();
  });
}

function initRecruiterMode() {
  const queryMode = new URLSearchParams(window.location.search).get('mode');
  const enabled = queryMode === 'recruiter'
    || (queryMode !== 'full' && readPreference('nicoverse-recruiter-mode') === 'on');

  setRecruiterMode(enabled, { announce: false });
  recruiterToggle?.addEventListener('click', () => {
    const activate = !body.classList.contains('recruiter-mode');
    setRecruiterMode(activate);
    closeMenu();
    if (activate) recruiterBrief?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}

function initMenu() {
  if (!menuToggle || !nav) return;

  menuToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? t('menuClose') : t('menuOpen'));
  });

  navLinks.forEach(link => link.addEventListener('click', () => closeMenu()));

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      closeMenu({ returnFocus: true });
    }
  });

  document.addEventListener('pointerdown', event => {
    if (nav.classList.contains('open') && !nav.contains(event.target) && !menuToggle.contains(event.target)) {
      closeMenu();
    }
  });

  const desktopQuery = window.matchMedia('(min-width: 1101px)');
  const handleDesktop = event => {
    if (event.matches) closeMenu();
  };

  if (typeof desktopQuery.addEventListener === 'function') {
    desktopQuery.addEventListener('change', handleDesktop);
  } else if (typeof desktopQuery.addListener === 'function') {
    desktopQuery.addListener(handleDesktop);
  }
}

function initHeroRuntime() {
  const hero = document.querySelector('.hero');
  const title = document.getElementById('hero-title');
  const terminalOutput = document.querySelector('[data-terminal-output]');
  const terminalStatus = document.querySelector('[data-terminal-status]');
  const terminalCommand = document.querySelector('[data-terminal-command]');
  const terminalTabs = [...document.querySelectorAll('[data-terminal-view]')];
  const flow = document.querySelector('.packet-flow');
  const modeStatus = document.querySelector('[data-mode-status]');
  const stateMutators = [...document.querySelectorAll('[data-state-mutator]')];
  const cursorTelemetry = document.querySelector('[data-cursor-telemetry]');
  const nicolas = {
    mode: 'FULLSTACK',
    base: 'Campinas_BR // IFSP',
    stack: ['Python', 'Node.js', 'C#', 'SQL'],
    focus: 'APIs & Arquitetura Web',
    status: 'Disponível para Estágio'
  };
  const stackOptions = [
    nicolas.stack,
    ['Wireshark', 'Redes', 'Hardening'],
    ['JS', 'HTML5', 'CSS3', 'Blender']
  ];
  const focusOptions = [
    'APIs & Arquitetura Web',
    'Análise de Tráfego & IIoT',
    'Interfaces Reativas & Dados'
  ];
  const flowItems = flow
    ? [...flow.querySelectorAll('.flow-domain, .flow-route, .flow-packet, .flow-project')]
    : [];
  let stackIndex = 0;
  let focusIndex = 0;
  let hoveredDomain = '';
  let selectedDomain = '';
  const scrambleFrames = new WeakMap();
  const terminalContent = {
    whoami: {
      command: 'whoami',
      text: 'Graduando em Análise e Desenvolvimento de Sistemas no IFSP Campinas, com foco em engenharia de IA, análise de dados e cibersegurança. Desenvolvo aplicações, APIs e plataformas orientadas a dados, estudando LLMs e o uso de APIs da Anthropic e da OpenAI.'
    },
    ic_pesquisa: {
      command: 'cat ic_pesquisa.log',
      text: 'Projeto de Iniciação Científica aprovado em novembro de 2026, com início previsto para fevereiro de 2027. A pesquisa investiga terceirização cognitiva, retenção de conhecimento e riscos de cibersegurança no desenvolvimento de software assistido por LLMs.'
    },
    recruiter: {
      command: 'cat recruiter_profile.md',
      text: 'Disponível para estágio em desenvolvimento de software, soluções digitais ou cibersegurança. Formação técnica em Desenvolvimento de Sistemas e graduação em ADS no IFSP Campinas, com conclusão prevista em 2027 / 2028. Inglês intermediário B1.'
    }
  };

  function scrambleText(element, text, duration) {
    text = translate(text);
    const activeFrame = scrambleFrames.get(element);
    if (activeFrame) window.cancelAnimationFrame(activeFrame);

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      element.textContent = text;
      return;
    }

    const alphabet = '0123456789ABCDEF';
    const start = performance.now();
    const frame = timestamp => {
      const progress = Math.min((timestamp - start) / duration, 1);
      const revealed = Math.floor(text.length * progress);
      element.textContent = [...text].map((character, index) => {
        if (/\s/.test(character) || index < revealed || progress === 1) return character;
        return alphabet[Math.floor(Math.random() * alphabet.length)];
      }).join('');

      if (progress < 1) {
        scrambleFrames.set(element, window.requestAnimationFrame(frame));
      } else {
        scrambleFrames.delete(element);
        element.textContent = text;
      }
    };

    scrambleFrames.set(element, window.requestAnimationFrame(frame));
  }

  function selectTerminalView(view) {
    const content = terminalContent[view];
    if (!content || !terminalOutput || !terminalCommand) return;

    terminalTabs.forEach(tab => {
      const selected = tab.dataset.terminalView === view;
      tab.classList.toggle('active', selected);
      tab.setAttribute('aria-selected', String(selected));
      if (selected) terminalOutput.setAttribute('aria-labelledby', tab.id);
    });
    terminalCommand.textContent = content.command;
    if (terminalStatus) terminalStatus.textContent = translate(content.text);
    scrambleText(terminalOutput, content.text, 650);
  }

  function updateFlowFocus() {
    if (!flow) return;
    const activeDomain = hoveredDomain || selectedDomain;
    flow.dataset.activeDomain = activeDomain;
    flowItems.forEach(item => {
      const matches = (item.dataset.domains || '').split(/\s+/).includes(activeDomain);
      item.classList.toggle('is-muted', Boolean(activeDomain) && !matches);
      item.classList.toggle('is-active', Boolean(activeDomain) && matches);
    });
  }

  function setSelectedDomain(domain) {
    selectedDomain = domain;
    updateFlowFocus();
  }

  function formatStack(stack) {
    return stack.map(item => JSON.stringify(translate(item))).join(', ');
  }

  function updateState(mutator) {
    const key = mutator.dataset.stateMutator;
    const value = mutator.querySelector('[data-state-value]');
    if (!value) return;

    if (key === 'mode') {
      nicolas.mode = nicolas.mode === 'FULLSTACK' ? 'SECURITY' : 'FULLSTACK';
      const securityMode = nicolas.mode === 'SECURITY';
      document.body.classList.toggle('mode-security', securityMode);
      if (modeStatus) modeStatus.textContent = securityMode ? 'STATE: SECURITY_OPS' : 'STATE: FULLSTACK_ACTIVE';
      setSelectedDomain(securityMode ? 'security' : 'fullstack');
      scrambleText(value, nicolas.mode, 480);
      return;
    }

    if (key === 'stack') {
      stackIndex = (stackIndex + 1) % stackOptions.length;
      nicolas.stack = stackOptions[stackIndex];
      setSelectedDomain(['fullstack', 'security', 'interface'][stackIndex]);
      scrambleText(value, formatStack(nicolas.stack), 520);
      return;
    }

    if (key === 'focus') {
      focusIndex = (focusIndex + 1) % focusOptions.length;
      nicolas.focus = focusOptions[focusIndex];
      scrambleText(value, nicolas.focus, 520);
    }
  }

  const refreshLanguage = () => {
    const selected = terminalTabs.find(tab => tab.classList.contains('active'));
    selectTerminalView(selected?.dataset.terminalView || 'whoami');
    const focusValue = hero?.querySelector('[data-state-value="focus"]');
    const stackValue = hero?.querySelector('[data-state-value="stack"]');
    if (focusValue) scrambleText(focusValue, nicolas.focus, 0);
    if (stackValue) scrambleText(stackValue, formatStack(nicolas.stack), 0);
  };
  window.addEventListener('nicoverse:languagechange', refreshLanguage);
  refreshLanguage();

  if (title) scrambleText(title, title.dataset.text || title.textContent, 1000);

  terminalTabs.forEach(tab => {
    tab.addEventListener('click', () => selectTerminalView(tab.dataset.terminalView));
  });

  document.querySelectorAll('[data-terminal-trigger]').forEach(trigger => {
    trigger.addEventListener('click', () => selectTerminalView(trigger.dataset.terminalTrigger));
  });

  stateMutators.forEach(mutator => {
    mutator.addEventListener('click', () => updateState(mutator));
  });

  if (hero) {
    hero.addEventListener('pointermove', event => {
      if (event.pointerType !== 'mouse') return;
      const heroBounds = hero.getBoundingClientRect();
      const localX = Math.round(event.clientX - heroBounds.left);
      const localY = Math.round(event.clientY - heroBounds.top);
      hero.classList.add('cursor-active');
      hero.style.setProperty('--cursor-screen-x', `${event.clientX}px`);
      hero.style.setProperty('--cursor-screen-y', `${event.clientY}px`);
      if (cursorTelemetry) {
        cursorTelemetry.textContent = `0x${localX.toString(16).toUpperCase().padStart(3, '0')} // 0x${localY.toString(16).toUpperCase().padStart(3, '0')}`;
      }
    });

    hero.addEventListener('pointerleave', () => {
      hero.classList.remove('cursor-active');
    });
  }

  if (flow) {
    flow.querySelectorAll('.flow-domain').forEach(button => {
      const activate = () => {
        hoveredDomain = button.dataset.domain || '';
        updateFlowFocus();
      };
      const restoreSelection = () => {
        if (!button.matches(':hover, :focus')) hoveredDomain = '';
        updateFlowFocus();
      };

      button.addEventListener('pointerenter', activate);
      button.addEventListener('pointerleave', restoreSelection);
      button.addEventListener('focus', activate);
      button.addEventListener('blur', restoreSelection);
    });
  }
}

function initBackToTop() {
  backToTopLinks.forEach(link => {
    link.addEventListener('click', event => {
      event.preventDefault();

      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth'
      });

      window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}#top`);
    });
  });
}

function initProjectFilters() {
  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      activeProjectFilter = button.dataset.filter || 'all';
      filterButtons.forEach(item => {
        const active = item === button;
        item.classList.toggle('active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      updateProjectVisibility();
    });
  });
}

function initScrollSpy() {
  if (!('IntersectionObserver' in window)) return;

  const sections = navLinks
    .map(link => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);
  const visibility = new Map();

  const spy = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      visibility.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
    });

    const active = [...visibility.entries()].sort((a, b) => b[1] - a[1])[0];
    if (!active || active[1] === 0) return;

    navLinks.forEach(link => {
      const current = link.getAttribute('href') === `#${active[0]}`;
      link.classList.toggle('active', current);
      if (current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }, { threshold: [0.12, 0.3, 0.55], rootMargin: '-18% 0px -58% 0px' });

  sections.forEach(section => spy.observe(section));
}

function initReveal() {
  if (!('IntersectionObserver' in window)) {
    revealItems.forEach(item => item.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px' });

  revealItems.forEach(item => observer.observe(item));
}

function initSecurityLab() {
  if (!labButtons.length) return;

  const selectScenario = button => {
    const scenario = labScenarios[button.dataset.risk];
    if (!scenario) return;

    labButtons.forEach(item => {
      const active = item === button;
      item.classList.toggle('active', active);
      item.setAttribute('aria-pressed', String(active));
    });

    if (labSeverity) {
      labSeverity.textContent = scenario.severity;
      labSeverity.dataset.level = scenario.level;
    }
    if (labOutput) labOutput.textContent = scenario.output;
    if (labFlowStage) labFlowStage.textContent = translate(scenario.flowStage);
    if (labFinding) labFinding.textContent = translate(scenario.finding);
    if (labCause) labCause.textContent = translate(scenario.cause);
    if (labImpact) labImpact.textContent = translate(scenario.impact);
    if (labMitigation) {
      labMitigation.replaceChildren(...scenario.mitigations.map(mitigation => {
        const item = document.createElement('li');
        item.textContent = translate(mitigation);
        return item;
      }));
    }
    if (labProjectLink) {
      labProjectLink.href = 'https://github.com/nicolasdanieldev/SalonTech2';
      labProjectLink.target = '_blank';
      labProjectLink.rel = 'noopener noreferrer';
      labProjectLink.textContent = translate('Abrir repositório relacionado: SalonTech');
    }
    labFlowSteps.forEach((step, index) => {
      if (index === 2) step.setAttribute('aria-current', 'step');
      else step.removeAttribute('aria-current');
    });
  };

  labButtons.forEach(button => {
    button.addEventListener('click', () => selectScenario(button));
  });

  const initialButton = labButtons.find(button => button.classList.contains('active')) || labButtons[0];
  selectScenario(initialButton);
  window.addEventListener('nicoverse:languagechange', () => {
    selectScenario(labButtons.find(button => button.classList.contains('active')) || initialButton);
  });
}

function initCertificateImages() {
  certificateImages.forEach(image => {
    const card = image.closest('.credential-card');
    const showImage = () => card?.classList.add('has-certificate-image');
    const showFallback = () => {
      card?.classList.remove('has-certificate-image');
      image.hidden = true;
    };

    image.addEventListener('load', showImage, { once: true });
    image.addEventListener('error', showFallback, { once: true });

    if (image.complete) {
      if (image.naturalWidth > 0) showImage();
      else showFallback();
    }
  });
}

function initCertificateViewer() {
  if (!certificateDialog || !certificateDialogImage || !certificateImages.length) return;
  const closeButton = certificateDialog.querySelector('.certificate-viewer-close');
  const controls = [];

  const updateControlLabels = () => {
    controls.forEach(({ button, image }) => {
      button.textContent = t('certificateExpandShort');
      button.setAttribute('aria-label', t('certificateExpand', { title: image.alt }));
    });
    closeButton?.setAttribute('aria-label', t('certificateClose'));
    if (certificateDialog.open && certificateLastTrigger) {
      const image = controls.find(control => control.button === certificateLastTrigger)?.image;
      if (image) {
        certificateDialogImage.alt = image.alt;
        if (certificateDialogTitle) certificateDialogTitle.textContent = image.alt;
      }
    }
  };

  certificateImages.forEach(image => {
    const container = image.closest('.credential-img-container');
    if (!container) return;

    const button = document.createElement('button');
    button.className = 'certificate-zoom';
    button.type = 'button';
    button.addEventListener('click', () => {
      certificateLastTrigger = button;
      certificateDialogImage.src = image.currentSrc || image.src;
      certificateDialogImage.alt = image.alt;
      if (certificateDialogTitle) certificateDialogTitle.textContent = image.alt;
      body.classList.add('certificate-open');
      if (typeof certificateDialog.showModal === 'function') certificateDialog.showModal();
      else certificateDialog.setAttribute('open', '');
    });
    container.append(button);
    controls.push({ button, image });
  });

  updateControlLabels();
  closeButton?.addEventListener('click', () => certificateDialog.close());
  certificateDialog.addEventListener('click', event => {
    if (event.target === certificateDialog) certificateDialog.close();
  });
  certificateDialog.addEventListener('close', () => {
    body.classList.remove('certificate-open');
    certificateLastTrigger?.focus();
  });
  window.addEventListener('nicoverse:languagechange', updateControlLabels);
}

function initCopyEmail() {
  copyEmailButtons.forEach(button => {
    button.addEventListener('click', async () => {
      const email = button.dataset.email || 'nicolas.d.daniell@gmail.com';
      const status = button.parentElement?.querySelector('.copy-status');

      try {
        if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
        await navigator.clipboard.writeText(email);
        clearTimeout(copyResetTimer);
        button.textContent = t('copied');
        if (status) status.textContent = t('copiedStatus');
        copyResetTimer = setTimeout(() => {
          button.textContent = t('copyEmail');
          if (status) status.textContent = '';
        }, 2000);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  });
}

function initContactForm() {
  if (!contactForm) return;

  const submitButton = contactForm.querySelector('.form-submit');
  const status = contactForm.querySelector('.form-status');
  const readiness = contactForm.querySelector('[data-form-readiness]');
  const messageCount = contactForm.querySelector('[data-message-count]');
  const honeypot = contactForm.querySelector('.honeypot');
  const normalizeSingleLine = value => value.normalize('NFC').trim().replace(/\s+/g, ' ');
  const normalizeMessage = value => value.normalize('NFC').trim();
  const namePattern = /^[\p{L}\p{M}]+(?:[ '’\-][\p{L}\p{M}]+)*$/u;
  const emailPattern = /^[A-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?(?:\.[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?)+$/i;
  const intentTemplates = {
    internship: { subject: 'contactSubjectInternship', message: 'contactDraftInternship' },
    project: { subject: 'contactSubjectProject', message: 'contactDraftProject' },
    collaboration: { subject: 'contactSubjectCollaboration', message: 'contactDraftCollaboration' },
    research: { subject: 'contactSubjectResearch', message: 'contactDraftResearch' }
  };

  const fields = {
    name: {
      input: contactForm.querySelector('#contactName'),
      error: contactForm.querySelector('#contactNameError'),
      check: contactForm.querySelector('[data-check="name"]'),
      normalize: normalizeSingleLine,
      validate(value) {
        if (!value) return t('formNameRequired');
        if (value.length < 2) return t('formNameShort');
        if (value.length > 80) return t('formNameLong');
        if (!namePattern.test(value)) return t('formNameChars');
        if ((value.match(/\p{L}/gu) || []).length < 2) return t('formNameInvalid');
        if (/([\p{L}\p{N}])\1{3,}/iu.test(value)) return t('formNameRepeated');
        return '';
      }
    },
    email: {
      input: contactForm.querySelector('#contactEmail'),
      error: contactForm.querySelector('#contactEmailError'),
      check: contactForm.querySelector('[data-check="email"]'),
      normalize: value => value.trim(),
      validate(value) {
        if (!value) return t('formEmailRequired');
        if (value.length > 254) return t('formEmailLong');
        if (value.includes('..') || !emailPattern.test(value)) return t('formEmailInvalid');
        if (value.split('@')[0].length > 64) return t('formEmailLocalLong');
        return '';
      }
    },
    subject: {
      input: contactForm.querySelector('#contactSubject'),
      error: contactForm.querySelector('#contactSubjectError'),
      check: contactForm.querySelector('[data-check="subject"]'),
      normalize: normalizeSingleLine,
      validate(value) {
        if (!value) return t('formSubjectRequired');
        if (value.length < 5) return t('formSubjectShort');
        if (value.length > 120) return t('formSubjectLong');
        if ((value.match(/[\p{L}\p{N}]/gu) || []).length < 3) return t('formSubjectInvalid');
        return '';
      }
    },
    message: {
      input: contactForm.querySelector('#contactMessage'),
      error: contactForm.querySelector('#contactMessageError'),
      check: contactForm.querySelector('[data-check="message"]'),
      normalize: normalizeMessage,
      validate(value) {
        if (!value) return t('formMessageRequired');
        if (value.length < 20) return t('formMessageShort');
        if (value.length > 2000) return t('formMessageLong');
        const words = value.match(/[\p{L}\p{N}][\p{L}\p{M}\p{N}'’_-]*/gu) || [];
        if (words.length < 3) return t('formMessageWords');
        return '';
      }
    }
  };

  if (Object.values(fields).some(field => !field.input || !field.error || !field.check)) return;

  function updateReadiness() {
    const readyCount = Object.values(fields).filter(field => field.isValid).length;
    if (readiness) {
      readiness.textContent = t('formReadiness', { count: readyCount });
      readiness.classList.toggle('is-ready', readyCount === 4);
    }

    if (contactForm.dataset.validationBlocked === 'true' && readyCount === 4 && status) {
      status.textContent = t('formReady');
      status.className = 'form-status success';
      delete contactForm.dataset.validationBlocked;
    }
  }

  function updateMessageCount() {
    if (!messageCount) return;
    messageCount.textContent = `${fields.message.input.value.length}/2000`;
  }

  function validateField(key, forceError = false) {
    const field = fields[key];
    const value = field.normalize(field.input.value);
    const errorMessage = field.validate(value);
    const showError = forceError || field.input.dataset.touched === 'true' || contactForm.dataset.submitted === 'true';

    field.isValid = !errorMessage;
    field.input.setCustomValidity(errorMessage);
    field.input.classList.toggle('is-invalid', showError && Boolean(errorMessage));
    field.input.classList.toggle('is-valid', Boolean(value) && !errorMessage);
    field.input.setAttribute('aria-invalid', String(showError && Boolean(errorMessage)));
    field.error.textContent = showError ? errorMessage : '';
    field.check.classList.toggle('is-ready', field.isValid);
    const needsReview = !field.isValid && (Boolean(value) || showError);
    field.check.classList.toggle('is-review', needsReview);

    const checkState = field.check.querySelector('[data-check-state]');
    if (checkState) {
      checkState.textContent = field.isValid
        ? t('fieldCheckReady')
        : needsReview
          ? t('fieldCheckReview')
          : t('fieldCheckPending');
    }

    updateReadiness();
    return field.isValid;
  }

  Object.entries(fields).forEach(([key, field]) => {
    field.isValid = false;
    field.input.addEventListener('input', () => {
      delete field.input.dataset.intentGenerated;
      if (key === 'message') updateMessageCount();
      validateField(key);
    });
    field.input.addEventListener('blur', () => {
      field.input.dataset.touched = 'true';
      field.input.value = field.normalize(field.input.value);
      if (key === 'message') updateMessageCount();
      validateField(key, true);
    });
    validateField(key);
  });

  updateMessageCount();

  contactIntentButtons.forEach(button => {
    button.addEventListener('click', () => {
      const template = intentTemplates[button.dataset.contactIntent];
      if (!template) return;

      const subjectInput = fields.subject.input;
      const messageInput = fields.message.input;
      if (!subjectInput.value.trim() || subjectInput.dataset.intentGenerated === 'true') {
        subjectInput.value = t(template.subject);
        subjectInput.dataset.intentGenerated = 'true';
      }
      if (!messageInput.value.trim() || messageInput.dataset.intentGenerated === 'true') {
        messageInput.value = t(template.message);
        messageInput.dataset.intentGenerated = 'true';
      }

      contactIntentButtons.forEach(item => {
        const selected = item === button;
        item.setAttribute('aria-pressed', String(selected));
      });
      validateField('subject');
      validateField('message');
      updateMessageCount();
      messageInput.focus();
    });
  });

  window.addEventListener('nicoverse:languagechange', () => {
    Object.keys(fields).forEach(key => validateField(key));
    if (submitButton && !submitButton.disabled) submitButton.textContent = t('submitIdle');
  });

  contactForm.addEventListener('invalid', event => {
    const key = Object.keys(fields).find(fieldKey => fields[fieldKey].input === event.target);
    if (!key) return;

    fields[key].input.dataset.touched = 'true';
    validateField(key, true);
    contactForm.dataset.validationBlocked = 'true';
    if (status) {
      status.textContent = t('formBlocked');
      status.className = 'form-status error';
    }
  }, true);

  contactForm.addEventListener('submit', async event => {
    event.preventDefault();
    contactForm.dataset.submitted = 'true';

    const validationResults = Object.keys(fields).map(key => validateField(key, true));
    const formIsValid = validationResults.every(Boolean) && contactForm.checkValidity();

    if (!formIsValid) {
      contactForm.dataset.validationBlocked = 'true';
      if (status) {
        status.textContent = t('formBlocked');
        status.className = 'form-status error';
      }
      Object.values(fields).find(field => !field.isValid)?.input.focus();
      contactForm.reportValidity();
      return;
    }

    if (honeypot?.value.trim()) return;
    delete contactForm.dataset.validationBlocked;

    Object.values(fields).forEach(field => {
      field.input.value = field.normalize(field.input.value);
    });

    if (submitButton) {
      submitButton.disabled = true;
      submitButton.setAttribute('aria-busy', 'true');
      submitButton.textContent = t('submitBusy');
    }
    if (status) {
      status.textContent = t('formSending');
      status.className = 'form-status';
    }

    try {
      const response = await fetch(contactForm.action, {
        method: 'POST',
        body: new FormData(contactForm),
        headers: { Accept: 'application/json' }
      });

      if (!response.ok) throw new Error('Form submission failed');
      contactForm.reset();
      delete contactForm.dataset.submitted;
      Object.values(fields).forEach(field => {
        delete field.input.dataset.touched;
        delete field.input.dataset.intentGenerated;
        field.input.setCustomValidity('');
        field.input.classList.remove('is-valid', 'is-invalid');
        field.input.setAttribute('aria-invalid', 'false');
        field.error.textContent = '';
        field.isValid = false;
      });
      contactIntentButtons.forEach(button => button.setAttribute('aria-pressed', 'false'));
      Object.keys(fields).forEach(key => validateField(key));
      updateMessageCount();
      if (status) {
        status.textContent = t('formSuccess');
        status.className = 'form-status success';
      }
    } catch {
      if (status) {
        status.textContent = t('formError');
        status.className = 'form-status error';
      }
    } finally {
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.removeAttribute('aria-busy');
        submitButton.textContent = t('submitIdle');
      }
    }
  });
}

function escapeMarkdownHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function safeMarkdownUrl(value) {
  const url = String(value).trim();
  return /^(https?:\/\/|mailto:|#)/i.test(url) ? url : null;
}

function renderInlineMarkdown(value) {
  const codeTokens = [];
  const linkTokens = [];
  let output = String(value);

  output = output.replace(/`([^`\n]+)`/g, (_, code) => {
    const token = `NICO_CODE_TOKEN_${codeTokens.length}_END`;
    codeTokens.push({ token, code });
    return token;
  });

  output = output.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, href) => {
    const token = `NICO_LINK_TOKEN_${linkTokens.length}_END`;
    linkTokens.push({ token, label, href });
    return token;
  });

  output = escapeMarkdownHtml(output)
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');

  codeTokens.forEach(({ token, code }) => {
    output = output.replaceAll(token, `<code>${escapeMarkdownHtml(code)}</code>`);
  });

  linkTokens.forEach(({ token, label, href }) => {
    const safeUrl = safeMarkdownUrl(href);
    const safeLabel = escapeMarkdownHtml(label).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    const renderedLink = safeUrl
      ? `<a href="${escapeMarkdownHtml(safeUrl)}"${/^https?:\/\//i.test(safeUrl) ? ' target="_blank" rel="noopener noreferrer"' : ''}>${safeLabel}</a>`
      : safeLabel;
    output = output.replaceAll(token, renderedLink);
  });

  return output;
}

function plainMarkdownText(value) {
  return String(value)
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[*_`]/g, '')
    .trim();
}

function markdownSlug(value, usedSlugs) {
  const base = plainMarkdownText(value)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '') || 'section';
  const count = usedSlugs.get(base) || 0;
  usedSlugs.set(base, count + 1);
  return count ? `${base}-${count + 1}` : base;
}

function renderMarkdownDocument(source) {
  const normalized = String(source).replace(/\r\n?/g, '\n');
  const frontmatterMatch = normalized.match(/^---\n([\s\S]*?)\n---(?:\n|$)/);
  const frontmatter = frontmatterMatch?.[1] || '';
  const markdown = frontmatterMatch ? normalized.slice(frontmatterMatch[0].length) : normalized;
  const lines = markdown.split('\n');
  const html = [];
  const headings = [];
  const usedSlugs = new Map();
  let paragraph = [];
  let quote = [];
  let listType = '';
  let listItems = [];
  let detailsOpen = false;

  const renderLines = blockLines => blockLines.map(line => {
    const hardBreak = / {2}$/.test(line);
    return `${renderInlineMarkdown(line.trim())}${hardBreak ? '<br>' : ' '}`;
  }).join('').trim();

  const flushParagraph = () => {
    if (!paragraph.length) return;
    html.push(`<p>${renderLines(paragraph)}</p>`);
    paragraph = [];
  };

  const flushQuote = () => {
    if (!quote.length) return;
    html.push(`<blockquote><p>${renderLines(quote)}</p></blockquote>`);
    quote = [];
  };

  const flushList = () => {
    if (!listItems.length || !listType) return;
    html.push(`<${listType}>${listItems.map(item => `<li>${renderInlineMarkdown(item)}</li>`).join('')}</${listType}>`);
    listType = '';
    listItems = [];
  };

  const flushBlocks = () => {
    flushParagraph();
    flushQuote();
    flushList();
  };

  lines.forEach(line => {
    const heading = line.match(/^(#{1,3})\s+(.+)$/);
    const unorderedItem = line.match(/^[-*]\s+(.+)$/);
    const orderedItem = line.match(/^\d+\.\s+(.+)$/);
    const quoteLine = line.match(/^>\s?(.*)$/);
    const summary = line.match(/^<summary>([\s\S]*)<\/summary>$/i);

    if (!line.trim()) {
      flushBlocks();
      return;
    }

    if (/^<details>$/i.test(line.trim())) {
      flushBlocks();
      html.push('<details>');
      detailsOpen = true;
      return;
    }

    if (/^<\/details>$/i.test(line.trim())) {
      flushBlocks();
      if (detailsOpen) html.push('</details>');
      detailsOpen = false;
      return;
    }

    if (summary && detailsOpen) {
      flushBlocks();
      const summaryText = summary[1].replace(/<[^>]+>/g, '').trim();
      html.push(`<summary><strong>${escapeMarkdownHtml(summaryText)}</strong></summary>`);
      return;
    }

    if (heading) {
      flushBlocks();
      const level = heading[1].length;
      const label = heading[2].trim();
      const id = markdownSlug(label, usedSlugs);
      html.push(`<h${level} id="${id}">${renderInlineMarkdown(label)}</h${level}>`);
      if (level === 2) headings.push({ id, label: plainMarkdownText(label) });
      return;
    }

    if (/^-{3,}$/.test(line.trim())) {
      flushBlocks();
      html.push('<hr>');
      return;
    }

    if (quoteLine) {
      flushParagraph();
      flushList();
      quote.push(quoteLine[1]);
      return;
    }

    if (unorderedItem || orderedItem) {
      flushParagraph();
      flushQuote();
      const nextListType = unorderedItem ? 'ul' : 'ol';
      if (listType && listType !== nextListType) flushList();
      listType = nextListType;
      listItems.push((unorderedItem || orderedItem)[1]);
      return;
    }

    flushQuote();
    flushList();
    paragraph.push(line);
  });

  flushBlocks();
  if (detailsOpen) html.push('</details>');

  const lastUpdated = frontmatter.match(/^last_updated:\s*["']?([^"'\n]+)["']?/m)?.[1]?.trim();
  return { html: html.join('\n'), headings, lastUpdated };
}

function buildRecruiterProfileToc(headings) {
  if (!recruiterProfileToc) return;
  recruiterProfileToc.replaceChildren();

  if (!headings.length) {
    const emptyState = document.createElement('span');
    emptyState.textContent = t('noSections');
    recruiterProfileToc.append(emptyState);
    return;
  }

  headings.forEach(({ id, label }) => {
    const link = document.createElement('a');
    link.href = `#${id}`;
    link.textContent = label;
    link.addEventListener('click', event => {
      event.preventDefault();
      recruiterProfileToc.querySelectorAll('a').forEach(item => item.classList.toggle('active', item === link));
      recruiterProfilePreview?.querySelector(`#${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    recruiterProfileToc.append(link);
  });
}

function setRecruiterProfileView(view) {
  const nextView = view === 'raw' ? 'raw' : 'preview';
  if (recruiterProfileDialog) recruiterProfileDialog.dataset.view = nextView;
  if (recruiterProfilePreview) recruiterProfilePreview.hidden = nextView !== 'preview';
  const rawPanel = recruiterProfileRaw?.closest('.markdown-raw');
  if (rawPanel) rawPanel.hidden = nextView !== 'raw';

  recruiterProfileTabs.forEach(tab => {
    const active = tab.dataset.readmeView === nextView;
    tab.classList.toggle('active', active);
    tab.setAttribute('aria-selected', String(active));
    tab.tabIndex = active ? 0 : -1;
  });
}

function loadRecruiterProfile() {
  if (recruiterProfilePromise) return recruiterProfilePromise;

  const requestId = ++recruiterProfileRequestId;
  const profilePath = window.NicoverseI18n?.language === 'en'
    ? 'assets/docs/recruiter_profile.en.md'
    : 'assets/docs/recruiter_profile.md';

  recruiterProfilePromise = fetch(profilePath, { cache: 'no-cache' })
    .then(response => {
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return response.text();
    })
    .then(source => {
      if (requestId !== recruiterProfileRequestId) return;
      const rendered = renderMarkdownDocument(source);
      if (recruiterProfilePreview) recruiterProfilePreview.innerHTML = rendered.html;
      if (recruiterProfileRaw) recruiterProfileRaw.textContent = source;
      buildRecruiterProfileToc(rendered.headings);

      if (recruiterProfileMeta) {
        const lineCount = source.trimEnd().split(/\r?\n/).length;
        const updated = rendered.lastUpdated ? t('readmeUpdated', { date: rendered.lastUpdated }) : '';
        recruiterProfileMeta.textContent = t('readmeLines', {
          lines: lineCount,
          sections: rendered.headings.length,
          updated
        });
      }
    })
    .catch(() => {
      if (requestId !== recruiterProfileRequestId) return;
      recruiterProfilePromise = null;
      if (recruiterProfilePreview) {
        recruiterProfilePreview.innerHTML = `<p class="readme-error">${escapeMarkdownHtml(t('readmeError'))}</p>`;
      }
      if (recruiterProfileMeta) recruiterProfileMeta.textContent = 'render_error';
    });

  return recruiterProfilePromise;
}

function initRecruiterProfile() {
  if (!recruiterProfileDialog || !recruiterProfileTriggers.length) return;
  const closeButton = recruiterProfileDialog.querySelector('.readme-close');

  recruiterProfileTriggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      recruiterProfileLastTrigger = trigger;
      setRecruiterProfileView('preview');
      body.classList.add('readme-open');
      if (typeof recruiterProfileDialog.showModal === 'function') recruiterProfileDialog.showModal();
      else recruiterProfileDialog.setAttribute('open', '');
      loadRecruiterProfile();
    });
  });

  closeButton?.addEventListener('click', () => recruiterProfileDialog.close());
  recruiterProfileDialog.addEventListener('click', event => {
    if (event.target === recruiterProfileDialog) recruiterProfileDialog.close();
  });
  recruiterProfileDialog.addEventListener('close', () => {
    body.classList.remove('readme-open');
    recruiterProfileLastTrigger?.focus();
  });

  recruiterProfileTabs.forEach((tab, index) => {
    tab.addEventListener('click', () => setRecruiterProfileView(tab.dataset.readmeView));
    tab.addEventListener('keydown', event => {
      if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
      event.preventDefault();
      const direction = event.key === 'ArrowRight' ? 1 : -1;
      const nextTab = recruiterProfileTabs[(index + direction + recruiterProfileTabs.length) % recruiterProfileTabs.length];
      nextTab.click();
      nextTab.focus();
    });
  });

  window.addEventListener('nicoverse:languagechange', () => {
    recruiterProfileRequestId += 1;
    recruiterProfilePromise = null;
    if (recruiterProfileDialog.open) loadRecruiterProfile();
  });
}

/* ==========================================================================
   CYBERSECURITY LOADER LOGIC
   ========================================================================== */
function initCyberLoader() {
  const loader = document.getElementById('cyber-loader');
  if (!loader) return;

  const forceBoot = new URLSearchParams(window.location.search).get('boot') === 'true';
  let hasBooted = false;
  try {
    hasBooted = sessionStorage.getItem('nicoverse-booted') === 'true';
  } catch {
    // A sequência ainda funciona quando o armazenamento da sessão é bloqueado.
  }

  if (hasBooted && !forceBoot) return;
  if (!navigator.onLine) return;

  const logBox = document.getElementById('loader-log');
  const progressBar = document.getElementById('loader-bar');
  const progressTrack = loader.querySelector('[role="progressbar"]');
  const percentText = document.getElementById('loader-percent');
  const statusText = document.getElementById('loader-status-text');
  const skipButton = document.getElementById('skip-loader-btn');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const previousFocus = document.activeElement;
  const timers = new Set();
  let currentStep = 0;
  let finished = false;

  const bootLogs = window.NicoverseI18n?.language === 'en'
    ? [
      { text: '[IDENTITY] Syncing the Campinas signal and profile focus...', status: 'Aligning identity and technical focus', progress: 15 },
      { text: '[PROJECTS] Indexing selected builds and research...', status: 'Organizing projects and research', progress: 35 },
      { text: '[SECURITY] Preparing the educational security lab...', status: 'Preparing the educational security lab', progress: 55 },
      { text: '[INTERFACE] Bringing interactive modules online...', status: 'Activating interactive modules', progress: 80 },
      { text: '[NICO_READY] Portfolio unlocked. Welcome to Nicoverse.', status: 'Portfolio ready — welcome', progress: 100 }
    ]
    : [
      { text: '[IDENTIDADE] Sincronizando sinal de Campinas e foco do perfil...', status: 'Alinhando identidade e foco técnico', progress: 15 },
      { text: '[PROJETOS] Mapeando projetos e pesquisa selecionados...', status: 'Organizando projetos e pesquisa', progress: 35 },
      { text: '[SEGURANÇA] Preparando o laboratório educacional...', status: 'Preparando o laboratório educacional', progress: 55 },
      { text: '[INTERFACE] Ativando os módulos interativos...', status: 'Ativando módulos interativos', progress: 80 },
      { text: '[NICO_PRONTO] Portfólio conectado. Bem-vindo ao Nicoverse.', status: 'Portfólio pronto — bem-vindo', progress: 100 }
    ];

  function schedule(callback, delay) {
    const timer = window.setTimeout(() => {
      timers.delete(timer);
      callback();
    }, delay);
    timers.add(timer);
  }

  function handleEscape(event) {
    if (event.key === 'Escape') finishLoader();
  }

  function finishLoader() {
    if (finished) return;
    finished = true;
    timers.forEach(timer => window.clearTimeout(timer));
    timers.clear();
    document.removeEventListener('keydown', handleEscape);
    loader.classList.add('is-loaded');
    loader.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('cyber-boot-active');

    try {
      sessionStorage.setItem('nicoverse-booted', 'true');
    } catch {
      // Não impedir o acesso quando o armazenamento da sessão estiver indisponível.
    }

    schedule(() => {
      loader.hidden = true;
      loader.classList.remove('is-active');
      if (previousFocus instanceof HTMLElement) previousFocus.focus({ preventScroll: true });
    }, reduceMotion ? 0 : 620);
  }

  function runNextStep() {
    if (finished) return;
    if (currentStep >= bootLogs.length) {
      schedule(finishLoader, reduceMotion ? 50 : 400);
      return;
    }

    const step = bootLogs[currentStep];
    if (logBox) {
      const line = document.createElement('span');
      const prefix = document.createElement('span');
      const message = document.createElement('span');
      line.className = 'log-line';
      prefix.className = 'prefix';
      prefix.textContent = '> ';
      message.className = currentStep === bootLogs.length - 1 ? 'success' : 'warn';
      message.textContent = step.text;
      line.append(prefix, message);
      logBox.appendChild(line);
      logBox.scrollTop = logBox.scrollHeight;
    }

    if (progressBar) progressBar.style.width = `${step.progress}%`;
    if (progressTrack) progressTrack.setAttribute('aria-valuenow', String(step.progress));
    if (percentText) percentText.textContent = `${step.progress}%`;
    if (statusText) statusText.textContent = step.status;
    currentStep += 1;
    schedule(runNextStep, reduceMotion ? 60 : Math.floor(Math.random() * 250) + 300);
  }

  loader.hidden = false;
  loader.setAttribute('aria-hidden', 'false');
  loader.classList.add('is-active');
  document.body.classList.add('cyber-boot-active');
  skipButton?.addEventListener('click', finishLoader, { once: true });
  document.addEventListener('keydown', handleEscape);
  skipButton?.focus({ preventScroll: true });
  schedule(runNextStep, reduceMotion ? 0 : 100);
}

function init() {
  window.NicoverseI18n?.init();
  initCyberLoader();
  window.NicoverseNetworkGuard?.init();
  initTheme();
  initRecruiterMode();
  initMenu();
  initHeroRuntime();
  initBackToTop();
  initProjectFilters();
  initScrollSpy();
  initReveal();
  initSecurityLab();
  initCertificateImages();
  initCertificateViewer();
  initCopyEmail();
  initContactForm();
  initRecruiterProfile();

  window.addEventListener('nicoverse:languagechange', () => {
    setTheme(root.classList.contains('light') ? 'light' : 'dark');
    setRecruiterMode(body.classList.contains('recruiter-mode'), { announce: false });
    closeMenu();
  });
}

document.addEventListener('DOMContentLoaded', init);
