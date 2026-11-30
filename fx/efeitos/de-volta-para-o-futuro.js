// ⚡ De Volta para o Futuro (homenagem): o velocímetro chega a 88, dois rastros de fogo
// cruzam o visor e o resultado "chega do futuro" num clarão elétrico
CalcFX.registrar({
  id: "de-volta-para-o-futuro",
  nome: "⚡ De Volta para o Futuro",
  grupo: "Cinema",

  async rodar(fx) {
    const velocimetro = fx.criar("div", "fx-velocimetro", fx.visor);
    const inicio = performance.now();

    fx.som("motor");
    await new Promise((resolver) => {
      function quadro(agora) {
        const progresso = Math.min((agora - inicio) / 650, 1);
        velocimetro.textContent = `${Math.round(88 * progresso * progresso)} MPH`;
        if (fx.cancelado || progresso === 1) return resolver();
        requestAnimationFrame(quadro);
      }
      requestAnimationFrame(quadro);
    });

    // Dois rastros de fogo atravessando o visor
    fx.som("whoosh");
    for (const altura of [22, 38]) {
      const rastro = fx.criar("div", "fx-rastro-fogo", fx.visor);
      rastro.style.bottom = `${altura}px`;
      fx.animar(rastro, [
        { transform: "scaleX(0)", opacity: 1 },
        { transform: "scaleX(1)", opacity: 1, offset: 0.4 },
        { transform: "scaleX(1)", opacity: 0 },
      ], { duration: 900, easing: "ease-out", fill: "forwards" });
    }

    await fx.esperar(260);

    // Clarão da viagem no tempo
    fx.som("zap");
    const clarao = fx.criar("div", "fx-clarao fx-clarao-eletrico", fx.visor);
    fx.animar(clarao, [{ opacity: 1 }, { opacity: 0 }], { duration: 500, fill: "forwards" });
    const centro = fx.centro(fx.visor);
    fx.faiscas(centro.x, centro.y, { quantidade: 18, cores: ["#7fdbff", "#ffffff", "#c3f0ff"], distancia: 110, tamanho: 5 });

    velocimetro.remove();
    fx.revelar();
    fx.animar(fx.elResultado, [
      { transform: "scale(1.3)", textShadow: "0 0 20px #7fdbff", opacity: 0 },
      { transform: "scale(1)", textShadow: "0 0 0 transparent", opacity: 1 },
    ], { duration: 450, easing: "ease-out" });

    await fx.esperar(550);
  },
});
