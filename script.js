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
const FUNCOES = ["sin", "cos", "tan", "ln", "log", "√"];
const CONSTANTES = ["π", "e", "Ans"];

function tokenizar(texto) {
  const tokens = [];
  let i = 0;

  while (i < texto.length) {
    const resto = texto.slice(i);
    const c = texto[i];

    if (c === " ") { i++; continue; }

    const numero = resto.match(/^(\d+\.?\d*|\.\d+)/);
    if (numero) {
      if (resto[numero[0].length] === ".") throw new ErroDeCalculo("Número inválido");
      tokens.push({ tipo: "numero", valor: parseFloat(numero[0]) });
      i += numero[0].length;
      continue;
    }

    const funcao = FUNCOES.find((f) => resto.startsWith(f));
    if (funcao) { tokens.push({ tipo: "funcao", valor: funcao }); i += funcao.length; continue; }

    const constante = CONSTANTES.find((k) => resto.startsWith(k));
    if (constante) { tokens.push({ tipo: "constante", valor: constante }); i += constante.length; continue; }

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

  // potência é resolvida da direita para a esquerda: 2^3^2 = 2^9
  function potencia() {
    const base = posfixo();
    if (atual()?.tipo === "operador" && atual().valor === "^") {
      avancar();
      return Math.pow(base, unario());
    }
    return base;
  }

  // fatorial (5!) e porcentagem (50%)
  function posfixo() {
    let valor = primario();
    while (atual()?.tipo === "posfixo") {
      valor = avancar().valor === "!" ? fatorial(valor) : valor / 100;
    }
    return valor;
  }

  // números, constantes, funções e parênteses
  function primario() {
    const t = avancar();
    if (!t) throw new ErroDeCalculo("Conta incompleta");

    if (t.tipo === "numero") return t.valor;
    if (t.tipo === "constante") return { "π": Math.PI, "e": Math.E, "Ans": estado.ans }[t.valor];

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
  }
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

function inserir(texto) {
  const ehOperador = ["+", "−", "×", "÷", "^", "^2", "!", "%"].includes(texto);

  // Depois do "=": operador continua a conta com Ans, o resto começa uma conta nova
  if (estado.acabouDeCalcular) {
    estado.expressao = ehOperador ? "Ans" : "";
    estado.acabouDeCalcular = false;
  }

  estado.expressao += texto;
  atualizarVisor();
}

function apagar() {
  if (estado.acabouDeCalcular) return limpar();

  // Apaga "sin(", "Ans" etc. de uma vez, e não letra por letra
  const pedaco = ["sin(", "cos(", "tan(", "log(", "ln(", "√(", "Ans"].find((p) => estado.expressao.endsWith(p));
  estado.expressao = estado.expressao.slice(0, -(pedaco?.length ?? 1));
  atualizarVisor();
}

function limpar() {
  estado.expressao = "";
  estado.acabouDeCalcular = false;
  atualizarVisor("0");
}

function calcular() {
  if (!estado.expressao) return;

  try {
    const resultado = calcularExpressao(estado.expressao);
    estado.ans = resultado;
    atualizarVisor(formatar(resultado));
    elResultado.classList.remove("erro");
  } catch (erro) {
    if (!(erro instanceof ErroDeCalculo)) throw erro;
    atualizarVisor(erro.message);
    elResultado.classList.add("erro");
  }
  estado.acabouDeCalcular = true;
}

function alternarAngulo() {
  estado.angulo = estado.angulo === "DEG" ? "RAD" : "DEG";
  elModo.textContent = estado.angulo;
}

// Um único "ouvinte" para todos os botões (delegação de eventos)
document.querySelector(".calculadora").addEventListener("click", (evento) => {
  const botao = evento.target.closest("button");
  if (!botao) return;

  if (botao.dataset.inserir !== undefined) {
    elResultado.classList.remove("erro");
    return inserir(botao.dataset.inserir);
  }

  const acoes = { limpar, apagar, calcular, "alternar-angulo": alternarAngulo };
  acoes[botao.dataset.acao]?.();
});
