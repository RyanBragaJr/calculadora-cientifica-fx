// 🔥 Dragon Ball Z (homenagem): aura dourada, esfera de energia carregando e um feixe que atravessa o visor
CalcFX.registrar({
  id: "dragon-ball",
  nome: "🔥 Dragon Ball Z",
  grupo: "Animes",

  async rodar(fx) {
    fx.marcar(fx.calculadora, "fx-aura");

    const esfera = fx.criar("div", "fx-esfera", fx.visor);
    fx.som("energia");
    await fx.animar(esfera, [
      { transform: "translateY(-50%) scale(0)" },
      { transform: "translateY(-50%) scale(0.6)", offset: 0.5 },
      { transform: "translateY(-50%) scale(0.5)", offset: 0.6 },
      { transform: "translateY(-50%) scale(1)" },
    ], { duration: 750, easing: "ease-in", fill: "forwards" });

    // Dispara!
    fx.som("laser");
    const feixe = fx.criar("div", "fx-feixe", fx.visor);
    fx.animar(feixe, [
      { transform: "translateY(-50%) scaleX(0)", opacity: 1 },
      { transform: "translateY(-50%) scaleX(1)", opacity: 1, offset: 0.35 },
      { transform: "translateY(-50%) scaleX(1)", opacity: 0 },
    ], { duration: 700, easing: "ease-out", fill: "forwards" });

    await fx.esperar(220);
    fx.som("boom");
    const clarao = fx.criar("div", "fx-clarao fx-clarao-eletrico", fx.visor);
    fx.animar(clarao, [{ opacity: 1 }, { opacity: 0 }], { duration: 450, fill: "forwards" });
    fx.tremer(fx.calculadora, 8, 400);
    esfera.remove();
    fx.revelar();
    fx.animar(fx.elResultado, [
      { transform: "scale(1.4)", color: "#fff6c2", textShadow: "0 0 18px #ffd166" },
      { transform: "scale(1)", color: "#e6edf3", textShadow: "0 0 0 transparent" },
    ], { duration: 500, easing: "ease-out" });

    await fx.esperar(500);
  },
});
