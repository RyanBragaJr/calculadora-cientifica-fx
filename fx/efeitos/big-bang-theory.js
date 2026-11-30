// 💥 The Big Bang Theory (homenagem): tudo se comprime num ponto... e explode num universo colorido
CalcFX.registrar({
  id: "big-bang-theory",
  nome: "💥 The Big Bang Theory",
  grupo: "Séries",

  async rodar(fx) {
    const centro = fx.centro(fx.visor);

    // A conta "colapsa" num ponto brilhante
    fx.elResultado.textContent = fx.expressao;
    fx.som("sugar");
    await fx.animar(fx.elResultado, [
      { transform: "scale(1)", opacity: 1 },
      { transform: "scale(0)", opacity: 0.6 },
    ], { duration: 450, easing: "ease-in", fill: "forwards" });

    const ponto = fx.criar("div", "fx-singularidade", fx.visor);
    await fx.animar(ponto, [
      { transform: "translate(-50%, -50%) scale(0)" },
      { transform: "translate(-50%, -50%) scale(1)" },
    ], { duration: 220, fill: "forwards" });

    // BANG!
    fx.som("boom");
    ponto.remove();
    fx.faiscas(centro.x, centro.y, { quantidade: 36, cores: ["#ff6b35", "#ffd166", "#52d6b4", "#a78bfa", "#4fc3f7", "#ffffff"], distancia: 220, tamanho: 6 });
    const onda = fx.criar("div", "fx-onda", fx.fundo);
    onda.style.left = `${centro.x}px`;
    onda.style.top = `${centro.y}px`;
    fx.animar(onda, [
      { transform: "translate(-50%, -50%) scale(0)", opacity: 0.9 },
      { transform: "translate(-50%, -50%) scale(.6)", opacity: 0 },
    ], { duration: 900, easing: "ease-out", fill: "forwards" });
    fx.tremer(fx.calculadora, 7, 350);

    fx.revelar();
    // fill "forwards" para valer por cima da animação que encolheu a conta
    fx.animar(fx.elResultado, [{ transform: "scale(0)", opacity: 1 }, { transform: "scale(1.15)", offset: 0.7 }, { transform: "scale(1)", opacity: 1 }], { duration: 450, easing: "ease-out", fill: "forwards" });
    await fx.esperar(700);
  },
});
