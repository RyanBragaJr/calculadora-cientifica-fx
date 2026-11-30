<div align="center">

# Calc FX

**Uma calculadora científica que transforma cada resultado num pequeno espetáculo.**

Meteoro, tanque de guerra, dinossauro, buraco negro e homenagens a filmes e séries, tudo com animações próprias, que você liga e desliga quando quiser.

[**▶ Abrir a Calc FX**](https://ryanbragajr.github.io/calculadora-cientifica-fx/)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Sem dependências](https://img.shields.io/badge/depend%C3%AAncias-0-2a9d8f?style=flat-square)

</div>

---

## ✨ O que ela faz

### Calculadora
- Operações básicas, potência (`xʸ`, `x²`), raiz, fatorial, porcentagem
- Trigonometria (`sin`, `cos`, `tan`) em **graus ou radianos**
- Logaritmos (`ln`, `log`), constantes `π` e `e`, e o botão **Ans** com o último resultado
- Multiplicação sem sinal, como no papel: `2π`, `3(4+1)`, `2sin(30)`
- Parênteses abertos são fechados sozinhos: `√(9+7` dá `4`
- **Prévia do resultado** enquanto você digita
- **Histórico** das últimas 20 contas, salvo no navegador
- Mensagens de erro claras: divisão por zero, raiz de negativo, `tan(90°)`, conta incompleta…
- Resultados limpos: `0.1 + 0.2` dá `0.3`, e não `0.30000000000000004`

### Efeitos especiais
Ative em **✨ Animações** e escolha o efeito no seletor (ou deixe no 🎲 **Aleatório**).

| Grupo | Efeitos |
| :--- | :--- |
| **Clássicos** | 🌊 Onda · 🎰 Números rolando · 🧬 Decodificando (Mr. Robot) |
| **Ação** | ☄️ Meteoro · 🪖 Tanque de guerra · 🏍️ Motocross · 🦖 Dinossauro (Jurassic Park) |
| **Cinema** | 🟩 Matrix · ⚡ De Volta para o Futuro · 🗡️ Star Wars · ⚗️ Breaking Bad · 🤖 O Exterminador do Futuro · 🌀 Rick and Morty |
| **Surpresas** | 🕳️ Buraco negro (Interestelar) quando você divide por zero, e alguns *easter eggs* escondidos. Tente `6×7` 😉 |

- 🔊 **Sons** opcionais (desligados por padrão), gerados na hora pelo navegador: não há nenhum arquivo de áudio no projeto.
- Apertar qualquer tecla no meio de um efeito **pula direto para o resultado**.

### Acessibilidade
- Quem ativou **"reduzir movimento"** no sistema começa com as animações desligadas.
- As escolhas (animações, efeito e sons) ficam salvas no navegador.
- Todos os botões têm nome para leitores de tela (`√` é lido como "raiz quadrada") e dá para usar tudo pelo teclado.

## ⌨️ Atalhos de teclado

| Tecla | Ação | Tecla | Ação |
| :---: | :--- | :---: | :--- |
| `0`–`9` `.` | números | `s` `c` `t` | sin, cos, tan |
| `+` `-` `*` `/` `^` | operações | `l` `g` | ln, log |
| `(` `)` | parênteses | `r` | raiz quadrada |
| `!` `%` | fatorial, porcentagem | `p` `e` | π, e |
| `Enter` ou `=` | calcular | `a` | Ans |
| `Backspace` | apagar | `Esc` | limpar |

## 🧠 Como funciona por dentro

**Sem `eval()`.** O atalho comum para calculadoras em JavaScript é o `eval()`, que executa qualquer código e por isso é inseguro. A Calc FX tem um *parser* próprio, em três etapas ([`script.js`](script.js)):

1. **Tokenizador:** quebra o texto em pedaços: `2×sin(30)` → `2` `×` `sin` `(` `30` `)`.
2. **Parser de descida recursiva:** uma função para cada nível de prioridade (soma → multiplicação → sinal → potência → fatorial → números e parênteses), o que garante a ordem das operações.
3. **Cálculo e formatação:** arredonda o "lixo" de ponto flutuante e usa notação científica para números enormes ou minúsculos.

**Efeitos como plugins.** O [`fx/motor.js`](fx/motor.js) não conhece nenhum efeito. Cada arquivo em [`fx/efeitos/`](fx/efeitos) se registra sozinho e recebe um "kit" com ferramentas prontas (animar, tremer, faíscas, sons…). O motor escolhe o efeito, cancela se a pessoa apertar outra tecla e limpa tudo no final. Um efeito com defeito nunca esconde o resultado.

## 📁 Estrutura

```
calculadora-cientifica-fx/
├── index.html          # estrutura da página
├── style.css           # visual da calculadora
├── script.js           # parser, cálculo, histórico e teclado
└── fx/
    ├── motor.js        # motor de efeitos (escolhe, roda e limpa)
    ├── sons.js         # sons sintetizados com a Web Audio API
    ├── fx.css          # estilos dos efeitos
    └── efeitos/        # um arquivo por efeito
```

## ▶️ Como rodar

Não precisa instalar nada. Clone o repositório e abra o `index.html` no navegador:

```bash
git clone https://github.com/RyanBragajr/calculadora-cientifica-fx.git
```

## 🧩 Como criar um efeito novo

Crie um arquivo em `fx/efeitos/`, adicione o `<script>` no `index.html` e pronto: ele aparece no seletor.

```js
CalcFX.registrar({
  id: "meu-efeito",
  nome: "🚀 Meu efeito",
  grupo: "Ação",

  async rodar(fx) {
    fx.som("whoosh");
    fx.tremer();       // treme a calculadora
    fx.revelar();      // mostra o resultado
    await fx.esperar(500);
  },
});
```

## 🎬 Próximos efeitos

Ideias já anotadas para os próximos lotes do Pacote Cinema:

**Filmes:** Efeito Borboleta · Kill Bill · Death Note · Game of Thrones / Como Treinar o Seu Dragão · Forrest Gump · Alien · Dragon Ball Z · V de Vingança · Harry Potter · Mad Max · Monstros S.A. · Blade Runner · Ford vs Ferrari · Tubarão · Indiana Jones · Ilha do Medo · Logan · Piratas do Caribe · Rocky · Homem-Aranha · O Poderoso Chefão · Scarface · Clube da Luta · Gladiador

**Séries:** Peaky Blinders · Narcos · Dexter · Avatar: O Último Mestre do Ar · Naruto · Supernatural · The Big Bang Theory · O Mentalista · Suits

> As referências a filmes e séries são **homenagens** feitas com desenhos e animações próprios. Nenhuma imagem, logo, música ou cena original é usada. Os nomes pertencem aos seus respectivos donos.

## 👤 Autor

**Ryan Amorim de Castro Santana**, Ciência da Computação · FIAP Paulista

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=flat-square)](https://www.linkedin.com/in/ryan-amorim-braga/) [![GitHub](https://img.shields.io/badge/GitHub-181717?style=flat-square&logo=github&logoColor=white)](https://github.com/RyanBragajr)
