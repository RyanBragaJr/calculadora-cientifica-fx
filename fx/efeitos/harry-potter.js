// 🪄 Harry Potter (homenagem): uma varinha mágica escreve o resultado no ar com faíscas douradas
CalcFX.registrar({
  id: "harry-potter",
  nome: "🪄 Harry Potter",
  grupo: "Cinema",

  async rodar(fx) {
    const resultado = fx.elResultado.getBoundingClientRect();
    const visor = fx.visor.getBoundingClientRect();

    const varinha = fx.criar("div", "fx-varinha");
    varinha.style.top = `${visor.bottom - 10}px`;

    // O texto aparece com brilho dourado, acompanhando a ponta da varinha
    fx.som("magia");
    const escrita = fx.criar("span", "fx-escrita-magica", fx.elResultado);
    escrita.textContent = fx.texto;
    const texto = escrita.getBoundingClientRect();
    const duracao = 300 + fx.texto.length * 80;

    fx.animar(varinha, [
      { left: `${texto.left - 10}px` },
      { left: `${texto.right - 10}px` },
    ], { duration: duracao, easing: "linear", fill: "forwards" });
    fx.animar(escrita, [{ clipPath: "inset(-20% 100% -20% 0)" }, { clipPath: "inset(-20% 0 -20% 0)" }], { duration: duracao, easing: "linear", fill: "forwards" });

    // Faíscas saindo da ponta da varinha pelo caminho
    const passos = Math.max(4, fx.texto.length);
    for (let i = 0; i < passos && !fx.cancelado; i++) {
      fx.faiscas(texto.left + ((texto.width * (i + 0.5)) / passos), resultado.top + resultado.height / 2, {
        quantidade: 5, cores: ["#ffd166", "#fff3c4"], distancia: 30, tamanho: 4,
      });
      await fx.esperar(duracao / passos);
    }

    fx.som("sucesso");
    await fx.esperar(450);
  },
});
