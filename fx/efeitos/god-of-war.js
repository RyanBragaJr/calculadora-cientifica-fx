// 🪓 God of War (homenagem): o machado de gelo cruza o visor girando, congela o resultado e volta para a mão
CalcFX.registrar({
  id: "god-of-war",
  nome: "🪓 God of War",
  grupo: "Games",

  async rodar(fx) {
    fx.marcar(fx.visor, "fx-sem-expressao");
    const machado = fx.criar("div", "fx-machado", fx.visor);
    machado.textContent = "🪓";
    const ida = fx.visor.clientWidth - 64;

    fx.som("whoosh");
    await fx.animar(machado, [
      { transform: "translate(0, -50%) rotate(0turn)" },
      { transform: `translate(${ida}px, -50%) rotate(-2.5turn)` },
    ], { duration: 520, easing: "cubic-bezier(.3,.7,.4,1)", fill: "forwards" });

    const { x, y } = fx.centro(machado);
    fx.som("boom");
    fx.tremer();
    fx.faiscas(x, y, { quantidade: 18, cores: ["#bfe9ff", "#7cc4ff", "#ffffff"] });
    fx.marcar(fx.visor, "fx-gelo");
    fx.revelar();
    await fx.esperar(350);

    // E volta para a mão, como um bumerangue
    fx.som("whoosh");
    await fx.animar(machado, [
      { transform: `translate(${ida}px, -50%) rotate(-2.5turn)` },
      { transform: "translate(0, -50%) rotate(-5turn)", opacity: 0.2 },
    ], { duration: 480, easing: "ease-in", fill: "forwards" });
    await fx.esperar(300);
  },
});
