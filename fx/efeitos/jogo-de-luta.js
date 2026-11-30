// 🥋 Jogo de luta (homenagem a Street Fighter): "ROUND 1... FIGHT!", uma bola de energia e K.O.
CalcFX.registrar({
  id: "jogo-de-luta",
  nome: "🥋 Jogo de luta (Street Fighter)",
  grupo: "Games",

  async rodar(fx) {
    const anuncio = fx.criar("div", "fx-anuncio", fx.visor);

    for (const texto of ["ROUND 1", "FIGHT!"]) {
      anuncio.textContent = texto;
      fx.som(texto === "FIGHT!" ? "soco" : "beep");
      await fx.animar(anuncio, [
        { transform: "translate(-50%, -50%) scale(2.2)", opacity: 0 },
        { transform: "translate(-50%, -50%) scale(1)", opacity: 1, offset: 0.35 },
        { transform: "translate(-50%, -50%) scale(1)", opacity: 1, offset: 0.8 },
        { transform: "translate(-50%, -50%) scale(.9)", opacity: 0 },
      ], { duration: 520, easing: "ease-out", fill: "forwards" });
    }

    // Bola de energia atravessando o visor
    const bola = fx.criar("div", "fx-bola-energia", fx.visor);
    fx.som("laser");
    await fx.animar(bola, [{ left: "-40px" }, { left: "75%" }], { duration: 320, easing: "ease-in", fill: "forwards" });
    bola.remove();

    fx.som("boom");
    fx.tremer(fx.calculadora, 8, 380);
    const centro = fx.centro(fx.visor);
    fx.faiscas(centro.x + 60, centro.y, { quantidade: 14, cores: ["#7fdbff", "#ffffff"], distancia: 80, tamanho: 6 });
    fx.revelar();
    anuncio.textContent = "K.O.";
    fx.animar(anuncio, [
      { transform: "translate(-50%, -50%) scale(2)", opacity: 0 },
      { transform: "translate(-50%, -50%) scale(1)", opacity: 1, offset: 0.4 },
      { transform: "translate(-50%, -50%) scale(1)", opacity: 0 },
    ], { duration: 700, fill: "forwards" });

    await fx.esperar(700);
  },
});
