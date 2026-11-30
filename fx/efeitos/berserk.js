// 🗡️ Berserk (homenagem): o visor escurece e um golpe de espada enorme rasga a tela
CalcFX.registrar({
  id: "berserk",
  nome: "🗡️ Berserk",
  grupo: "Animes",

  async rodar(fx) {
    fx.marcar(fx.visor, "fx-penumbra");
    await fx.esperar(300);

    // Um rastro largo, vermelho-escuro, em arco
    const golpe = fx.criar("div", "fx-golpe-pesado", fx.visor);
    fx.som("laser");
    await fx.animar(golpe, [
      { transform: "rotate(-35deg) scaleX(0)", opacity: 1 },
      { transform: "rotate(-15deg) scaleX(1)", opacity: 1 },
    ], { duration: 220, easing: "cubic-bezier(.6,0,.2,1)", fill: "forwards" });

    fx.som("boom");
    fx.tremer(fx.calculadora, 12, 450);
    const centro = fx.centro(fx.visor);
    fx.faiscas(centro.x, centro.y, { quantidade: 20, cores: ["#b91c1c", "#f87171", "#ffd166", "#ffffff"], distancia: 110, tamanho: 5 });

    fx.revelar();
    fx.animar(golpe, [{ opacity: 1 }, { opacity: 0 }], { duration: 500, fill: "forwards" });
    await fx.animar(fx.elResultado, [
      { color: "#fca5a5", textShadow: "0 0 14px #b91c1c", transform: "scale(1.2)" },
      { color: "#e6edf3", textShadow: "0 0 0 transparent", transform: "scale(1)" },
    ], { duration: 700, easing: "ease-out" });
  },
});
