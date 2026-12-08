// =============================================================
// Calc FX · lógica da calculadora
//
// A conta é lida por um "parser" próprio em vez de usar eval().
// eval() executa qualquer código JavaScript, o que é inseguro,
// e não entende símbolos como ×, ÷, √ ou π.
// O caminho aqui é: texto -> tokens -> árvore de cálculo -> número.
// =============================================================

const estado = {
  expressao: "",       // o que aparece na linha de cima do visor
  ans: 0,              // último resultado (botão Ans)
  angulo: "DEG",       // DEG = graus, RAD = radianos
  acabouDeCalcular: false,
  memoria: 0,          // M+ M− MR MC
};

const elExpressao = document.getElementById("expressao");
const elResultado = document.getElementById("resultado");
const elModo = document.querySelector("[data-acao='alternar-angulo']");

// Erro "esperado" (conta inválida), diferente de um bug no código
class ErroDeCalculo extends Error {}

// -------------------------------------------------------------
// 1. Tokenizador: quebra o texto em pedaços com significado
//    "2×sin(30)" -> [2] [×] [sin] [(] [30] [)]
// -------------------------------------------------------------
// As inversas vêm antes de "sin", "cos" e "tan" porque começam com o mesmo texto
const FUNCOES = ["sin⁻¹", "cos⁻¹", "tan⁻¹", "sin", "cos", "tan", "ln", "log", "abs", "√"];
const CONSTANTES = ["π", "e", "Ans", "M"];

function tokenizar(texto) {
  const tokens = [];
  let i = 0;

  while (i < texto.length) {
    const resto = texto.slice(i);
    const c = texto[i];

    if (c === " ") { i++; continue; }

    // Aceita notação científica da tecla EXP: 2E5, 1.5E−3
    const numero = resto.match(/^(\d+\.?\d*|\.\d+)(E[+−-]?\d+)?/);
    if (numero) {
      if (resto[numero[0].length] === ".") throw new ErroDeCalculo("Número inválido");
      tokens.push({ tipo: "numero", valor: parseFloat(numero[0].replace("−", "-")) });
      i += numero[0].length;
      continue;
    }

    const funcao = FUNCOES.find((f) => resto.startsWith(f));
    if (funcao) { tokens.push({ tipo: "funcao", valor: funcao }); i += funcao.length; continue; }

    const constante = CONSTANTES.find((k) => resto.startsWith(k));
    if (constante) { tokens.push({ tipo: "constante", valor: constante }); i += constante.length; continue; }

    // ˣ√ é a raiz de índice n (3ˣ√8 = 2) e ⁻¹ é o inverso (4⁻¹ = 0.25); os dois têm 2 caracteres
    if (resto.startsWith("ˣ√")) { tokens.push({ tipo: "operador", valor: "ˣ√" }); i += 2; continue; }
    if (resto.startsWith("⁻¹")) { tokens.push({ tipo: "posfixo", valor: "⁻¹" }); i += 2; continue; }
    if ("+−-×*÷/^".includes(c)) { tokens.push({ tipo: "operador", valor: normalizar(c) }); i++; continue; }
    if ("!%".includes(c)) { tokens.push({ tipo: "posfixo", valor: c }); i++; continue; }
    if (c === "(") { tokens.push({ tipo: "abre" }); i++; continue; }
    if (c === ")") { tokens.push({ tipo: "fecha" }); i++; continue; }

    throw new ErroDeCalculo("Símbolo desconhecido");
  }

  return tokens;
}

// Troca os símbolos bonitos do visor pelos de programação
function normalizar(op) {
  return { "−": "-", "×": "*", "÷": "/" }[op] ?? op;
}

