// 🟡 Pac-Man (homenagem): atravessa o visor comendo pontinhos e deixa o resultado para trás
CalcFX.registrar({
  id: "pac-man",
  nome: "🟡 Pac-Man",
  grupo: "Games",

  async rodar(fx) {
    const largura = fx.visor.clientWidth;
    const duracao = 1100;

    // Fileira de pontinhos no meio do visor
    const pontos = [];
    for (let x = 30; x < largura - 10; x += 26) {
      const ponto = fx.criar("div", "fx-pastilha", fx.visor);
      ponto.style.left = `${x}px`;
      pontos.push({ ponto, x });
    }

    const pac = fx.criar("div", "fx-pac", fx.visor);
    fx.criar("div", "fx-pac-cima", pac);
    fx.criar("div", "fx-pac-baixo", pac);

    fx.som("waka");
    const travessia = fx.animar(pac, [
      { left: "-40px" },
      { left: `${largura + 10}px` },
    ], { duration: duracao, easing: "linear", fill: "forwards" });

    // Some com cada pontinho quando o Pac-Man passa por ele
    pontos.forEach(({ ponto, x }) => {
      fx.animar(ponto, [{ opacity: 1 }, { opacity: 0 }], {
        duration: 1, delay: ((x + 40) / (largura + 50)) * duracao, fill: "forwards",
      });
    });

    // O resultado vai aparecendo atrás dele, da esquerda para a direita
    fx.revelar();
    fx.animar(fx.elResultado, [
      { clipPath: "inset(0 100% 0 0)" },
      { clipPath: "inset(0 0 0 0)" },
    ], { duration: duracao, easing: "linear" });

    await travessia;
  },
});
