const diagnosticTerminal = document.getElementById('diagnostic-terminal');
const diagnosticButtons = document.querySelectorAll('[data-diagnostic]');
const historyBackButton = document.getElementById('history-back');

const translations = {
  pt: {
    title: '404 // DESTINO NÃO ENCONTRADO — NicoVerse',
    brandLabel: 'NicoVerse — voltar ao início',
    languageLabel: 'Idioma',
    heading: 'DESTINO NÃO ENCONTRADO',
    description: 'A rota solicitada não está disponível no NicoVerse Mainframe. Ela pode ter sido movida, renomeada ou não existir.',
    homeLink: 'voltar_ao_início',
    backLink: 'página_anterior',
    terminalLabel: 'Saída do diagnóstico',
    commandsLabel: 'Comandos de diagnóstico',
    warnUnknown: 'Status do URI de destino: ROTA_DESCONHECIDA',
    recommendedAction: 'Ação recomendada: redirecionar o tráfego para o nó inicial.',
    networkTitle: 'REDE INDISPONÍVEL // SYSTEM OFFLINE',
    networkDescription: 'O portfólio NicoVerse requer uma conexão ativa com a internet para sincronizar módulos de dados e validar regras de segurança.',
    waiting: 'Aguardando reconexão...',
    reconnected: '[RECONNECTING...] Canal seguro restabelecido.',
    returningHome: '[ROUTE] Retornando ao nó inicial confiável...',
    diagnosticOutput: {
      ping: [
        '[PING] Resolvendo nó inicial... 127.0.0.1',
        '[OK] Nó inicial respondeu em 1ms // rota segura disponível'
      ],
      trace: [
        '[TRACE] URI_atual → tabela_de_rotas → nulo',
        '[WARN] salto_03 inacessível // rota alternativa: index.html'
      ]
    }
  },
  en: {
    title: '404 // DESTINATION NOT FOUND — NicoVerse',
    brandLabel: 'NicoVerse — return to home',
    languageLabel: 'Language',
    heading: 'DESTINATION NOT FOUND',
    description: 'The requested route is unavailable in the NicoVerse Mainframe. It may have been moved, renamed, or may not exist.',
    homeLink: 'return_to_home',
    backLink: 'previous_page',
    terminalLabel: 'Diagnostic output',
    commandsLabel: 'Diagnostic commands',
    warnUnknown: 'Destination URI status: UNKNOWN_ROUTE',
    recommendedAction: 'Recommended action: reroute traffic to the home node.',
    networkTitle: 'NETWORK UNAVAILABLE // SYSTEM OFFLINE',
    networkDescription: 'The NicoVerse portfolio requires an active internet connection to sync data modules and validate security rules.',
    waiting: 'Waiting for reconnection...',
    reconnected: '[RECONNECTING...] Secure channel restored.',
    returningHome: '[ROUTE] Returning to trusted home node...',
    diagnosticOutput: {
      ping: [
        '[PING] Resolving home node... 127.0.0.1',
        '[OK] Home node responded in 1ms // secure route available'
      ],
      trace: [
        '[TRACE] current_uri → routing_table → null',
        '[WARN] hop_03 unreachable // fallback route: index.html'
      ]
    }
  }
};

function preferredLanguage() {
  const requested = new URLSearchParams(window.location.search).get('lang');
  const normalize = value => /^pt(?:[-_]br)?$/i.test(value || '') ? 'pt'
    : /^en(?:[-_](?:us|gb))?$/i.test(value || '') ? 'en' : null;
  const requestedLanguage = normalize(requested);
  if (requestedLanguage) return requestedLanguage;

  try {
    const savedLanguage = normalize(window.localStorage.getItem('nicoverse-language'));
    if (savedLanguage) return savedLanguage;
  } catch {
    // Use the document language when storage is unavailable.
  }

  return document.documentElement.lang.toLowerCase().startsWith('en') ? 'en' : 'pt';
}

let language = preferredLanguage();

function homeUrl() {
  return `/?lang=${language}`;
}

function updateNetworkMessage() {
  const reconnectLabel = document.getElementById('net-reconnect-label');
  if (!reconnectLabel) return;
  reconnectLabel.textContent = navigator.onLine
    ? translations[language].reconnected : translations[language].waiting;
}

function applyLanguage() {
  const messages = translations[language];
  document.documentElement.lang = language === 'en' ? 'en' : 'pt-BR';
  document.title = messages.title;

  document.querySelectorAll('[data-i18n]').forEach(element => {
    element.textContent = messages[element.dataset.i18n];
  });
  document.querySelector('.error-brand')?.setAttribute('aria-label', messages.brandLabel);
  document.querySelector('.error-language-switch')?.setAttribute('aria-label', messages.languageLabel);
  document.getElementById('diagnostic-terminal')?.setAttribute('aria-label', messages.terminalLabel);
  document.querySelector('.diagnostic-actions')?.setAttribute('aria-label', messages.commandsLabel);

  document.querySelectorAll('[data-language]').forEach(button => {
    const selected = button.dataset.language === language;
    button.classList.toggle('active', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
  document.querySelectorAll('.error-brand, .error-actions > a').forEach(link => {
    link.setAttribute('href', homeUrl());
  });
  updateNetworkMessage();
}

function setLanguage(nextLanguage) {
  if (nextLanguage !== 'pt' && nextLanguage !== 'en') return;
  if (nextLanguage === language) return;

  language = nextLanguage;
  applyLanguage();

  try {
    window.localStorage.setItem('nicoverse-language', language);
  } catch {
    // The selected language remains active for the current page view.
  }

  const url = new URL(window.location.href);
  url.searchParams.set('lang', language);
  window.history.replaceState(window.history.state, '', `${url.pathname}${url.search}${url.hash}`);
  window.dispatchEvent(new CustomEvent('nicoverse:languagechange', { detail: { language } }));
  updateNetworkMessage();
}

document.querySelectorAll('[data-language]').forEach(button => {
  button.addEventListener('click', () => setLanguage(button.dataset.language));
});

function appendDiagnosticLine(text, className = 'term-response') {
  if (!diagnosticTerminal) return;
  const line = document.createElement('p');
  line.className = className;
  line.textContent = text;
  diagnosticTerminal.appendChild(line);
  diagnosticTerminal.scrollTop = diagnosticTerminal.scrollHeight;
}

diagnosticButtons.forEach(button => {
  button.addEventListener('click', () => {
    const command = button.dataset.diagnostic;
    const commandText = button.textContent.trim().replace(/^\$\s*/, '');
    appendDiagnosticLine(`nicolas@nicoverse:~$ ${commandText}`, 'prompt');

    if (command === 'home') {
      appendDiagnosticLine(translations[language].returningHome);
      window.setTimeout(() => window.location.assign(homeUrl()), 350);
      return;
    }

    translations[language].diagnosticOutput[command]?.forEach((line, index) => {
      window.setTimeout(() => appendDiagnosticLine(line), (index + 1) * 180);
    });
  });
});

historyBackButton?.addEventListener('click', () => {
  if (window.history.length > 1) window.history.back();
  else window.location.assign(homeUrl());
});

applyLanguage();
document.addEventListener('DOMContentLoaded', updateNetworkMessage, { once: true });
window.addEventListener('online', updateNetworkMessage);
window.addEventListener('offline', updateNetworkMessage);
window.addEventListener('nicoverse:languagechange', updateNetworkMessage);