// -------------------------------------------------------------
// 2. Parser: lê os tokens respeitando a ordem das operações
//    (parênteses > potência > multiplicação/divisão > soma/subtração)
//    Cada função cuida de um nível de prioridade.
// -------------------------------------------------------------
function calcularExpressao(texto) {
  const tokens = tokenizar(texto);
  if (tokens.length === 0) throw new ErroDeCalculo("Conta vazia");

  let pos = 0;
  const atual = () => tokens[pos];
  const avancar = () => tokens[pos++];

  // Um token que pode começar um número sozinho (usado na multiplicação implícita: 2π, 3(4), 2sin(30))
  const comecaFator = (t) => t && ["numero", "constante", "funcao", "abre"].includes(t.tipo);

  // soma e subtração (menor prioridade)
  function expressao() {
    let valor = termo();
    while (atual()?.tipo === "operador" && "+-".includes(atual().valor)) {
      const op = avancar().valor;
      const direita = termo();
      valor = op === "+" ? valor + direita : valor - direita;
    }
    return valor;
  }

  // multiplicação, divisão e multiplicação implícita
  function termo() {
    let valor = unario();
    while (true) {
      const t = atual();
      if (t?.tipo === "operador" && "*/".includes(t.valor)) {
        avancar();
        const direita = unario();
        if (t.valor === "/" && direita === 0) throw new ErroDeCalculo("Divisão por zero");
        valor = t.valor === "*" ? valor * direita : valor / direita;
      } else if (comecaFator(t)) {
        valor *= unario();
      } else {
        return valor;
      }
    }
  }

  // sinal de menos na frente: -3, -(2+1)
  function unario() {
    const t = atual();
    if (t?.tipo === "operador" && "+-".includes(t.valor)) {
      avancar();
      const valor = unario();
      return t.valor === "-" ? -valor : valor;
    }
    return potencia();
  }

  // potência e raiz de índice n, resolvidas da direita para a esquerda: 2^3^2 = 2^9
  function potencia() {
    const base = posfixo();
    if (atual()?.tipo === "operador" && ["^", "ˣ√"].includes(atual().valor)) {
      const op = avancar().valor;
      const direita = unario();
      return op === "^" ? Math.pow(base, direita) : raiz(base, direita);
    }
    return base;
  }

  // fatorial (5!), porcentagem (50%) e inverso (4⁻¹)
  function posfixo() {
    let valor = primario();
    while (atual()?.tipo === "posfixo") {
      const op = avancar().valor;
      if (op === "⁻¹" && valor === 0) throw new ErroDeCalculo("Divisão por zero");
      valor = op === "!" ? fatorial(valor) : op === "%" ? valor / 100 : 1 / valor;
    }
    return valor;
  }

  // números, constantes, funções e parênteses
  function primario() {
    const t = avancar();
    if (!t) throw new ErroDeCalculo("Conta incompleta");

    if (t.tipo === "numero") return t.valor;
    if (t.tipo === "constante") return { "π": Math.PI, "e": Math.E, "Ans": estado.ans, "M": estado.memoria }[t.valor];

    if (t.tipo === "abre") {
      const valor = expressao();
      fecharParentese();
      return valor;
    }

    if (t.tipo === "funcao") {
      if (atual()?.tipo !== "abre") throw new ErroDeCalculo("Faltou abrir parêntese");
      avancar();
      const argumento = expressao();
      fecharParentese();
      return aplicarFuncao(t.valor, argumento);
    }

    throw new ErroDeCalculo("Conta inválida");
  }

  // Parêntese que ficou aberto no fim é fechado sozinho, como nas calculadoras de verdade
  function fecharParentese() {
    if (atual()?.tipo === "fecha") avancar();
    else if (atual()) throw new ErroDeCalculo("Faltou fechar parêntese");
  }

  const resultado = expressao();
  if (pos < tokens.length) throw new ErroDeCalculo("Conta inválida");
  if (!Number.isFinite(resultado)) throw new ErroDeCalculo("Resultado grande demais");
  return resultado;
}

// sin(180°) dá 0.000000000000000122 no computador, porque π não é exato.
// Nas funções trigonométricas, valores tão pequenos assim são zero.
const zerarResiduo = (valor) => (Math.abs(valor) < 1e-12 ? 0 : valor);

function aplicarFuncao(nome, x) {
  const emRadianos = estado.angulo === "DEG" ? (x * Math.PI) / 180 : x;

  switch (nome) {
    case "sin": return zerarResiduo(Math.sin(emRadianos));
    case "cos": return zerarResiduo(Math.cos(emRadianos));
    case "tan":
      // tan(90°) não existe: o cosseno é zero
      if (Math.abs(Math.cos(emRadianos)) < 1e-12) throw new ErroDeCalculo("Tangente indefinida");
      return zerarResiduo(Math.tan(emRadianos));
    case "ln":
      if (x <= 0) throw new ErroDeCalculo("ln só aceita números positivos");
      return Math.log(x);
    case "log":
      if (x <= 0) throw new ErroDeCalculo("log só aceita números positivos");
      return Math.log10(x);
    case "√":
      if (x < 0) throw new ErroDeCalculo("Raiz de número negativo");
      return Math.sqrt(x);
    case "abs":
      return Math.abs(x);
    case "sin⁻¹":
    case "cos⁻¹":
    case "tan⁻¹": {
      if (nome !== "tan⁻¹" && Math.abs(x) > 1) throw new ErroDeCalculo("Só aceita valores de −1 a 1");
      const angulo = { "sin⁻¹": Math.asin, "cos⁻¹": Math.acos, "tan⁻¹": Math.atan }[nome](x);
      return estado.angulo === "DEG" ? (angulo * 180) / Math.PI : angulo;
    }
  }
}

