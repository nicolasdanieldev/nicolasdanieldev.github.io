(() => {
  const messages = {
    pt: {
      documentTitle: 'Nicolas Daniel Santos | Full Stack e Cibersegurança',
      description: 'Portfólio técnico de Nicolas Daniel Santos: desenvolvimento Full Stack, segurança aplicada, APIs, dados e soluções orientadas a problemas reais.',
      skipToContent: 'Ir para o conteúdo principal',
      loaderBadge: 'SINAL ENCONTRADO // NICO-VERSE',
      loaderEnter: 'ESC / ENTRAR',
      loaderSkip: 'Pular animação de inicialização',
      loaderKicker: 'PORTFÓLIO INTERATIVO // CAMPINAS, BR',
      loaderSubtitle: 'UM UNIVERSO DE CÓDIGO, SEGURANÇA E IDEIAS',
      loaderStatusInitial: 'Conectando identidade e foco técnico...',
      loaderTerminalLabel: 'Log de inicialização do portfólio',
      loaderProgressLabel: 'Progresso da inicialização',
      lattesCv: 'Meu Currículo Lattes',
      lattesCvLabel: 'Abrir meu Currículo Lattes em nova aba',
      resume: 'Ver meu currículo',
      resumeLabel: 'Abrir meu currículo em PDF em nova aba',
      brandHome: 'NICOVERSE_OS — voltar ao início',
      languageControl: 'Idioma',
      mainNavigation: 'Navegação principal',
      menuOpen: 'Abrir menu',
      menuClose: 'Fechar menu',
      themeLight: 'Alternar para tema claro',
      themeDark: 'Alternar para tema escuro',
      recruiterOn: 'Modo recrutador ativado.',
      recruiterOff: 'Modo recrutador desativado.',
      filterOne: '{count} projeto encontrado',
      filterMany: '{count} projetos encontrados',
      certificateExpandShort: 'Ampliar',
      certificateExpand: 'Ampliar certificado: {title}',
      certificateClose: 'Fechar visualização do certificado',
      copied: 'copiado',
      copiedStatus: 'E-mail copiado para a área de transferência.',
      copyEmail: 'copiar e-mail',
      contactIntentLabel: 'Escolha um tema para começar:',
      contactIntentInternship: 'Estágio',
      contactIntentProject: 'Projeto',
      contactIntentCollaboration: 'Colaboração',
      contactIntentResearch: 'Pesquisa',
      contactSubjectInternship: 'Oportunidade de estágio',
      contactDraftInternship: 'Olá! Tenho interesse em conversar sobre uma oportunidade de estágio.\n\nContexto:\nObjetivo:\nPróximo passo:',
      contactSubjectProject: 'Conversa sobre projeto',
      contactDraftProject: 'Olá! Gostaria de conversar sobre um projeto.\n\nContexto:\nObjetivo:\nPróximo passo:',
      contactSubjectCollaboration: 'Proposta de colaboração',
      contactDraftCollaboration: 'Olá! Tenho uma proposta de colaboração.\n\nContexto:\nObjetivo:\nPróximo passo:',
      contactSubjectResearch: 'Conversa sobre pesquisa',
      contactDraftResearch: 'Olá! Gostaria de conversar sobre uma pesquisa ou iniciativa acadêmica.\n\nContexto:\nObjetivo:\nPróximo passo:',
      formReadiness: '{count}/4 CORRETOS',
      fieldCheckPending: 'PENDENTE',
      fieldCheckReview: 'REVISAR',
      fieldCheckReady: 'OK',
      formNameRequired: 'Informe seu nome.',
      formNameShort: 'Informe pelo menos 2 caracteres.',
      formNameLong: 'O nome deve ter no máximo 80 caracteres.',
      formNameChars: 'Use apenas letras, espaços, apóstrofos ou hífens.',
      formNameInvalid: 'Informe um nome válido com pelo menos duas letras.',
      formNameRepeated: 'Remova sequências com o mesmo caractere repetido.',
      formEmailRequired: 'Informe seu e-mail.',
      formEmailLong: 'O e-mail deve ter no máximo 254 caracteres.',
      formEmailInvalid: 'Informe um endereço de e-mail válido.',
      formEmailLocalLong: 'A parte do e-mail antes de @ deve ter no máximo 64 caracteres.',
      formSubjectRequired: 'Informe o assunto.',
      formSubjectShort: 'O assunto deve ter pelo menos 5 caracteres.',
      formSubjectLong: 'O assunto deve ter no máximo 120 caracteres.',
      formSubjectInvalid: 'Inclua pelo menos 3 letras ou números no assunto.',
      formMessageRequired: 'Escreva uma mensagem.',
      formMessageShort: 'A mensagem deve ter pelo menos 20 caracteres.',
      formMessageLong: 'A mensagem deve ter no máximo 2000 caracteres.',
      formMessageWords: 'A mensagem deve conter pelo menos 3 palavras.',
      formReady: 'Formulário pronto para envio.',
      submitIdle: 'Enviar mensagem',
      formBlocked: 'Revise os campos destacados antes de enviar.',
      submitBusy: 'Enviando...',
      formSending: 'Enviando sua mensagem...',
      formSuccess: 'Mensagem enviada com sucesso.',
      formError: 'Não foi possível enviar agora. Tente novamente mais tarde.',
      noSections: 'Nenhuma seção encontrada.',
      readmeUpdated: ' · atualizado em {date}',
      readmeLines: '{lines} linhas · {sections} seções{updated}',
      readmeError: 'Não foi possível carregar o perfil do recrutador.'
    },
    en: {
      documentTitle: 'Nicolas Daniel Santos | Full Stack & Cybersecurity',
      description: 'Technical portfolio of Nicolas Daniel Santos: Full Stack development, applied security, APIs, data, and solutions to real-world problems.',
      skipToContent: 'Skip to main content',
      loaderBadge: 'SIGNAL FOUND // NICO-VERSE',
      loaderEnter: 'ESC / ENTER',
      loaderSkip: 'Skip startup animation',
      loaderKicker: 'INTERACTIVE PORTFOLIO // CAMPINAS, BR',
      loaderSubtitle: 'A UNIVERSE OF CODE, SECURITY & IDEAS',
      loaderStatusInitial: 'Connecting identity and technical focus...',
      loaderTerminalLabel: 'Portfolio startup log',
      loaderProgressLabel: 'Startup progress',
      lattesCv: 'My Lattes CV',
      lattesCvLabel: 'Open my Lattes CV in a new tab',
      resume: 'View my résumé',
      resumeLabel: 'Open my résumé PDF in a new tab',
      brandHome: 'NICOVERSE_OS — return to home',
      languageControl: 'Language',
      mainNavigation: 'Main navigation',
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
      themeLight: 'Switch to light theme',
      themeDark: 'Switch to dark theme',
      recruiterOn: 'Recruiter mode enabled.',
      recruiterOff: 'Recruiter mode disabled.',
      filterOne: '{count} project found',
      filterMany: '{count} projects found',
      certificateExpandShort: 'Zoom',
      certificateExpand: 'Enlarge certificate: {title}',
      certificateClose: 'Close certificate preview',
      copied: 'copied',
      copiedStatus: 'Email address copied to clipboard.',
      copyEmail: 'copy email',
      contactIntentLabel: 'Choose a topic to get started:',
      contactIntentInternship: 'Internship',
      contactIntentProject: 'Project',
      contactIntentCollaboration: 'Collaboration',
      contactIntentResearch: 'Research',
      contactSubjectInternship: 'Internship opportunity',
      contactDraftInternship: 'Hello! I would like to discuss an internship opportunity.\n\nContext:\nGoal:\nNext step:',
      contactSubjectProject: 'Project discussion',
      contactDraftProject: 'Hello! I would like to discuss a project.\n\nContext:\nGoal:\nNext step:',
      contactSubjectCollaboration: 'Collaboration proposal',
      contactDraftCollaboration: 'Hello! I have a collaboration proposal.\n\nContext:\nGoal:\nNext step:',
      contactSubjectResearch: 'Research discussion',
      contactDraftResearch: 'Hello! I would like to discuss a research or academic initiative.\n\nContext:\nGoal:\nNext step:',
      formReadiness: '{count}/4 VALID',
      fieldCheckPending: 'PENDING',
      fieldCheckReview: 'REVIEW',
      fieldCheckReady: 'OK',
      formNameRequired: 'Enter your name.',
      formNameShort: 'Enter at least 2 characters.',
      formNameLong: 'Name must be 80 characters or fewer.',
      formNameChars: 'Use letters, spaces, apostrophes, or hyphens only.',
      formNameInvalid: 'Enter a valid name with at least two letters.',
      formNameRepeated: 'Remove runs of the same repeated character.',
      formEmailRequired: 'Enter your email address.',
      formEmailLong: 'Email must be 254 characters or fewer.',
      formEmailInvalid: 'Enter a valid email address.',
      formEmailLocalLong: 'The part of the email before @ must be 64 characters or fewer.',
      formSubjectRequired: 'Enter a subject.',
      formSubjectShort: 'Subject must be at least 5 characters.',
      formSubjectLong: 'Subject must be 120 characters or fewer.',
      formSubjectInvalid: 'Include at least 3 letters or numbers in the subject.',
      formMessageRequired: 'Write a message.',
      formMessageShort: 'Message must be at least 20 characters.',
      formMessageLong: 'Message must be 2000 characters or fewer.',
      formMessageWords: 'Message must contain at least 3 words.',
      formReady: 'Form is ready to send.',
      submitIdle: 'Send message',
      formBlocked: 'Review the highlighted fields before sending.',
      submitBusy: 'Sending...',
      formSending: 'Sending your message...',
      formSuccess: 'Message sent successfully.',
      formError: 'Unable to send right now. Please try again later.',
      noSections: 'No sections found.',
      readmeUpdated: ' · updated {date}',
      readmeLines: '{lines} lines · {sections} sections{updated}',
      readmeError: 'Unable to load the recruiter profile.'
    }
  };

  // Source-based entries preserve inline markup and terminal commands in the HTML.
  const content = [
    ['Logo do Hospital Santa Tereza', 'Hospital Santa Tereza logo'],
    ['Experiência profissional · Jovem Aprendiz', 'Professional experience · Young Apprentice'],
    ['Jovem Aprendiz · apoio administrativo e suporte tecnológico', 'Young Apprentice · administrative and technology support'],
    ['Apoio às atividades administrativas, técnicas e operacionais do setor.', "Support the department's administrative, technical, and operational activities."],
    ['Atendimento e acompanhamento de solicitações internas.', 'Handle and follow up on internal requests.'],
    ['Suporte à manutenção e ao funcionamento de equipamentos tecnológicos.', 'Assist with the maintenance and operation of technology equipment.'],
    ['Uso de ferramentas digitais para organizar e acompanhar informações.', 'Use digital tools to organize and track information.'],
    ['Maio de 2025 — Atual', 'May 2025 — Present'],
    ['Projeto de pesquisa aprovado: O custo da terceirização cognitiva', 'Approved research project: The cost of cognitive outsourcing'],
    ['Graduando em Análise e Desenvolvimento de Sistemas no IFSP Campinas, com foco em engenharia de IA, análise de dados e cibersegurança. Desenvolvo aplicações, APIs e plataformas orientadas a dados, estudando LLMs e o uso de APIs da Anthropic e da OpenAI.', 'Systems Analysis and Development undergraduate at IFSP Campinas, focused on AI engineering, data analysis, and cybersecurity. I build applications, APIs, and data-driven platforms while studying LLMs and the use of Anthropic and OpenAI APIs.'],
    ['Projeto de Iniciação Científica aprovado em novembro de 2026, com início previsto para fevereiro de 2027. A pesquisa investiga terceirização cognitiva, retenção de conhecimento e riscos de cibersegurança no desenvolvimento de software assistido por LLMs.', 'Undergraduate research project approved in November 2026, with an expected start in February 2027. The research investigates cognitive outsourcing, knowledge retention, and cybersecurity risks in LLM-assisted software development.'],
    ['Disponível para estágio em desenvolvimento de software, soluções digitais ou cibersegurança. Formação técnica em Desenvolvimento de Sistemas e graduação em ADS no IFSP Campinas, com conclusão prevista em 2027 / 2028. Inglês intermediário B1.', 'Available for internships in software development, digital solutions, or cybersecurity. Technical qualification in Systems Development and a Systems Analysis and Development degree in progress at IFSP Campinas, with expected completion in 2027 / 2028. Intermediate English B1.'],
    ['IA ENGINEER', 'AI ENGINEER', 'ENGENHARIA DE IA'],
    ['CIBERSEGURANÇA', 'CYBERSECURITY'],
    ['DATA ANALYSIS', 'DATA ANALYSIS', 'ANÁLISE DE DADOS'],
    ['INICIAÇÃO CIENTÍFICA', 'UNDERGRADUATE RESEARCH'],
    ['NETWORK & APPLICATION SECURITY', 'NETWORK & APPLICATION SECURITY', 'SEGURANÇA DE REDES E APLICAÇÕES'],
    ['Comandos do perfil', 'Profile commands'],
    ['Estado reativo do perfil Nicolas', 'Nicolas profile runtime state'],
    ['Objeto JavaScript nicolas', 'Nicolas JavaScript object'],
    ['Alternar modo entre Fullstack e Security', 'Switch between Full Stack and Security modes'],
    ['Alternar stack técnico', 'Change technology stack'],
    ['Alternar área de foco', 'Change focus area'],
    ['Disponível para Estágio', 'Available for an internship'],
    ['APIs & IA', 'APIs & AI'],
    ['APIs & Arquitetura Web', 'APIs & Web Architecture'],
    ['Análise de Tráfego & IIoT', 'Traffic Analysis & IIoT'],
    ['Interfaces Reativas & Dados', 'Reactive Interfaces & Data'],
    ['Redes', 'Networks'],
    ['Fluxo entre domínios técnicos e projetos', 'Flow between technical domains and projects'],
    ['Backend, APIs & Bancos', 'Backend, APIs & Databases'],
    ['Redes, IoT & Hardening', 'Networks, IoT & Hardening'],
    ['Wireshark · Protocolos · Indústria 4.0', 'Wireshark · Protocols · Industry 4.0'],
    ['Web Apps & Visualização', 'Web Apps & Visualization'],
    ['Rotas animadas conectam domínios técnicos aos projetos', 'Animated routes connect technical domains to projects'],
    ['Gestão financeira e Getsão de Salão de Beleza', 'Financial and beauty salon management', 'Gestão financeira e gestão de salão de beleza'],
    ['Sistema desktop de gestão de ativos, incidentes e análise de riscos de segurança da informação.', 'Desktop system for asset management, incidents, and information security risk analysis.'],
    ['Interface tática interativa e modelagem 3D', 'Interactive tactical interface and 3D modeling'],
    ['Professional audit log', 'Professional audit log', 'Registro profissional'],
    ['Resumo verificável da formação, prática e direção profissional.', 'Verifiable overview of education, practical experience, and career direction.'],
    ['Educação', 'Education'],
    ['Meu objetivo é demonstrar minhas competências em cibersegurança por meio de projetos práticos, análises de vulnerabilidades e aplicação de boas práticas de proteção de sistemas, redes e dados, evidenciando minha capacidade de identificar riscos, propor soluções e contribuir para ambientes digitais mais seguros. E ser um profissional em Engenheiro De Inteligência Artificial e com uso cuidadoso de tecnologias emergentes.', 'My goal is to demonstrate cybersecurity skills through practical projects, vulnerability analysis, and good practices for protecting systems, networks, and data. I aim to identify risks, propose solutions, and contribute to safer digital environments while developing a career in AI engineering and using emerging technologies responsibly.', 'Meu objetivo é demonstrar minhas competências em cibersegurança por meio de projetos práticos, análises de vulnerabilidades e boas práticas de proteção de sistemas, redes e dados. Busco identificar riscos, propor soluções e contribuir para ambientes digitais mais seguros, além de desenvolver uma carreira em engenharia de inteligência artificial com uso cuidadoso de tecnologias emergentes.'],
    ['ADS no Instituto Federal (IFSP) Campinas — conclusão prevista em 2027 / 2028.', 'Systems Analysis and Development at IFSP Campinas — expected completion in 2027 / 2028.'],
    ['Projetos pessoais e acadêmicos, e segurança em primeiro lugar', 'Personal and academic projects with security as a priority', 'Projetos pessoais e acadêmicos com segurança em primeiro lugar'],
    ['Experiência do usuário combinada a validação, autorização e pensamento defensivo.', 'User experience combined with validation, authorization, and defensive thinking.'],
    ['Linha do tempo profissional', 'Professional timeline'],
    ['Logo do Instituto Federal de São Paulo', 'São Paulo Federal Institute logo'],
    ['Ingresso em Análise e Desenvolvimento de Sistemas no IFSP Campinas.', 'Started the Systems Analysis and Development degree at IFSP Campinas.'],
    ['Logo da ETECAP', 'ETECAP logo'],
    ['Formação técnica em Desenvolvimento de Sistemas com fundamentos de Web, Banco de Dados e Lógica de Programação.', 'Technical qualification in Systems Development covering web development, databases, and programming fundamentals.'],
    ['Logo dos estudos em segurança digital', 'Digital security studies logo'],
    ['Estudos contínuos em segurança digital, OWASP e desenvolvimento seguro.', 'Ongoing study of digital security, OWASP, and secure development.'],
    ['Experiência', 'Experience'],
    ['Logos do ChatGPT e do Claude', 'ChatGPT and Claude logos'],
    ['Iniciação científica · projeto aprovado em novembro de 2026', 'Undergraduate research · project approved in November 2026'],
    ['O custo da terceirização cognitiva', 'The cost of cognitive outsourcing'],
    ['Análise dos riscos de cibersegurança e da retenção de conhecimento no desenvolvimento de software assistido por LLMs por estudantes de graduação.', 'Analysis of cybersecurity risks and knowledge retention in LLM-assisted software development by undergraduate students.'],
    ['A pesquisa investigará como estudantes de graduação utilizam ferramentas de IA generativa, como ChatGPT, Claude e Gemini, para estudar, empreender e desenvolver software, além das motivações e possíveis relações de dependência nesse uso. O estudo abordará terceirização cognitiva, retenção de conhecimento, compreensão de LLMs e elaboração e avaliação de prompts.', 'The research will investigate how undergraduate students use generative AI tools such as ChatGPT, Claude, and Gemini to study, build businesses, and develop software, including their motivations and potential dependency on these tools. The study will address cognitive outsourcing, knowledge retention, understanding of LLMs, and prompt design and evaluation.'],
    ['Também analisará riscos de cibersegurança em projetos desenvolvidos com apoio de IA, como aplicações SaaS e sistemas que coletam dados reais, além da prática conhecida como “vibe coding”.', 'It will also examine cybersecurity risks in AI-assisted projects, such as SaaS applications and systems that collect real data, as well as the practice known as “vibe coding”.'],
    ['Aprovado · nov. 2026', 'Approved · Nov 2026'],
    ['Início previsto · fev. 2027', 'Expected start · Feb 2027'],
    ['5º semestre', '5th semester'],
    ['Builds orientados a problemas reais', 'Projects addressing real-world problems'],
    ['Cada registro conecta problema, solução, responsabilidade técnica e tecnologias empregadas.', 'Each entry connects the problem, solution, technical responsibilities, and technologies used.'],
    ['Filtrar projetos', 'Filter projects'],
    ['Tela do sistema de gestão SalonTech', 'SalonTech management system screen'],
    ['salões dependem de planilhas, registros manuais e dados espalhados.', 'salons rely on spreadsheets, manual records, and scattered data.'],
    ['sistema web para centralizar clientes, funcionários, serviços e operação.', 'a web system that centralizes clients, staff, services, and operations.'],
    ['Interface, fluxo e integração de recursos.', 'Interface, workflows, and feature integration.'],
    ['Validação, autenticação e controle de acesso.', 'Validation, authentication, and access control.'],
    ['Ver Repositório', 'View repository'],
    ['controles dispersos dificultam relacionar incidentes aos equipamentos afetados, identificar prioridades e acompanhar a evolução dos atendimentos.', 'scattered controls make it difficult to link incidents to affected equipment, identify priorities, and track service progress.'],
    ['um sistema desktop integrado a um banco de dados relacional, com cadastros, consultas, histórico de status e relatórios gerenciais.', 'a desktop system integrated with a relational database, featuring records, queries, status history, and management reports.'],
    ['aplica validações no domínio, calcula riscos automaticamente e registra alterações de status com transações no MySQL.', 'applies domain validation, calculates risks automatically, and records status changes using MySQL transactions.'],
    ['classes de domínio, encapsulamento, propriedades, múltiplos construtores e métodos com responsabilidades definidas.', 'domain classes, encapsulation, properties, multiple constructors, and methods with defined responsibilities.'],
    ['Dashboard financeiro do TechFinance', 'TechFinance financial dashboard'],
    ['falta de visibilidade sobre gastos, saldo e metas financeiras.', 'limited visibility into expenses, balances, and financial goals.'],
    ['aplicação que transforma movimentações em dados organizados e acionáveis.', 'an application that turns transactions into organized, actionable data.'],
    ['Abrir projeto ↗', 'Open project ↗'],
    ['Calculadora de impacto ambiental EcoTrip', 'EcoTrip environmental impact calculator'],
    ['impacto ambiental de rotas e transportes é difícil de visualizar.', 'the environmental impact of routes and transport is difficult to visualize.'],
    ['calculadora comparativa que transforma emissões em informação compreensível.', 'a comparison calculator that turns emissions into understandable information.'],
    ['Interface em desenvolvimento do DisparaMotors', 'DisparaMotors interface under development'],
    ['vendedores precisam gerenciar anúncios e encontrar compradores com mais clareza.', 'sellers need a clearer way to manage listings and find buyers.'],
    ['plataforma para conectar as duas pontas e centralizar interações.', 'a platform connecting sellers and buyers and centralizing interactions.'],
    ['process_running — repositório ainda não publicado.', 'process_running — repository not yet published.'],
    ['Interface da IA de reconhecimento de gestos com a mão', 'Hand gesture recognition AI interface'],
    ['IA de Reconhecimento de Gestos com a Mão', 'Hand Gesture Recognition AI'],
    ['O objetivo central não foi programar uma IA do zero, mas entender na prática como um modelo aprende a partir de exemplos. Nesta versão, o projeto foi levado para um formato mais profissional, rodando localmente em Python com interface visual, suavização das predições e registro dos resultados.', 'The main goal was to understand in practice how a model learns from examples. This version runs locally in Python with a visual interface, prediction smoothing, and result logging.'],
    ['Ver repositório do projeto IA de Reconhecimento de Gestos com a Mão no GitHub', 'View the Hand Gesture Recognition AI repository on GitHub'],
    ['Automated vulnerability sandbox', 'Automated vulnerability sandbox', 'Simulador de vulnerabilidades'],
    ['Selecione uma ameaça para executar uma simulação segura de detecção, causa e mitigação.', 'Select a threat to run a safe simulation of detection, cause, and mitigation.'],
    ['Escolher vulnerabilidade', 'Choose a vulnerability'],
    ['Resultado da análise de segurança', 'Security analysis results'],
    ['Fluxo ilustrativo da ameaça selecionada', 'Illustrative flow of the selected threat'],
    ['Usuário', 'User'], ['Aplicação', 'Application'], ['PONTO DE ATENÇÃO', 'CHECKPOINT'], ['Recurso', 'Resource'],
    ['Análise e recomendações', 'Analysis and recommendations'],
    ['Abrir repositório relacionado: SalonTech', 'Open related repository: SalonTech'],
    ['SIMULAÇÃO LOCAL E EDUCATIVA · Nenhuma solicitação é enviada a sistemas reais.', 'LOCAL EDUCATIONAL SIMULATION · No requests are sent to real systems.'],
    ['Core competencies & secure tech stack', 'Core competencies & secure tech stack', 'Competências e tecnologias de desenvolvimento seguro'],
    ['Ferramentas e tecnologias organizadas por contexto operacional e nível de maturidade.', 'Tools and technologies organized by operational context and maturity level.'],
    ['Inglês', 'English'], ['Espanhol', 'Spanish'], ['Português', 'Portuguese'],
    ['// Intermediário', '// Intermediate'], ['Básico', 'Basic'], ['// Em desenvolvimento', '// In progress'], ['Nativo', 'Native'], ['// Fluente', '// Fluent'],
    ['Verified learning vault', 'Verified learning vault', 'Formações e certificações'],
    ['Formações e certificações que sustentam a prática apresentada nos projetos.', 'Education and certifications supporting the practical work shown in these projects.'],
    ['Comprovante AWS Certified Cloud Practitioner com identificadores sensíveis ocultados', 'AWS Certified Cloud Practitioner credential with sensitive identifiers redacted'],
    ['Fundamentos de nuvem, segurança, arquitetura, custos e responsabilidade compartilhada.', 'Cloud fundamentals, security, architecture, costs, and shared responsibility.'],
    ['Certificado FIAP Cloud Fundamentals', 'FIAP Cloud Fundamentals certificate'],
    ['Soluções Tecnológicas', 'Technology Solutions'], ['IA, blockchain, VR/AR e IoT.', 'AI, blockchain, VR/AR, and IoT.'],
    ['Certificado FIAP Python Development', 'FIAP Python Development certificate'],
    ['Python, estruturas de dados, lógica e automação.', 'Python, data structures, logic, and automation.'],
    ['Certificado SENAI Segurança Cibernética', 'SENAI Cybersecurity certificate'], ['Segurança Cibernética', 'Cybersecurity'],
    ['Ameaças comuns, boas práticas digitais e proteção de dados.', 'Common threats, good digital practices, and data protection.'],
    ['Certificado SENAI Cibernética com documento pessoal ocultado', 'SENAI Cybersecurity certificate with personal identification redacted'],
    ['Fundamentos de engenharia social, prevenção contra vírus e segurança digital.', 'Social engineering fundamentals, virus prevention, and digital security.'],
    ['Certificado de Segurança da Informação com documento pessoal ocultado', 'Information Security certificate with personal identification redacted'],
    ['Segurança da Informação', 'Information Security'],
    ['Aprofundamento em fundamentos e práticas de segurança da informação.', 'Further study of information security fundamentals and practices.'],
    ['Certificado FIAP Big Data e Analytics', 'FIAP Big Data and Analytics certificate'],
    ['Governança, NoSQL, machine learning e análise avançada.', 'Governance, NoSQL, machine learning, and advanced analytics.'],
    ['Certificado Rocketseat NLW Operator', 'Rocketseat NLW Operator certificate'],
    ['Desenvolvimento de um projeto completo durante a NLW Operator.', 'Development of a complete project during NLW Operator.'],
    ['System metrics', 'System metrics', 'Indicadores da trajetória'],
    ['Indicadores objetivos conectados à trajetória e aos projetos públicos.', 'Key indicators connected to education and public projects.'],
    ['Ver evidência do Hackathon Show Rural Coopavel no GitHub', 'View Show Rural Coopavel Hackathon evidence on GitHub'],
    ['Projetos pessoais e acadêmicos', 'Personal and academic projects'],
    ['Ver projetos públicos de Nicolas Daniel no GitHub', 'View Nicolas Daniel’s public projects on GitHub'],
    ['3 Áreas', '3 Areas'],
    ['IA Engineer, Data analystic e Cybersecurity', 'AI Engineering, Data Analysis, and Cybersecurity', 'Engenharia de IA, análise de dados e cibersegurança'],
    ['Bolsa Científica', 'Research Scholarship'],
    ['Estudos sobre vulnerabilidades com a IA.', 'Studies on vulnerabilities involving AI.'],
    ['Instituto Fedral (IFSP)', 'Federal Institute (IFSP)', 'Instituto Federal (IFSP)'],
    ['Open a secure channel', 'Open a secure channel', 'Abra um canal de contato'],
    ['Disponível para oportunidades de estágio, projetos acadêmicos e colaboração em desenvolvimento.', 'Available for internships, academic projects, and development collaboration.'],
    ['seu nome', 'your name'], ['email@dominio.com', 'email@example.com'],
    ['oportunidade, projeto ou colaboração', 'opportunity, project, or collaboration'],
    ['Conte o contexto, seu objetivo e qual seria o próximo passo ideal...', 'Describe the context, your goal, and the ideal next step...'],
    ['Validação dos campos', 'Field validation'],
    ['brief_hint:// contexto + objetivo + próximo passo ajudam a construir uma resposta mais útil.', 'brief_hint:// context + goal + next step help build a more useful response.'],
    ['privacy_notice:// dados processados pelo Formspree apenas para responder ao contato.', 'privacy_notice:// data processed by Formspree only to respond to your message.'],
    ['Fechar certificado', 'Close certificate'], ['Modo de visualização', 'View mode'],
    ['Preview', 'Preview', 'Visualização'], ['Raw', 'Raw', 'Código-fonte'],
    ['Fechar recruiter_profile.md', 'Close recruiter_profile.md'],
    ['Índice do perfil profissional', 'Professional profile contents'],
    ['Abrir perfil de Nicolas Daniel no GitHub', 'Open Nicolas Daniel’s GitHub profile'],
    ['Voltar ao topo', 'Back to top'],
    ['REDE INDISPONÍVEL // SYSTEM OFFLINE', 'NETWORK UNAVAILABLE // SYSTEM OFFLINE'],
    ['O portfólio NicoVerse requer uma conexão ativa com a internet para sincronizar módulos de dados e validar regras de segurança.', 'The NicoVerse portfolio requires an active internet connection to synchronize data modules and validate security rules.'],
    ['Aguardando reconexão...', 'Waiting for reconnection...'],
    ['[RECONNECTING...] Canal seguro restabelecido.', '[RECONNECTING...] Secure channel restored.'],
    ['Consulta SQL', 'SQL query'], ['Renderização HTML', 'HTML rendering'], ['Autenticação', 'Authentication'], ['Autorização por objeto', 'Object-level authorization'],
    ['Entrada não confiável alcança a camada de consulta.', 'Untrusted input reaches the query layer.'],
    ['A consulta é montada sem separar dados de instruções SQL.', 'The query is built without separating data from SQL instructions.'],
    ['A lógica da consulta pode ser alterada e expor ou modificar dados.', 'Query logic can be changed to expose or modify data.'],
    ['Usar consultas parametrizadas.', 'Use parameterized queries.'], ['Validar entradas conforme o contexto.', 'Validate input according to context.'], ['Aplicar privilégio mínimo ao banco.', 'Apply least privilege to the database.'],
    ['Conteúdo não confiável chega à página sem tratamento contextual.', 'Untrusted content reaches the page without contextual handling.'],
    ['A saída é renderizada sem codificação adequada ao contexto.', 'Output is rendered without context-appropriate encoding.'],
    ['Código não confiável pode ser executado no navegador de outros usuários.', 'Untrusted code may execute in other users’ browsers.'],
    ['Codificar a saída conforme o contexto.', 'Encode output according to context.'],
    ['Sanitizar HTML com biblioteca confiável quando necessário.', 'Sanitize HTML with a trusted library when needed.'],
    ['Adotar uma Content Security Policy (CSP).', 'Adopt a Content Security Policy (CSP).'],
    ['A política de autenticação não limita tentativas de acesso.', 'The authentication policy does not limit login attempts.'],
    ['Regras de senha e controles contra tentativas repetidas são insuficientes.', 'Password rules and controls against repeated attempts are insufficient.'],
    ['Contas podem ficar expostas a tentativas repetidas ou reutilização de credenciais.', 'Accounts may be exposed to repeated attempts or credential reuse.'],
    ['Armazenar senhas com algoritmo moderno de hash.', 'Store passwords with a modern hashing algorithm.'],
    ['Limitar tentativas e aplicar atrasos progressivos.', 'Limit attempts and apply progressive delays.'], ['Oferecer autenticação multifator.', 'Offer multifactor authentication.'],
    ['A autorização não confirma a permissão para o objeto solicitado.', 'Authorization does not verify permission for the requested object.'],
    ['A propriedade do recurso não é verificada a cada operação.', 'Resource ownership is not checked for each operation.'],
    ['Um usuário pode alcançar registros que pertencem a outra conta.', 'A user may access records belonging to another account.'],
    ['Validar autorização no nível do objeto em cada requisição.', 'Validate object-level authorization on every request.'],
    ['Adotar política de negação por padrão.', 'Adopt a deny-by-default policy.'],
    ['Cobrir controles de acesso com testes e logs de auditoria.', 'Cover access controls with tests and audit logs.']
  ];
  const translations = new Map(content.map(([source, en, pt = source]) => [source, { pt, en }]));
  const staticContent = [];

  function translate(source) {
    return translations.get(source)?.[language] ?? source;
  }

  function captureContent() {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (node.parentElement.closest('script, style, [data-i18n]')) continue;
      const source = node.textContent.trim();
      if (translations.has(source)) {
        const original = node.textContent;
        staticContent.push(() => { node.textContent = original.replace(source, translate(source)); });
      }
    }
    document.querySelectorAll('[aria-label], [title], [placeholder], img[alt]').forEach(element => {
      ['aria-label', 'title', 'placeholder', 'alt'].forEach(attribute => {
        const source = element.getAttribute(attribute);
        if (translations.has(source)) {
          staticContent.push(() => element.setAttribute(attribute, translate(source)));
        }
      });
    });
  }

  let language = 'pt';
  let initialized = false;

  function t(key, variables = {}) {
    let message = messages[language][key] || messages.pt[key] || key;
    Object.entries(variables).forEach(([name, value]) => {
      message = message.replaceAll(`{${name}}`, String(value));
    });
    return message;
  }

  function preferredLanguage() {
    const requested = new URLSearchParams(window.location.search).get('lang');
    const normalize = value => /^pt(?:[-_]br)?$/i.test(value || '') ? 'pt'
      : /^en(?:[-_](?:us|gb))?$/i.test(value || '') ? 'en' : null;
    if (normalize(requested)) return normalize(requested);

    try {
      const saved = window.localStorage.getItem('nicoverse-language');
      if (normalize(saved)) return normalize(saved);
    } catch {
      // Fall back to the document's declared language when storage is unavailable.
    }

    return document.documentElement.lang.toLowerCase().startsWith('en') ? 'en' : 'pt';
  }

  function applyLanguage() {
    document.documentElement.lang = language === 'en' ? 'en' : 'pt-BR';
    document.title = t('documentTitle');

    const description = document.querySelector('meta[name="description"]');
    description?.setAttribute('content', t('description'));
    document.querySelectorAll('meta[property="og:title"], meta[name="twitter:title"]').forEach(meta => meta.setAttribute('content', t('documentTitle')));
    document.querySelectorAll('meta[property="og:description"], meta[name="twitter:description"]').forEach(meta => meta.setAttribute('content', t('description')));
    document.querySelector('meta[property="og:locale"]')?.setAttribute('content', language === 'en' ? 'en_GB' : 'pt_BR');
    staticContent.forEach(update => update());
    document.querySelector('.readme-download')?.setAttribute('href', language === 'en'
      ? 'assets/docs/recruiter_profile.en.md' : 'assets/docs/recruiter_profile.md');

    document.querySelectorAll('[data-i18n]').forEach(element => {
      element.textContent = t(element.dataset.i18n);
    });
    document.querySelectorAll('[data-i18n-aria-label]').forEach(element => {
      element.setAttribute('aria-label', t(element.dataset.i18nAriaLabel));
    });
    document.querySelectorAll('[data-i18n-title]').forEach(element => {
      element.setAttribute('title', t(element.dataset.i18nTitle));
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
      element.setAttribute('placeholder', t(element.dataset.i18nPlaceholder));
    });

    document.querySelectorAll('[data-language]').forEach(button => {
      const selected = button.dataset.language === language;
      button.classList.toggle('active', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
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
  }

  function init() {
    if (initialized) return;
    initialized = true;
    language = preferredLanguage();
    captureContent();
    applyLanguage();

    document.querySelectorAll('[data-language]').forEach(button => {
      button.addEventListener('click', () => setLanguage(button.dataset.language));
    });
  }

  window.NicoverseI18n = {
    get language() {
      return language;
    },
    t,
    translate,
    init
  };
})();
