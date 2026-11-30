// ⚔️ Kill Bill (homenagem): um corte de katana divide o visor amarelo em dois e o resultado aparece no meio
CalcFX.registrar({
  id: "kill-bill",
  nome: "⚔️ Kill Bill",
  grupo: "Cinema",

  async rodar(fx) {
    // Duas metades amarelas cobrem o visor, divididas na diagonal
    const metadeA = fx.criar("div", "fx-katana-metade fx-katana-a", fx.visor);
    const metadeB = fx.criar("div", "fx-katana-metade fx-katana-b", fx.visor);
    await fx.animar(fx.visor, [{ filter: "brightness(1)" }, { filter: "brightness(1.3)" }, { filter: "brightness(1)" }], { duration: 200 });

    // O corte
    fx.som("laser");
    const corte = fx.criar("div", "fx-corte fx-corte-katana", fx.visor);
    await fx.animar(corte, [
      { transform: "rotate(-18deg) scaleX(0)", opacity: 1 },
      { transform: "rotate(-18deg) scaleX(1)", opacity: 1 },
    ], { duration: 180, easing: "ease-in", fill: "forwards" });

    fx.revelar();
    await fx.esperar(150);
    fx.animar(corte, [{ opacity: 1 }, { opacity: 0 }], { duration: 250, fill: "forwards" });
    await Promise.all([
      fx.animar(metadeA, [{ transform: "translate(0, 0)" }, { transform: "translate(-30%, -60%) rotate(-6deg)", opacity: 0 }], { duration: 520, easing: "ease-in", fill: "forwards" }),
      fx.animar(metadeB, [{ transform: "translate(0, 0)" }, { transform: "translate(30%, 60%) rotate(6deg)", opacity: 0 }], { duration: 520, easing: "ease-in", fill: "forwards" }),
    ]);
  },
});
