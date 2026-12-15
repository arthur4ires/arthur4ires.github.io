/* ===========================================================================
   CONTEUDO DO SITE  --  este e o arquivo que voce edita.
   ---------------------------------------------------------------------------
   - ANO_NASCIMENTO: a idade no texto e calculada sozinha a partir daqui.
   - PERFIL: links, e-mail, numeros, certificados, videos.
   - PT: traducao. O texto em ingles mora direto no index.html (pra aparecer
     no Google e carregar instantaneo); aqui fica so a versao em portugues.
   Depois de editar: git commit && git push. Nao tem build.
   =========================================================================== */

window.ANO_NASCIMENTO = 2000;

window.PERFIL = {
  // --- links ---------------------------------------------------------------
  email:     "me@arthurair.es",
  github:    "https://github.com/arthur4ires",
  hackerone: "https://hackerone.com/arthuraires",
  linkedin:  "https://www.linkedin.com/in/arthur-aires-93388211b/",
  twitter:   "https://x.com/arthurair_es",

  // link do tile "Top 30" nas estatisticas
  leaderboard: "https://hackerone.com/leaderboard/all_time_reputation?year=2026&quarter=4&owasp=a1&country=BR&assetType=WEB_APP&tab=all&userTypeTab=individual",

  // Quais fotos entram no carrossel do topo, nesta ordem (o numero e o do
  // arquivo photo-0NN.webp). Deixe a lista vazia pra usar todas.
  heroPhotos: [1, 4, 11, 7, 13, 2, 10, 15, 6, 3, 12, 8, 5, 14, 9],

  // --- certificados --------------------------------------------------------
  certificacoes: [
    {
      nome: "OffSec Web Expert (OSWE)",
      emissor: "Offensive Security",
      url: "https://www.credential.net/a5c32b8f-e88a-4e5b-9332-448f97c56dd6"
    },
    {
      nome: "Ethical Hacking Modern Web Exploitation",
      emissor: "GoHacking",
      url: "https://gohacking.com.br/verificacao/Um6bSzwPjPEoBA1wkw1G"
    }
  ],

  // --- videos (o id do YouTube e o que vem depois de ?v=) -------------------
  videos: [
    { id: "C8mBx7iz9cU", en: "Live Hacking Event, Barcelona",
      enSub: "Hacking PayPal on site.",
      pt: "Live Hacking Event em Barcelona",
      ptSub: "Hackeando a PayPal direto de Barcelona." },
    { id: "iIguwAIYDKQ", en: "Live Hacking Event, Las Vegas 2023",
      enSub: "Hacking Amazon and AWS on site.",
      pt: "Live Hacking Event em Vegas 2023",
      ptSub: "Hackeando a Amazon e a AWS direto de Las Vegas." },
    { id: "2-_CEVtirpI", en: "Hacking a Bank Without Leaving Your Bedroom",
      enSub: "OWASP talk.",
      pt: "Hackeando um Banco Sem Sair do Quarto",
      ptSub: "Palestra na OWASP." },
    { id: "u0VMLmp9Chc", en: "BSides talk",
      enSub: "How to rob a bank without leaving home.",
      pt: "Palestra na BSides",
      ptSub: "Como hackear um banco sem sair de casa." },
    { id: "tEfjSs4fq8M", en: "Bug bounty interview",
      enSub: "On hunting bugs for a living.",
      pt: "Entrevista sobre bug bounty",
      ptSub: "Sobre viver de caçar bugs." },
    { id: "6mVMVLYKBYI", en: "Security research conversation",
      enSub: "Vulnerability research and offensive security.",
      pt: "Conversa sobre pesquisa de segurança",
      ptSub: "Pesquisa de vulnerabilidades e segurança ofensiva." }
  ]
};

/* ===========================================================================
   TRADUCAO PARA PORTUGUES
   A chave da esquerda casa com o data-i18n="..." la no index.html.
   {idade} vira a idade calculada.
   =========================================================================== */

