// 🔴 Pokémon (homenagem): uma bola de captura é lançada, a conta é capturada, a bola balança três vezes... e pega!
CalcFX.registrar({
  id: "pokemon",
  nome: "🔴 Pokémon",
  grupo: "Games",

  async rodar(fx) {
    const bola = fx.criar("div", "fx-bola-captura", fx.visor);
    fx.criar("div", "fx-bola-botao", bola);

    // A conta aparece no visor para ser "capturada"
    fx.elResultado.textContent = fx.expressao;

    fx.som("whoosh");
    await fx.animar(bola, [
      { transform: "translate(-160px, 40px) rotate(-360deg) scale(.6)" },
      { transform: "translate(0, 0) rotate(0deg) scale(1)" },
    ], { duration: 450, easing: "cubic-bezier(.3,.6,.4,1)", fill: "forwards" });

    // A conta encolhe para dentro da bola
    fx.som("zap");
    await fx.animar(fx.elResultado, [
      { transform: "scale(1)", opacity: 1, filter: "brightness(1)" },
      { transform: "scale(0) translateX(-30%)", opacity: 0, filter: "brightness(3)" },
    ], { duration: 350, easing: "ease-in", fill: "forwards" });

    // Balança três vezes...
    for (let i = 0; i < 3; i++) {
      fx.som("tick");
      await fx.animar(bola, [{ rotate: "0deg" }, { rotate: "-18deg" }, { rotate: "14deg" }, { rotate: "0deg" }], { duration: 380 });
      await fx.esperar(120);
    }

    // ...e captura!
    fx.som("sucesso");
    const centro = fx.centro(bola);
    fx.faiscas(centro.x, centro.y, { quantidade: 8, cores: ["#ffd166", "#ffffff"], distancia: 40, tamanho: 6 });
    fx.animar(bola, [{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: "forwards" });
    fx.revelar();
    // fill "forwards" para valer por cima da animação que encolheu a conta
    await fx.animar(fx.elResultado, [{ transform: "scale(.4)", opacity: 0, filter: "brightness(1)" }, { transform: "scale(1)", opacity: 1, filter: "brightness(1)" }], { duration: 300, easing: "ease-out", fill: "forwards" });
  },
});
