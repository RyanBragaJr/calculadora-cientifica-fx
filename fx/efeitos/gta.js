// 🚗 GTA (homenagem): tela de "missão cumprida" antes de mostrar o resultado
CalcFX.registrar({
  id: "gta",
  nome: "🚗 GTA",
  grupo: "Games",

  async rodar(fx) {
    fx.marcar(fx.visor, "fx-missao");
    const titulo = fx.criar("div", "fx-missao-titulo", fx.visor);
    titulo.textContent = "MISSÃO CUMPRIDA!";
    const premio = fx.criar("div", "fx-missao-premio", fx.visor);
    premio.textContent = "RESPEITO +";

    fx.som("sucesso");
    fx.animar(titulo, [
      { transform: "translateX(-50%) scale(1.6)", opacity: 0, letterSpacing: "0.3em" },
      { transform: "translateX(-50%) scale(1)", opacity: 1, letterSpacing: "0.04em" },
    ], { duration: 450, easing: "ease-out", fill: "forwards" });
    await fx.esperar(500);

    fx.som("moeda");
    await fx.animar(premio, [{ opacity: 0, transform: "translateX(-50%) translateY(8px)" }, { opacity: 1, transform: "translateX(-50%) translateY(0)" }], { duration: 300, fill: "forwards" });
    await fx.esperar(500);

    fx.revelar();
    fx.animar(fx.elResultado, [{ opacity: 0 }, { opacity: 1 }], { duration: 300 });
    await fx.animar(titulo, [{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: "forwards" });
  },
});