window.PT = {
  "nav.about":    "Sobre",
  "nav.work":     "Atuação",
  "nav.career":   "Carreira",
  "nav.talks":    "Palestras",
  "nav.contact":  "Contato",

  "hero.role":    "Bug bounty hunter e pesquisador de segurança",
  "hero.tagline": "Mais de mil vulnerabilidades pagas e aceitas. Oito convites para os Live Hacking Events do HackerOne. Top&nbsp;1 do Brasil.",
  "hero.cta1":    "Ver o histórico",
  "hero.cta2":    "Falar comigo",

  "stats.vulns.n":     "1000+",
  "stats.vulns.t":     "Vulnerabilidades reportadas",
  "stats.vulns.d":     "Pagos e aceitos: RCE, SSTI, SSRF, SQL injection, LFI e vazamento de dados pessoais em programas do mundo todo.",
  "stats.lhe.n":       "8×",
  "stats.lhe.t":       "Convites para Live Hacking Event",
  "stats.lhe.d":       "H1-512, H1-702-2022, H1-3493, H1-702-2023, H1-702-2024, H1-468, H1-030 e H1-045.",
  "stats.br.n":        "#1",
  "stats.br.t":        "Ranking no Brasil",
  "stats.br.d":        "Primeiro colocado entre os hackers brasileiros do HackerOne, posição mantida em 2025.",
  "stats.global.n":    "Top 30",
  "stats.global.t":    "Todos os tempos",
  "stats.global.d":    "Leaderboard de reputação do HackerOne",

  "about.kicker": "Sobre",
  "about.h":      "Quebrar aplicação virou profissão antes de virar carreira.",
  "about.p1":     "Sou o Arthur Aires, pesquisador de segurança brasileiro, {idade} anos, com mais de sete anos de experiência profissional e reconhecimento que passou da fronteira. Autodidata desde a adolescência: passei muita hora estudando, testando e quebrando aplicação — e foi isso que montou a carreira inteira.",
  "about.p2":     "Trabalho com teste de intrusão, análise de vulnerabilidade, segurança client-side e server-side, operações de Red Team e gestão de time. Passo por indústrias e tecnologias bem diferentes, sempre atrás de achado de alto impacto em ambiente complexo.",
  "about.p3":     "Fui convidado oito vezes pelo HackerOne para os Live Hacking Events — H1-512, H1-702-2022, H1-3493, H1-702-2023, H1-702-2024, H1-468, H1-030 e H1-045 — em programas como PayPal, AWS, Amazon, Zoom, Epic Games e TikTok. Convite que só sai para quem está no topo da comunidade global de bug bounty.",
  "about.p4":     "Ou, resumindo: pesquisador de segurança brasileiro :)",

  "work.kicker":  "Atuação",
  "work.h":       "O que eu procuro.",
  "work.c1":      "Injeção e execução",
  "work.c2":      "Server-side e protocolo",
  "work.c3":      "Controle de acesso e identidade",
  "work.c4":      "Client-side",
  "work.c5":      "Exposição de dados",
  "work.c6":      "Ferramentas",
  "work.t.cmd":     "Injeção de comando",
  "work.t.deser":   "Desserialização insegura",
  "work.t.cache":   "Envenenamento de cache",
  "work.t.host":    "Injeção no header Host",
  "work.t.bac":     "Controle de acesso quebrado",
  "work.t.auth":    "Bypass de autenticação",
  "work.t.privesc": "Escalação de privilégio",
  "work.t.oauth":   "Falhas em OAuth e SSO",
  "work.t.jwt":     "Falhas em JWT",
  "work.t.logic":   "Lógica de negócio",
  "work.t.cors":    "CORS mal configurado",
  "work.t.pii":     "Vazamento de dados pessoais",
  "work.t.secrets": "Segredo no código-fonte",
  "work.t.info":    "Vazamento de informação",
  "work.t.review":  "Revisão de código",
  "work.t.android": "Segurança Android",

  "career.kicker":"Carreira",
  "career.h":     "Onde eu trabalho.",
  "career.now":   "Atual",
  "career.r1":    "Líder técnico de segurança cibernética",
  "career.d1":    "Lidero e gerencio um time de engenheiros de segurança: defino tarefas, distribuo responsabilidade e garanto a entrega no prazo e dentro do orçamento.",
  "career.r2":    "Freelancer",
  "career.d2":    "Avaliação de segurança e teste de intrusão em aplicações web. Identificação de vulnerabilidade crítica e recomendação de correção.",
  "career.r3":    "DevSec",
  "career.d3":    "Desenvolvimento voltado a segurança e pesquisa de vulnerabilidade, cuidando da segurança da plataforma e das ameaças em potencial.",
  "career.r4":    "Hacker Advisory Board, líder de time de pentest e bug hunter",
  "career.d4":    "Conduzo pentest para clientes com protocolo de segurança já maduro, onde achar e explorar falha exige profundidade técnica de verdade.",
  "career.p1":    "Novembro de 2021 — hoje",
  "career.p2":    "Março de 2025 — hoje",
  "career.p3":    "Fevereiro de 2021 — hoje",
  "career.p4":    "Novembro de 2020 — hoje",

  "certs.kicker": "Certificações",
  "certs.h":      "Certificações.",
  "certs.verify": "Verificar",

  "talks.kicker": "Palestras e entrevistas",
  "talks.h":      "No palco e no microfone.",
  "talks.sub":    "Palestras, entrevistas e bastidores de evento. Abre no YouTube.",

  "contact.kicker":"Contato",
  "contact.h":    "Vamos conversar.",
  "contact.p":    "Pesquisador de segurança autodidata desde a adolescência. Gosto de achar vulnerabilidade e de deixar aplicação web mais difícil de quebrar. Sempre aberto a desafio novo e a parceria.",

  "footer.rights":"Todos os direitos reservados."
};
