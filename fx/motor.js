// =============================================================
// Calc FX · motor de efeitos
//
// Cada efeito é um "plugin": um objeto com id, nome, grupo e uma
// função rodar(fx). O motor escolhe o efeito, entrega a ele um
// kit de ferramentas (fx) e, no fim, limpa tudo o que foi criado.
// Para criar um efeito novo, basta um arquivo em fx/efeitos/
// chamando CalcFX.registrar({...}).
// =============================================================

// Fica em window para o script.js conseguir perguntar se o motor existe (window.CalcFX)
window.CalcFX = (() => {
  const CHAVE_CONFIG = "calcfx:config";
  const reduzMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Quem pediu para o sistema reduzir movimento começa com as animações desligadas
  const config = {
    animacoes: !reduzMovimento,
    efeito: "aleatorio",
    sons: false,
    ...lerConfig(),
  };

  const efeitos = new Map();
  let execucaoAtual = null;
  let ultimoSorteado = null;
  let timerBalao = null;

  const calculadora = document.querySelector(".calculadora");
  const visor = document.querySelector(".visor");
  const elResultado = document.getElementById("resultado");
  const elExpressao = document.getElementById("expressao");
  const botaoIgual = document.querySelector("[data-acao='calcular']");

  function lerConfig() {
    try {
      return JSON.parse(localStorage.getItem(CHAVE_CONFIG)) ?? {};
    } catch {
      return {};
    }
  }

  function salvarConfig() {
    try {
      localStorage.setItem(CHAVE_CONFIG, JSON.stringify(config));
    } catch {
      // sem armazenamento: a escolha vale só até fechar a página
    }
  }

  function registrar(efeito) {
    efeitos.set(efeito.id, efeito);
  }

  // -----------------------------------------------------------
  // Escolha do efeito
  // -----------------------------------------------------------
  function escolher(dados) {
    if (dados.erro) {
      return dados.texto === "Divisão por zero" && efeitos.has("buraco-negro")
        ? efeitos.get("buraco-negro")
        : efeitos.get("erro");
    }

    if (config.efeito !== "aleatorio" && efeitos.has(config.efeito)) {
      return efeitos.get(config.efeito);
    }

    // Aleatório: sorteia entre os efeitos normais, sem repetir o último
    const opcoes = [...efeitos.values()].filter((e) => e.grupo !== "especial" && e.id !== ultimoSorteado);
    const sorteado = opcoes[Math.floor(Math.random() * opcoes.length)];
    ultimoSorteado = sorteado?.id;
    return sorteado;
  }

  // -----------------------------------------------------------
  // Tocar um efeito
  // -----------------------------------------------------------
  async function tocar(dados, revelarResultado) {
    pular();
    esconderBalao();

    const efeito = config.animacoes ? escolher(dados) : null;
    if (!efeito) {
      revelarResultado();
      return;
    }

    limparResiduos();
    const fx = criarKit(dados, revelarResultado);
    execucaoAtual = fx;
    elExpressao.textContent = dados.expressao;
    elResultado.textContent = "";

    try {
      await efeito.rodar(fx);
    } catch (erro) {
      // Um efeito com defeito nunca pode esconder o resultado
      console.error(`Efeito "${efeito.id}" falhou:`, erro);
    } finally {
      if (execucaoAtual === fx) finalizar(fx);
    }
  }

  // Termina o efeito na hora (a pessoa já começou a próxima conta)
  function pular() {
    if (execucaoAtual) finalizar(execucaoAtual);
  }

  function finalizar(fx) {
    execucaoAtual = null;
    fx.revelar();
    fx._limpar();
    limparResiduos();
    if (!fx.erro && config.animacoes) mostrarEasterEgg(fx);
  }

  // Rede de segurança: tira do visor qualquer elemento ou classe "fx-" que tenha sobrado
  function limparResiduos() {
    visor.querySelectorAll(":scope > :not(#expressao):not(#resultado)").forEach((el) => el.remove());
    for (const el of [calculadora, visor, elResultado]) {
      [...el.classList].filter((classe) => classe.startsWith("fx-")).forEach((classe) => el.classList.remove(classe));
    }
    document.querySelectorAll("body > .fx-camada").forEach((camada) => camada.remove());
  }

  // -----------------------------------------------------------
  // Kit de ferramentas que cada efeito recebe
  // -----------------------------------------------------------
  function criarKit(dados, revelarResultado) {
    const controle = new AbortController();
    const criados = [];
    const animacoes = [];
    const classes = [];
    let revelado = false;
    // Depois de encerrado (terminou ou foi interrompido), o efeito pode até continuar
    // rodando o código dele, mas nada do que fizer aparece mais na tela
    let encerrado = false;

    const fundo = criarCamada("fx-fundo");   // atrás da calculadora
    const frente = criarCamada("fx-frente"); // na frente de tudo

    const fx = {
      ...dados,
      calculadora,
      visor,
      elResultado,
      botaoIgual,
      fundo,
      frente,
      sinal: controle.signal,

      get cancelado() {
        return controle.signal.aborted;
      },

      // Mostra o resultado de verdade (só acontece uma vez)
      revelar() {
        if (revelado) return;
        revelado = true;
        revelarResultado();
      },

      // Cria um elemento que será removido automaticamente no fim
      criar(tag, classe, pai = frente) {
        const el = document.createElement(tag);
        if (classe) el.className = classe;
        if (encerrado) return el; // devolve o elemento, mas fora da página
        pai.append(el);
        criados.push(el);
        return el;
      },

      // Animação com a Web Animations API; devolve uma promessa que termina junto com ela
      animar(el, quadros, opcoes) {
        if (encerrado) return Promise.resolve();
        const animacao = el.animate(quadros, opcoes);
        animacoes.push(animacao);
        return animacao.finished.then(() => {}, () => {});
      },

      // Espera um tempo, mas termina na hora se o efeito for cancelado
      esperar(ms) {
        return new Promise((resolver) => {
          const timer = setTimeout(resolver, ms);
          controle.signal.addEventListener("abort", () => {
            clearTimeout(timer);
            resolver();
          }, { once: true });
        });
      },

      // Centro de um elemento na tela
      centro(el) {
        const r = el.getBoundingClientRect();
        return { x: r.left + r.width / 2, y: r.top + r.height / 2, ret: r };
      },

      // Coloca uma classe temporária num elemento (sai sozinha no fim)
      marcar(el, classe) {
        if (encerrado) return;
        el.classList.add(classe);
        classes.push([el, classe]);
      },

      // Quebra um texto em <span>s, um por caractere, dentro do visor
      letras(texto, classe = "fx-letra") {
        if (!encerrado) elResultado.textContent = "";
        return [...texto].map((caractere) => {
          const span = document.createElement("span");
          span.className = classe;
          span.textContent = caractere;
          if (!encerrado) elResultado.append(span);
          return span;
        });
      },

      tremer(alvo = calculadora, forca = 8, duracao = 420) {
        return fx.animar(alvo, [
          { transform: "translate(0, 0)" },
          { transform: `translate(${-forca}px, ${forca / 2}px)` },
          { transform: `translate(${forca}px, ${-forca / 2}px)` },
          { transform: `translate(${-forca / 2}px, ${forca / 3}px)` },
          { transform: `translate(${forca / 2}px, 0)` },
          { transform: "translate(0, 0)" },
        ], { duration: duracao, easing: "ease-out" });
      },

      // Partículas que voam a partir de um ponto
      faiscas(x, y, { quantidade = 14, cores = ["#52d6b4", "#ffd166", "#ffffff"], distancia = 90, tamanho = 6 } = {}) {
        for (let i = 0; i < quantidade; i++) {
          const faisca = fx.criar("div", "fx-faisca");
          const angulo = (Math.PI * 2 * i) / quantidade + Math.random() * 0.5;
          const alcance = distancia * (0.5 + Math.random() * 0.7);
          faisca.style.left = `${x}px`;
          faisca.style.top = `${y}px`;
          faisca.style.width = faisca.style.height = `${tamanho}px`;
          faisca.style.background = cores[i % cores.length];
          fx.animar(faisca, [
            { transform: "translate(-50%, -50%) scale(1)", opacity: 1 },
            { transform: `translate(calc(-50% + ${Math.cos(angulo) * alcance}px), calc(-50% + ${Math.sin(angulo) * alcance}px)) scale(0.2)`, opacity: 0 },
          ], { duration: 500 + Math.random() * 300, easing: "cubic-bezier(.1,.7,.3,1)", fill: "forwards" });
        }
      },

      som(nome) {
        if (config.sons && !encerrado) CalcFXSons.tocar(nome);
      },

      // Mensagem curta embaixo da calculadora (a mesma dos easter eggs)
      balao(mensagem) {
        if (!encerrado) mostrarBalao(mensagem);
      },

      _limpar() {
        encerrado = true;
        controle.abort();
        animacoes.forEach((a) => a.cancel());
        criados.forEach((el) => el.remove());
        classes.forEach(([el, classe]) => el.classList.remove(classe));
        fundo.remove();
        frente.remove();
      },
    };

    return fx;
  }

  function criarCamada(classe) {
    const camada = document.createElement("div");
    camada.className = `fx-camada ${classe}`;
    camada.setAttribute("aria-hidden", "true");
    document.body.append(camada);
    return camada;
  }

  // -----------------------------------------------------------
  // Easter eggs: surpresas em alguns resultados
  // -----------------------------------------------------------
  const EASTER_EGGS = [
    { quando: (d) => d.expressao.replace(/\s/g, "") === "0.1+0.2", mensagem: "Curiosidade: o computador acha que 0.1 + 0.2 = 0.30000000000000004, porque guarda números em binário. A Calc FX arredonda para você 😉" },
    { quando: (d) => d.texto === "42", mensagem: "42: a resposta para a vida, o universo e tudo mais 🌌" },
    { quando: (d) => d.texto === "404", mensagem: "Resultado não encontrado… brincadeira, é 404 mesmo 😅" },
    { quando: (d) => d.texto === "1337", mensagem: "1337: modo hacker ativado 💻" },
    { quando: (d) => d.texto === "88", mensagem: "88 milhas por hora! Segura que lá vem viagem no tempo ⚡" },
    { quando: (d) => d.texto === "3.14159265359", mensagem: "π detectado. Alguém aceita uma torta? 🥧" },
    { quando: (d) => d.texto === "2.71828182846", mensagem: "Olá, número de Euler 👋" },
  ];

  function mostrarEasterEgg(dados) {
    const ovo = EASTER_EGGS.find((e) => e.quando(dados));
    if (ovo) mostrarBalao(ovo.mensagem);
  }

  function mostrarBalao(mensagem) {
    esconderBalao();
    const balao = document.createElement("div");
    balao.className = "fx-balao";
    balao.setAttribute("role", "status");
    balao.textContent = mensagem;
    calculadora.append(balao);
    timerBalao = setTimeout(esconderBalao, 5000);
  }

  function esconderBalao() {
    clearTimeout(timerBalao);
    calculadora.querySelector(".fx-balao")?.remove();
  }

  // -----------------------------------------------------------
  // Barra de controles: Animações On/Off, seletor e Sons On/Off
  // -----------------------------------------------------------
  function montarControles() {
    const chaveAnimacoes = document.querySelector("[data-fx='animacoes']");
    const chaveSons = document.querySelector("[data-fx='sons']");
    const seletor = document.getElementById("fx-efeito");

    // Monta o <select> agrupando os efeitos (Clássicos, Ação, Cinema…)
    const aleatorio = new Option("🎲 Aleatório", "aleatorio");
    seletor.append(aleatorio);
    const grupos = {};
    efeitos.forEach((efeito) => {
      if (efeito.grupo === "especial") return;
      grupos[efeito.grupo] ??= Object.assign(document.createElement("optgroup"), { label: efeito.grupo });
      grupos[efeito.grupo].append(new Option(efeito.nome, efeito.id));
    });
    Object.values(grupos).forEach((g) => seletor.append(g));
    if (!efeitos.has(config.efeito)) config.efeito = "aleatorio";
    seletor.value = config.efeito;

    function desenhar() {
      chaveAnimacoes.setAttribute("aria-checked", String(config.animacoes));
      chaveAnimacoes.querySelector("b").textContent = config.animacoes ? "On" : "Off";
      chaveSons.setAttribute("aria-checked", String(config.sons));
      chaveSons.querySelector("b").textContent = config.sons ? "On" : "Off";
      seletor.disabled = !config.animacoes;
    }

    chaveAnimacoes.addEventListener("click", () => {
      config.animacoes = !config.animacoes;
      if (!config.animacoes) {
        pular();
        esconderBalao();
      }
      salvarConfig();
      desenhar();
    });

    chaveSons.addEventListener("click", () => {
      config.sons = !config.sons;
      salvarConfig();
      desenhar();
      if (config.sons) CalcFXSons.tocar("clique");
    });

    seletor.addEventListener("change", () => {
      config.efeito = seletor.value;
      salvarConfig();
    });

    // Som de clique nas teclas (só com Sons On)
    calculadora.addEventListener("click", (evento) => {
      if (config.sons && evento.target.closest(".tecla")) CalcFXSons.tocar("clique");
    });

    desenhar();
  }

  // Os arquivos de efeitos carregam depois deste; a barra é montada quando todos já se registraram
  document.addEventListener("DOMContentLoaded", montarControles);

  return { registrar, tocar, pular, config };
})();
