// 🗝️ The Legend of Zelda (homenagem): um baú do tesouro se abre com raios de luz e o resultado sobe de dentro dele
CalcFX.registrar({
  id: "zelda",
  nome: "🗝️ The Legend of Zelda",
  grupo: "Games",

  async rodar(fx) {
    const bau = fx.criar("div", "fx-bau", fx.visor);
    const tampa = fx.criar("div", "fx-bau-tampa", bau);
    fx.criar("div", "fx-bau-fechadura", bau);

    await fx.animar(bau, [{ transform: "translateX(-50%) scale(0)" }, { transform: "translateX(-50%) scale(1)" }], { duration: 250, easing: "ease-out", fill: "forwards" });
    await fx.esperar(250);

    // A tampa abre e sai luz
    fx.som("magia");
    fx.animar(tampa, [{ transform: "perspective(120px) rotateX(0deg)" }, { transform: "perspective(120px) rotateX(70deg)" }], { duration: 350, easing: "ease-out", fill: "forwards" });
    const luz = fx.criar("div", "fx-raios-luz", fx.visor);
    fx.animar(luz, [
      { transform: "translateX(-50%) scale(0) rotate(0deg)", opacity: 0 },
      { transform: "translateX(-50%) scale(1) rotate(40deg)", opacity: 1, offset: 0.4 },
      { transform: "translateX(-50%) scale(1.1) rotate(80deg)", opacity: 0 },
    ], { duration: 1200, fill: "forwards" });

    await fx.esperar(300);
    fx.som("sucesso");
    fx.revelar();
    await fx.animar(fx.elResultado, [
      { transform: "translateY(40px) scale(.6)", opacity: 0, textShadow: "0 0 16px #ffd166" },
      { transform: "translateY(0) scale(1)", opacity: 1, textShadow: "0 0 16px #ffd166", offset: 0.6 },
      { transform: "translateY(0) scale(1)", opacity: 1, textShadow: "0 0 0 transparent" },
    ], { duration: 800, easing: "ease-out" });
  },
});
