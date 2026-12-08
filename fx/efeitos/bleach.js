// 🌙 Bleach (homenagem): um corte de energia em meia-lua atravessa o visor e deixa o resultado para trás
CalcFX.registrar({
  id: "bleach",
  nome: "🌙 Bleach",
  grupo: "Animes",

  async rodar(fx) {
    fx.marcar(fx.visor, "fx-sem-expressao");
    const corte = fx.criar("div", "fx-meia-lua", fx.visor);

    fx.som("laser");
    await fx.animar(corte, [
      { transform: "translate(-120%, 30%) rotate(-25deg) scale(.6)", opacity: 0 },
      { opacity: 1, offset: 0.15 },
      { opacity: 1, offset: 0.75 },
      { transform: "translate(120%, -30%) rotate(-25deg) scale(1)", opacity: 0 },
    ], { duration: 750, easing: "ease-in-out", fill: "forwards" });

    fx.som("boom");
    fx.tremer();
    fx.marcar(fx.visor, "fx-reiatsu");
    fx.revelar();
    await fx.esperar(600);
  },
});
