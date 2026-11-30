// 🍄 Super Mario (homenagem): um bloco "?" leva uma cabeçada, solta uma moeda e o resultado pula para fora
CalcFX.registrar({
  id: "mario",
  nome: "🍄 Super Mario",
  grupo: "Games",

  async rodar(fx) {
    const visor = fx.visor.getBoundingClientRect();
    const bloco = fx.criar("div", "fx-bloco-surpresa");
    bloco.textContent = "?";
    bloco.style.left = `${visor.left + visor.width / 2 - 22}px`;
    bloco.style.top = `${visor.top + 8}px`;

    await fx.animar(bloco, [{ transform: "scale(0)" }, { transform: "scale(1)" }], { duration: 200, easing: "ease-out", fill: "forwards" });

    // Cabeçada: o bloco pula
    fx.som("soco");
    fx.animar(bloco, [
      { transform: "translateY(0)" },
      { transform: "translateY(-14px)" },
      { transform: "translateY(0)" },
    ], { duration: 220, easing: "ease-out" });
    bloco.classList.add("fx-bloco-usado");
    bloco.textContent = "";

    // Moeda girando para cima
    const moeda = fx.criar("div", "fx-moeda");
    moeda.style.left = `${visor.left + visor.width / 2 - 12}px`;
    moeda.style.top = `${visor.top + 4}px`;
    fx.som("moeda");
    fx.animar(moeda, [
      { transform: "translateY(0) scaleX(1)", opacity: 1 },
      { transform: "translateY(-50px) scaleX(-1)", opacity: 1, offset: 0.5 },
      { transform: "translateY(-70px) scaleX(1)", opacity: 0 },
    ], { duration: 650, easing: "ease-out", fill: "forwards" });

    await fx.esperar(250);
    fx.revelar();
    fx.animar(fx.elResultado, [
      { transform: "translateY(-40px) scale(.6)", opacity: 0 },
      { transform: "translateY(6px) scale(1.05)", opacity: 1, offset: 0.7 },
      { transform: "translateY(0) scale(1)", opacity: 1 },
    ], { duration: 420, easing: "ease-out" });

    await fx.esperar(500);
  },
});
