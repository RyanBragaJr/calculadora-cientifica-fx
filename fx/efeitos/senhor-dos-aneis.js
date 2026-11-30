// 💍 O Senhor dos Anéis (homenagem): um anel dourado cai, gira no próprio eixo e o resultado aparece em letras de fogo
CalcFX.registrar({
  id: "senhor-dos-aneis",
  nome: "💍 O Senhor dos Anéis",
  grupo: "Cinema",

  async rodar(fx) {
    const anel = fx.criar("div", "fx-anel-ouro", fx.visor);

    fx.som("magia");
    await fx.animar(anel, [
      { transform: "translate(-50%, -200%) scale(.6)" },
      { transform: "translate(-50%, -50%) scale(1)" },
    ], { duration: 400, easing: "cubic-bezier(.5,0,.8,.6)", fill: "forwards" });

    // Girando como uma moeda em cima da mesa
    fx.som("tick");
    await fx.animar(anel, [
      { transform: "translate(-50%, -50%) scaleX(1)" },
      { transform: "translate(-50%, -50%) scaleX(.1)" },
      { transform: "translate(-50%, -50%) scaleX(1)" },
      { transform: "translate(-50%, -50%) scaleX(.1)" },
      { transform: "translate(-50%, -50%) scaleX(1)" },
    ], { duration: 650, easing: "ease-in-out", fill: "forwards" });

    fx.revelar();
    fx.animar(anel, [{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: "forwards" });
    await fx.animar(fx.elResultado, [
      { color: "#ff9f1c", textShadow: "0 0 16px #ff6b35, 0 0 4px #ffd166", opacity: 0 },
      { color: "#ff9f1c", textShadow: "0 0 16px #ff6b35, 0 0 4px #ffd166", opacity: 1, offset: 0.35 },
      { color: "#e6edf3", textShadow: "0 0 0 transparent", opacity: 1 },
    ], { duration: 1100, easing: "ease-out" });
  },
});