// Raiz de índice n: 3ˣ√8 = 2. Raiz ímpar de negativo existe (3ˣ√−8 = −2); par não.
function raiz(indice, x) {
  if (indice === 0) throw new ErroDeCalculo("Raiz de índice zero");
  if (x >= 0) return Math.pow(x, 1 / indice);
  if (Number.isInteger(indice) && indice % 2 !== 0) return -Math.pow(-x, 1 / indice);
  throw new ErroDeCalculo("Raiz par de número negativo");
}

function fatorial(n) {
  if (n < 0 || !Number.isInteger(n)) throw new ErroDeCalculo("Fatorial só de inteiros ≥ 0");
  if (n > 170) throw new ErroDeCalculo("Resultado grande demais");
  let total = 1;
  for (let i = 2; i <= n; i++) total *= i;
  return total;
}

// -------------------------------------------------------------
// 3. Formatação: corta o "lixo" de ponto flutuante (0.1 + 0.2 vira 0.3)
//    e mostra números muito grandes ou pequenos em notação científica
// -------------------------------------------------------------
function formatar(numero) {
  const arredondado = Number(numero.toPrecision(12));
  if (Object.is(arredondado, -0)) return "0";

  const absoluto = Math.abs(arredondado);
  if (absoluto !== 0 && (absoluto >= 1e12 || absoluto < 1e-9)) {
    // 1e+20 vira 1e20, que é como as calculadoras mostram
    return arredondado.toExponential().replace("e+", "e");
  }
  return String(arredondado);
}

// -------------------------------------------------------------
// 4. Interface: liga os botões ao estado e atualiza o visor
// -------------------------------------------------------------
function atualizarVisor(resultado) {
  elExpressao.textContent = estado.expressao;
  if (resultado !== undefined) elResultado.textContent = resultado;
}

// Enquanto a pessoa digita, mostra o resultado "em prévia" se a conta já fizer sentido
function mostrarPrevia() {
  elResultado.classList.remove("erro");
  if (!estado.expressao) {
    elResultado.classList.remove("previa");
    return atualizarVisor("0");
  }
  elResultado.classList.add("previa");
  try {
    atualizarVisor(formatar(calcularExpressao(estado.expressao)));
  } catch {
    // Conta ainda incompleta (ex.: "2+") ou inválida (ex.: "1÷0"): a prévia fica em branco
    atualizarVisor("");
  }
}

function inserir(texto) {
  const ehOperador = ["+", "−", "×", "÷", "^", "^2", "!", "%", "ˣ√", "⁻¹"].includes(texto);

  // Depois do "=": operador continua a conta com Ans, o resto começa uma conta nova
  if (estado.acabouDeCalcular) {
    estado.expressao = ehOperador ? "Ans" : "";
    estado.acabouDeCalcular = false;
  }

  estado.expressao += texto;
  mostrarPrevia();
}

function apagar() {
  if (estado.acabouDeCalcular) return limpar();

  // Apaga "sin(", "Ans" etc. de uma vez, e não letra por letra
  const pedaco = ["sin⁻¹(", "cos⁻¹(", "tan⁻¹(", "sin(", "cos(", "tan(", "log(", "ln(", "abs(", "√(", "ˣ√", "⁻¹", "Ans"].find((p) =>
    estado.expressao.endsWith(p),
  );
  estado.expressao = estado.expressao.slice(0, -(pedaco?.length ?? 1));
  mostrarPrevia();
}

function limpar() {
  estado.expressao = "";
  estado.acabouDeCalcular = false;
  elResultado.classList.remove("erro", "previa");
  atualizarVisor("0");
}

function calcular() {
  if (!estado.expressao || estado.acabouDeCalcular) return;
  elResultado.classList.remove("previa");

  let dados;
  try {
    const resultado = calcularExpressao(estado.expressao);
    const texto = formatar(resultado);
    estado.ans = resultado;
    adicionarAoHistorico(estado.expressao, texto, resultado);
    dados = { texto, valor: resultado, erro: false };
  } catch (erro) {
    if (!(erro instanceof ErroDeCalculo)) throw erro;
    dados = { texto: erro.message, erro: true };
  }
  dados.expressao = estado.expressao;
  estado.acabouDeCalcular = true;

  // O resultado sempre aparece por esta função: na hora ou no momento certo do efeito
  const revelar = () => {
    atualizarVisor(dados.texto);
    elResultado.classList.toggle("erro", dados.erro);
  };

  if (window.CalcFX) CalcFX.tocar(dados, revelar);
  else revelar();
}

