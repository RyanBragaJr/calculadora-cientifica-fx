// 🧱 Tetris (homenagem): peças caem, completam uma linha, ela pisca e some, revelando o resultado
CalcFX.registrar({
  id: "tetris",
  nome: "🧱 Tetris",
  grupo: "Games",

  async rodar(fx) {
    const TAMANHO = 16;
    const largura = fx.visor.clientWidth;
    const altura = fx.visor.clientHeight;
    const colunas = Math.floor(largura / TAMANHO);
    const margem = (largura - colunas * TAMANHO) / 2;
    const CORES = ["#52d6b4", "#ffd166", "#ef476f", "#118ab2", "#f78c6b", "#a78bfa"];

    // Formatos das peças (em blocos): I, O, T, L, S
    const PECAS = [
      [[0, 0], [1, 0], [2, 0], [3, 0]],
      [[0, 0], [1, 0], [0, 1], [1, 1]],
      [[0, 0], [1, 0], [2, 0], [1, 1]],
      [[0, 0], [0, 1], [1, 1], [2, 1]],
      [[1, 0], [2, 0], [0, 1], [1, 1]],
    ];

    // Preenche as duas linhas de baixo com peças caindo, da esquerda para a direita
    const quedas = [];
    let coluna = 0;
    let i = 0;
    while (coluna < colunas) {
      const formato = PECAS[i % PECAS.length];
      const larguraPeca = Math.max(...formato.map(([x]) => x)) + 1;
      if (coluna + larguraPeca > colunas) break;
      const peca = fx.criar("div", "fx-peca", fx.visor);
      peca.style.left = `${margem + coluna * TAMANHO}px`;
      peca.style.top = `${altura - TAMANHO * 2}px`;
      formato.forEach(([x, y]) => {
        const bloco = fx.criar("div", "fx-bloco", peca);
        Object.assign(bloco.style, { left: `${x * TAMANHO}px`, top: `${y * TAMANHO}px`, background: CORES[i % CORES.length] });
      });
      quedas.push(fx.animar(peca, [
        { transform: `translateY(${-altura - 40}px)` },
        { transform: "translateY(0)" },
      ], { duration: 420, delay: i * 70, easing: "cubic-bezier(.5,0,.8,.6)", fill: "both" }));
      coluna += larguraPeca;
      i++;
    }

    fx.som("tick");
    await Promise.all(quedas);
    fx.som("tick");

    // Linha completa: tudo pisca em branco e some
    const linha = fx.criar("div", "fx-linha-completa", fx.visor);
    await fx.animar(linha, [{ opacity: 0 }, { opacity: 1 }, { opacity: 0 }, { opacity: 1 }, { opacity: 0 }], { duration: 400, fill: "forwards" });
    fx.som("sucesso");
    fx.visor.querySelectorAll(".fx-peca").forEach((peca) => peca.remove());

    fx.revelar();
    fx.animar(fx.elResultado, [{ transform: "translateY(-20px)", opacity: 0 }, { transform: "translateY(0)", opacity: 1 }], { duration: 300, easing: "ease-out" });
    await fx.esperar(350);
  },
});
