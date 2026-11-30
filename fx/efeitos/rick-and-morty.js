// 🌀 Rick and Morty (homenagem): um portal verde abre no visor e "cospe" o resultado
CalcFX.registrar({
  id: "rick-and-morty",
  nome: "🌀 Rick and Morty",
  grupo: "Séries",

  async rodar(fx) {
    const portal = fx.criar("div", "fx-portal", fx.visor);

    fx.som("zap");
    await fx.animar(portal, [
      { transform: "scale(0)" },
      { transform: "scale(1.1)", offset: 0.7 },
      { transform: "scale(1)" },
    ], { duration: 420, easing: "ease-out", fill: "forwards" });

    await fx.esperar(200);
    fx.revelar();
    await fx.animar(fx.elResultado, [
      { transform: "translateX(-40%) scale(0) rotate(-180deg)", opacity: 0 },
      { transform: "translateX(0) scale(1) rotate(0)", opacity: 1 },
    ], { duration: 500, easing: "cubic-bezier(.2,.9,.3,1.2)" });

    fx.som("zap");
    await fx.animar(portal, [{ transform: "scale(1)" }, { transform: "scale(0)" }], { duration: 300, easing: "ease-in", fill: "forwards" });
  },
});