function alternarAngulo() {
  estado.angulo = estado.angulo === "DEG" ? "RAD" : "DEG";
  elModo.textContent = estado.angulo;
}

// 2nd: a próxima tecla sin/cos/tan vira a inversa (sin⁻¹...), como o SHIFT das calculadoras
const elTeclado = document.querySelector(".teclado");
const elSegunda = document.querySelector("[data-acao='segunda']");

function alternarSegunda(ligar = !elTeclado.classList.contains("segunda")) {
  elTeclado.classList.toggle("segunda", ligar);
  elSegunda.setAttribute("aria-pressed", String(ligar));
  for (const botao of elTeclado.querySelectorAll("[data-segunda]")) {
    botao.setAttribute("aria-label", ligar ? botao.dataset.nomeSegunda : botao.dataset.nome);
  }
}

// Memória: M+ e M− somam/subtraem o resultado da conta do visor (que vira resultado, como no "=")
const elMemoria = document.getElementById("memoria");

function guardarNaMemoria(sinal) {
  try {
    const valor = estado.expressao && !estado.acabouDeCalcular ? calcularExpressao(estado.expressao) : estado.ans;
    estado.memoria += sinal * valor;
    estado.ans = valor;
    estado.acabouDeCalcular = true;
    elResultado.classList.remove("previa", "erro");
    atualizarVisor(formatar(valor));
  } catch (erro) {
    if (!(erro instanceof ErroDeCalculo)) throw erro;
    elResultado.classList.remove("previa");
    elResultado.classList.add("erro");
    atualizarVisor(erro.message);
  }
  mostrarMemoria();
}

function mostrarMemoria() {
  elMemoria.hidden = estado.memoria === 0;
  elMemoria.textContent = `M = ${formatar(estado.memoria)}`;
}

// Copia o número do visor (mensagens de erro e prévia vazia não são copiadas)
async function copiarResultado(botao) {
  const texto = elResultado.textContent;
  if (!texto || elResultado.classList.contains("erro")) return;
  try {
    await navigator.clipboard.writeText(texto);
    botao.textContent = "Copiado!";
  } catch {
    botao.textContent = "Não deu";
  }
  setTimeout(() => (botao.textContent = "Copiar"), 1200);
}

// -------------------------------------------------------------
// 5. Histórico: guarda as últimas 20 contas no próprio navegador
// -------------------------------------------------------------
const CHAVE_HISTORICO = "calcfx:historico";
const LIMITE_HISTORICO = 20;

const elHistorico = document.getElementById("historico");
const elLista = document.getElementById("historico-lista");
const elVazio = document.getElementById("historico-vazio");
const elBotaoHistorico = document.querySelector("[data-acao='abrir-historico']");

// O localStorage pode falhar (aba anônima, armazenamento bloqueado).
// Nesse caso o histórico só não é salvo; a calculadora continua funcionando.
function lerHistorico() {
  try {
    const salvo = JSON.parse(localStorage.getItem(CHAVE_HISTORICO));
    return Array.isArray(salvo) ? salvo : [];
  } catch {
    return [];
  }
}

function salvarHistorico() {
  try {
    localStorage.setItem(CHAVE_HISTORICO, JSON.stringify(historico));
  } catch {
    // sem armazenamento disponível: segue só na memória
  }
}

let historico = lerHistorico();

function adicionarAoHistorico(conta, resultado, valor) {
  historico.unshift({ conta, resultado, valor });
  historico = historico.slice(0, LIMITE_HISTORICO);
  salvarHistorico();
  desenharHistorico();
}

function desenharHistorico() {
  const itens = historico.map((item, indice) => {
    const li = document.createElement("li");
    const botao = document.createElement("button");
    botao.type = "button";
    botao.dataset.indice = indice;
    botao.setAttribute("aria-label", `${item.conta} igual a ${item.resultado}. Usar esta conta`);

    // textContent (e não innerHTML) para nunca interpretar texto como HTML
    const conta = document.createElement("span");
    conta.className = "conta";
    conta.textContent = item.conta;
    const valor = document.createElement("span");
    valor.className = "valor";
    valor.textContent = `= ${item.resultado}`;

    botao.append(conta, valor);
    li.append(botao);
    return li;
  });

  elLista.replaceChildren(...itens);
  elVazio.hidden = historico.length > 0;
}

