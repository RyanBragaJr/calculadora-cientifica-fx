// 🏛️ Gladiador (homenagem): na arena, o imperador decide: polegar para baixo... não, para cima! O resultado vive
CalcFX.registrar({
  id: "gladiador",
  nome: "🏛️ Gladiador",
  grupo: "Cinema",

  async rodar(fx) {
    fx.marcar(fx.visor, "fx-arena");
    const polegar = fx.criar("div", "fx-emoji fx-polegar", fx.visor);
    polegar.textContent = "👎";

    fx.som("suspense");
    await fx.animar(polegar, [{ transform: "translate(-50%, 40px)", opacity: 0 }, { transform: "translate(-50%, 0)", opacity: 1 }], { duration: 400, easing: "ease-out", fill: "forwards" });
    await fx.esperar(450);

    // A decisão muda
    await fx.animar(polegar, [{ rotate: "0deg" }, { rotate: "180deg" }], { duration: 300, easing: "ease-in-out" });
    polegar.textContent = "👍";
    fx.som("sucesso");
    await fx.esperar(350);

    fx.revelar();
    const centro = fx.centro(fx.visor);
    fx.faiscas(centro.x, centro.y, { quantidade: 12, cores: ["#ffd166", "#e9c46a", "#ffffff"], distancia: 80, tamanho: 6 });
    fx.animar(fx.elResultado, [{ transform: "scale(.6)", opacity: 0 }, { transform: "scale(1)", opacity: 1 }], { duration: 300, easing: "ease-out" });
    await fx.animar(polegar, [{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: "forwards" });
  },
});