function usarDoHistorico(indice) {
  const item = historico[indice];
  if (!item) return;
  estado.expressao = item.conta;
  estado.ans = item.valor;
  estado.acabouDeCalcular = true;
  elResultado.classList.remove("erro", "previa");
  atualizarVisor(item.resultado);
  fecharHistorico();
}

function abrirHistorico() {
  elHistorico.hidden = false;
  elBotaoHistorico.setAttribute("aria-expanded", "true");
  elHistorico.querySelector("[data-acao='fechar-historico']").focus();
}

function fecharHistorico() {
  elHistorico.hidden = true;
  elBotaoHistorico.setAttribute("aria-expanded", "false");
  elBotaoHistorico.focus();
}

function limparHistorico() {
  historico = [];
  salvarHistorico();
  desenharHistorico();
}

// -------------------------------------------------------------
// 6. Cliques: um único "ouvinte" para todos os botões (delegação de eventos)
// -------------------------------------------------------------
const acoes = {
  limpar,
  apagar,
  calcular,
  "alternar-angulo": alternarAngulo,
  "abrir-historico": () => (elHistorico.hidden ? abrirHistorico() : fecharHistorico()),
  "fechar-historico": fecharHistorico,
  "limpar-historico": limparHistorico,
  segunda: () => alternarSegunda(),
  "memoria-limpar": () => {
    estado.memoria = 0;
    mostrarMemoria();
    if (!estado.acabouDeCalcular) mostrarPrevia(); // uma conta com M na tela é recalculada
  },
  "memoria-somar": () => guardarNaMemoria(1),
  "memoria-subtrair": () => guardarNaMemoria(-1),
  copiar: copiarResultado,
};

document.querySelector(".calculadora").addEventListener("click", (evento) => {
  const botao = evento.target.closest("button");
  if (!botao) return;

  // Qualquer tecla apertada no meio de um efeito pula direto para o resultado
  window.CalcFX?.pular();

  if (botao.dataset.indice !== undefined) return usarDoHistorico(Number(botao.dataset.indice));
  if (botao.dataset.inserir !== undefined) {
    const inversa = elTeclado.classList.contains("segunda") && botao.dataset.segunda;
    if (inversa) alternarSegunda(false);
    return inserir(inversa || botao.dataset.inserir);
  }
  acoes[botao.dataset.acao]?.(botao);
});

// -------------------------------------------------------------
// 7. Teclado do computador
// -------------------------------------------------------------
const ATALHOS = {
  "+": "+", "-": "−", "*": "×", "x": "×", "/": "÷", "^": "^",
  "(": "(", ")": ")", ".": ".", ",": ".", "!": "!", "%": "%",
  "p": "π", "e": "e", "a": "Ans", "m": "M",
  "s": "sin(", "c": "cos(", "t": "tan(", "l": "ln(", "g": "log(", "r": "√(",
};

// Dá o mesmo "aperto" visual no botão da tela quando a tecla vem do teclado
function piscar(botao) {
  botao.classList.add("pressionada");
  setTimeout(() => botao.classList.remove("pressionada"), 120);
}

document.addEventListener("keydown", (evento) => {
  // Não atrapalha atalhos do navegador como Ctrl+C ou Ctrl+R
  if (evento.ctrlKey || evento.metaKey || evento.altKey) return;
  // Nem a digitação em campos de formulário (como o seletor de efeitos)
  if (evento.target instanceof Element && evento.target.closest("select, input, textarea")) return;

  const tecla = evento.key;

  if (tecla === "Escape" && !elHistorico.hidden) {
    evento.preventDefault();
    return fecharHistorico();
  }

  let botao;
  const valor = /^\d$/.test(tecla) ? tecla : ATALHOS[tecla.toLowerCase()];

  if (valor !== undefined) botao = document.querySelector(`[data-inserir="${valor}"]`);
  else if (tecla === "Enter" || tecla === "=") botao = document.querySelector("[data-acao='calcular']");
  else if (tecla === "Backspace") botao = document.querySelector("[data-acao='apagar']");
  else if (tecla === "Escape" || tecla === "Delete") botao = document.querySelector("[data-acao='limpar']");
  else return;

  // Evita que o Enter também "clique" no botão que estiver focado
  evento.preventDefault();
  if (!elHistorico.hidden) fecharHistorico();
  botao.click();
  piscar(botao);
});

desenharHistorico();
